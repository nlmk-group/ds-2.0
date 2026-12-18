import { chromium, expect } from '@playwright/test';
import { build } from 'esbuild';
import { realpathSync } from 'node:fs';
import { basename } from 'node:path';

// Собираем импорты из инструкции в отдельном приложении без стилей и шрифтов Storybook.
export async function checkFonts(directory) {
  const root = realpathSync(directory);
  const { outputFiles } = await build({
    absWorkingDir: root,
    stdin: {
      resolveDir: root,
      contents: `
        import '@nlmk/ds-2.0/css/main.css';
        import '@nlmk/ds-2.0/css/pt-root-ui.css';
      `
    },
    bundle: true,
    write: false,
    outfile: 'app.js',
    loader: { '.woff2': 'file' }
  });
  const files = new Map(outputFiles.map(file => [basename(file.path), file.contents]));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://app.test') return route.abort();
      if (url.pathname === '/') {
        return route.fulfill({
          contentType: 'text/html',
          body: '<!doctype html><link rel="stylesheet" href="app.css"><body>Проверка шрифта</body>'
        });
      }
      const body = files.get(url.pathname.slice(1));
      if (!body) return route.abort();
      return route.fulfill({
        contentType: url.pathname.endsWith('.woff2') ? 'font/woff2' : 'text/css',
        body: Buffer.from(body)
      });
    });
    await page.goto('http://app.test/');
    await expect(page.locator('body')).toHaveCSS('font-family', /^"?PT Root UI"?, sans-serif$/);
    for (const weight of [400, 500, 700]) {
      const faces = await page.evaluate(async value => {
        const loaded = await document.fonts.load(value + ' 16px "PT Root UI"', 'Проверка шрифта');
        return loaded.map(face => [face.weight, face.status, face.display]);
      }, weight);
      expect(faces).toEqual([[String(weight), 'loaded', 'swap']]);
    }
  } finally {
    await browser.close();
  }
}
