import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

for (const theme of ['light', 'dark']) {
  for (const palette of ['default', 'accent']) {
    const story = (name: string) => `/iframe.html?id=${name}&viewMode=story&globals=colorPalette:${palette}`;

    test(`Контраст сплошных иконок Status вне и внутри таблицы · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      const dark = theme === 'dark';
      const accent = palette === 'accent';
      const warningIcon = accent && !dark ? '--foreground-warning' : '--spectrum-yellow-60';
      const defaultIcon = accent && !dark ? '--brand-jeans-20' : '--brand-sapphire-60';
      const errorIcon = accent ? '--foreground-error' : '--spectrum-red-60';
      const successIcon = accent ? '--foreground-success' : '--spectrum-green-60';

      for (const { id, warning, blue, success, error, grey } of [
        {
          id: 'components-status-stories--status-colors',
          warning: 'In progress',
          blue: 'Published',
          success: 'Pinned',
          error: 'Cancelled',
          grey: 'Draft'
        },
        {
          id: 'table-stories--filterable-multiselect-table',
          warning: 'Заканчивается',
          blue: 'Под заказ',
          success: 'В наличии',
          error: 'Нет в наличии',
          grey: null
        }
      ]) {
        await page.goto(story(id));
        await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
        const statuses = page.locator('[data-ui-status]');
        const controls = [
          [warning, '--spectrum-yellow-20', warningIcon, true],
          [blue, '--brand-sapphire-30', defaultIcon, true],
          [success, '--spectrum-green-20', successIcon, true],
          [error, '--spectrum-red-20', errorIcon, true],
          [grey, '--steel-40', '--steel-70', false]
        ] as const;
        for (const [label, fillToken, iconToken, checkContrast] of controls) {
          if (!label) continue;
          const status = statuses.filter({ has: page.getByText(label, { exact: true }) }).first();
          const icon = status.locator('svg:visible path').first();
          await expect(status).toHaveCSS('background-color', await tokenColor(status, fillToken));
          await expect(icon).toHaveCSS('fill', await tokenColor(status, iconToken));
          if (accent && checkContrast) {
            expect(
              contrast(await luminance(icon, 'fill'), await luminance(status, 'backgroundColor')),
              label
            ).toBeGreaterThanOrEqual(3);
          }
        }
      }

      await page.goto(story('table-stories--filterable-table'));
      const stock = page.getByRole('table', { name: 'Остатки на складе' });
      const row = stock.getByRole('row').filter({ has: page.getByText('Лист оцинкованный', { exact: true }) });
      const ordered = row.locator('[data-ui-status]').filter({ hasText: 'Под заказ' });
      const matchingGlyph = accent ? 'filled' : 'outlined';
      const svg = ordered.locator(`[data-status-process-glyph="${matchingGlyph}"] svg`);
      await expect(ordered.locator('[data-ui-status-icon] svg:visible')).toHaveCount(1);
      await expect(svg).toBeVisible();
      await expect(svg).toHaveAttribute('viewBox', '0 0 16 16');
      await expect(svg).toHaveCSS('width', '16px');
      await expect(svg).toHaveCSS('height', '16px');
      const inProcessPath = svg.locator('path').first();
      await expect(inProcessPath).toHaveCSS('fill', await tokenColor(ordered, defaultIcon));
      await expect(inProcessPath).toHaveCSS('stroke', 'none');
      if (accent) {
        expect(
          contrast(await luminance(inProcessPath, 'fill'), await luminance(ordered, 'backgroundColor'))
        ).toBeGreaterThanOrEqual(3);
      }

      await page.goto(
        `${story('components-status-stories--status-default')}&args=icon:IconInProcessOutlined16;size:s;fill:solid`
      );
      const standalone = page.locator('[data-ui-status]');
      await expect(standalone.locator('svg:visible')).toHaveCount(1);
      await expect(standalone.locator(`[data-status-process-glyph="${matchingGlyph}"] svg`)).toBeVisible();

      for (const [color, iconToken] of [
        ['default', '--brand-sapphire-60'],
        ['warning', '--spectrum-yellow-60'],
        ['error', '--spectrum-red-60'],
        ['success', '--spectrum-green-60']
      ]) {
        await page.goto(`${story('components-status-stories--status-fills')}&args=color:${color}`);
        const clear = page.locator('[data-ui-status]:not([data-ui-status-solid-color])');
        await expect(clear).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        await expect(clear.locator('svg path').first()).toHaveCSS('fill', await tokenColor(clear, iconToken));
      }
      await page.goto(`${story('components-status-stories--status-custom-icon')}&args=color:error;fill:solid`);
      const custom = page.locator('[data-ui-status]');
      await expect(custom).toHaveAttribute('data-ui-status-solid-color', 'error');
      await expect(custom.locator('svg path').first()).toHaveCSS(
        'fill',
        await tokenColor(custom, '--spectrum-yellow-60')
      );
    });
  }
}
