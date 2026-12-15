import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

for (const theme of ['light', 'dark'] as const) {
  for (const [severity, spectrum] of Object.entries({
    success: 'green',
    error: 'red',
    warning: 'orange',
    info: 'sky'
  })) {
    test(`Alert ${severity}, ${theme}: обычная палитра сохраняет цвет и выравнивание`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(
        `/iframe.html?id=components-alert-stories--alert-default&viewMode=story&args=severity:${severity};showCloseButton:true`
      );
      const alert = page.locator('[data-ui-alert-container]');
      await expect(alert).toBeVisible();
      const original = await tokenColor(alert, `--spectrum-${spectrum}-60`);
      await expect(alert.getByText('Alert по умолчанию')).toHaveCSS('color', original);
      await expect(alert.locator('[data-ui-alert-title] svg path').first()).toHaveCSS('fill', original);
      await expect(alert.locator('[data-ui-alert-title]')).toHaveCSS('align-items', 'normal');
      await expect(alert.locator('[data-ui-alert-close-button] svg path').first()).toHaveCSS(
        'fill',
        await tokenColor(alert, '--steel-70')
      );
    });

    test(`Alert ${severity}, ${theme}: текст и иконки контрастны`, async ({ page }) => {
      await page.goto(
        `/iframe.html?id=components-alert-stories--alert-default&viewMode=story&args=severity:${severity};showCloseButton:true&globals=colorPalette:high`
      );
      const alert = page.locator('[data-ui-alert-container]');
      await expect(alert).toBeVisible();
      await page.evaluate(async selected => {
        window.dispatchEvent(new CustomEvent('nlmk-theme-preference', { detail: selected }));
        await document.fonts.ready;
      }, theme);

      const background = await luminance(alert, 'backgroundColor');
      const text = await luminance(alert.getByText('Alert по умолчанию'), 'color');
      const icon = await luminance(alert.locator('[data-ui-alert-title] svg path').first(), 'fill');
      const close = await luminance(alert.locator('[data-ui-alert-close-button] svg path').first(), 'fill');

      expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(icon, background)).toBeGreaterThanOrEqual(3);
      expect(contrast(close, background)).toBeGreaterThanOrEqual(3);
    });
  }
}
