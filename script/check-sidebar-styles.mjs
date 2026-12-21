import { chromium, expect } from '@playwright/test';
import { build } from 'esbuild';
import { realpathSync } from 'node:fs';

// В 2.33.4 импорт Header повторно вставлял стили Typography после стилей Sidebar.
// Важен порядок модулей в приложении с установленным пакетом, даже если Header скрыт.
export async function checkSidebarStyles(directory) {
  const root = realpathSync(directory);
  const { outputFiles } = await build({
    absWorkingDir: root,
    stdin: {
      resolveDir: root,
      loader: 'jsx',
      contents: `
        import React from 'react';
        import { createRoot } from 'react-dom/client';
        import { Header, IconBox24, Sidebar } from '@nlmk/ds-2.0';
        import '@nlmk/ds-2.0/css/main.css';

        createRoot(document.getElementById('root')).render(
          <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar currentPath="/cargo" systemName="Система" defaultMenuOpen isShowUserControl={false}>
              <Sidebar.MenuItem position="top" label="Грузы" path="/cargo" icon={<IconBox24 />}>
                <Sidebar.SubmenuItem label="Рейсы" path="/cargo/trips" />
              </Sidebar.MenuItem>
            </Sidebar>
            {window.withHeader && <Header title="Грузы" />}
          </div>
        );
      `
    },
    bundle: true,
    write: false,
    outfile: 'sidebar.js',
    define: { 'process.env.NODE_ENV': '"production"' }
  });

  const browser = await chromium.launch();
  try {
    for (const withHeader of [false, true]) {
      const page = await browser.newPage({ viewport: { width: 800, height: 400 } });
      await page.setContent('<!doctype html><div id="root"></div>');
      await page.addStyleTag({ content: outputFiles.find(file => file.path.endsWith('.css')).text });
      await page.evaluate(value => {
        window.withHeader = value;
      }, withHeader);
      await page.addScriptTag({ content: outputFiles.find(file => file.path.endsWith('.js')).text });

      const item = page.locator('[data-ui-sidebar-menu-item]');
      await expect(item.getByText('Грузы')).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Грузы' })).toHaveCount(withHeader ? 1 : 0);
      const collapse = page.locator('[data-ui-sidebar-collapse-button]');
      // Проверяем фактический отступ независимо от того, задан он через gap или margin.
      for (const [control, text] of [
        [item, 'Грузы'],
        [collapse, 'Свернуть']
      ]) {
        const icon = await control.locator('svg').first().boundingBox();
        const label = await control.getByText(text, { exact: true }).boundingBox();
        expect(label.x - (icon.x + icon.width), `Отступ «${text}» в Sidebar (Header=${withHeader})`).toBe(16);
      }
      await expect(collapse.getByText('Свернуть')).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(page.getByText('Система', { exact: true })).toHaveCSS('margin', '0px 4px');
      // React 18 не устанавливает булевый inert через JSX. Проверяем DOM собранного пакета.
      await page.setViewportSize({ width: 390, height: 640 });
      await page.locator('[data-ui-sidebar-burger]').click();
      const drawer = page.locator('[data-ui-sidebar-adaptive-menu]');
      await item.click();
      await expect(drawer).toHaveAttribute('inert', '');
      await page.locator('[data-ui-sidebar-back]').click();
      await expect(drawer).not.toHaveAttribute('inert');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
