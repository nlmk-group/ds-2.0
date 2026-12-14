import { expect, test } from '@playwright/test';

import { contrast, luminance } from './contrast';

for (const theme of ['light-theme', 'dark-theme']) {
  test(`Button, ${theme}: клавиатурный фокус виден на снимке и имеет контраст 3:1`, async ({ page }) => {
    await page.goto('/iframe.html?id=components-button-stories--button-default&viewMode=story');
    const button = page.getByRole('button', { name: 'Сохранить' });
    await expect(button).toBeVisible();
    await page.evaluate(async theme => {
      document.documentElement.dataset.theme = theme;
      await document.fonts.ready;
    }, theme);
    const wrapper = button.locator('..');
    const before = await wrapper.screenshot();
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await expect(button).toHaveCSS('outline-width', '2px');
    const ratio = contrast(await luminance(button, 'outlineColor'), await luminance(wrapper, 'backgroundColor'));
    expect(ratio).toBeGreaterThanOrEqual(3);
    expect((await wrapper.screenshot()).equals(before)).toBe(false);
    test.info().annotations.push({ type: 'outline / surface', description: ratio.toFixed(2) });
  });

  test(`Checkbox, ${theme}: цветовые примеры в документации`, async ({ page }) => {
    await page.addInitScript(theme => {
      localStorage.setItem('nlmk-storybook-theme', theme === 'dark-theme' ? 'dark' : 'light');
      localStorage.setItem('nlmk-storybook-theme-class', theme);
    }, theme);
    await page.goto('/iframe.html?id=components-checkbox-info--docs&viewMode=docs');
    const preview = page
      .locator('.preview-container')
      .filter({ has: page.getByRole('checkbox', { name: 'Основной' }) });
    const inputs = preview.getByRole('checkbox');
    await expect(inputs).toHaveCount(4);
    const background = await luminance(preview, 'backgroundColor');
    for (const input of await inputs.all()) {
      await expect(input).toBeChecked();
      const mark = input.locator('..').locator('svg path').first();
      await expect(input).toHaveCSS('border-width', '0px');
      await expect(mark).toHaveCSS('stroke', 'none');
      await expect(mark).toHaveCSS('fill', 'rgb(255, 255, 255)');
      await input.uncheck();
      expect(contrast(await luminance(input, 'borderInlineStartColor'), background)).toBeGreaterThanOrEqual(3);
    }
  });

  test(`Checkbox, ${theme}: граница, галочка, частичный выбор и фокус при повышенной контрастности`, async ({ page }) => {
    await page.addInitScript(theme => {
      localStorage.setItem('nlmk-storybook-theme', theme === 'dark-theme' ? 'dark' : 'light');
      localStorage.setItem('nlmk-storybook-theme-class', theme);
    }, theme);
    await page.emulateMedia({ contrast: 'more' });
    for (const color of ['brand', 'error', 'warning', 'success']) {
      for (const mixed of [false, true]) {
        const args = new URLSearchParams({
          id: 'components-checkbox-stories--checkbox-default',
          viewMode: 'story',
          args: `color:${color};indeterminate:${mixed}`
        });
        await page.goto('/iframe.html?' + args);
        const input = page.getByRole('checkbox');
        await expect(input).toHaveAttribute('data-color', color);
        await page.evaluate(theme => {
          document.documentElement.dataset.theme = theme;
        }, theme);
        const surface = await luminance(page.locator('#storybook-root > div').first(), 'backgroundColor');
        const list = await luminance(page.locator('body'), 'backgroundColor');
        if (mixed) {
          await expect(input).toBeChecked({ indeterminate: true });
        } else {
          await expect(input).not.toBeChecked();
          const border = await luminance(input, 'borderInlineStartColor');
          expect(Math.min(contrast(border, surface), contrast(border, list))).toBeGreaterThanOrEqual(3);
          await page.keyboard.press('Tab');
          await expect(input).toBeFocused();
          await expect(input).toHaveCSS('outline-style', 'solid');
          expect(contrast(await luminance(input, 'outlineColor'), surface)).toBeGreaterThanOrEqual(3);
          await input.press('Space');
          await expect(input).toBeChecked();
        }
        const mark = page.locator('[data-ui-checkbox-checkmark]');
        await expect(mark).toHaveCSS('opacity', '1');
        await input.hover();
        const glyph = await luminance(mark.locator('svg path').first(), 'fill');
        const border = await luminance(input, 'borderInlineStartColor');
        const stroke = await luminance(mark.locator('svg path').first(), 'stroke');
        const ratios = [contrast(border, list), contrast(border, surface), contrast(glyph, stroke)];
        const expectedFill = {
          brand: '--brand-sapphire-60',
          error: '--spectrum-red-50',
          warning: '--spectrum-yellow-50',
          success: '--spectrum-green-50'
        }[color]!;
        const token = await input.evaluate(
          (el, name) => getComputedStyle(el).getPropertyValue(name).trim(),
          expectedFill
        );
        const rgb = [1, 3, 5].map(i => parseInt(token.slice(i, i + 2), 16));
        await expect(input).toHaveCSS('background-color', 'rgb(' + rgb.join(', ') + ')');
        expect(Math.min(...ratios)).toBeGreaterThanOrEqual(3);
        test.info().annotations.push({
          type: color + (mixed ? ' mixed' : ' checked'),
          description: ratios.map(n => n.toFixed(2)).join(' / ')
        });
      }
    }
  });

  for (const multi of [false, true]) {
    const story = multi ? 'multiselect-stories--multi-select-with-select-all' : 'simpleselect-stories--select-default';
    test(`${story}, ${theme}: выбор различим при наведении`, async ({ page }) => {
      await page.goto('/iframe.html?id=components-' + story + '&viewMode=story');
      const toggle = page.getByRole('button');
      await toggle.click();
      await page.evaluate(theme => {
        document.documentElement.dataset.theme = theme;
      }, theme);
      const options = page.locator('[data-ui-option-item]');
      const selected = options.filter({ hasText: 'Aluminum' });
      const other = options.filter({ hasText: 'Nickel' });
      const all = page.getByRole('checkbox', { name: 'Выбрать все' });

      if (multi) await expect(all).not.toBeChecked();
      await selected.click();
      if (multi) {
        await expect(selected.getByRole('checkbox')).toBeChecked();
        await expect(all).toBeChecked({ indeterminate: true });
        await options.filter({ hasText: 'High-Strength' }).click();
        await expect(all).toBeChecked({ indeterminate: true });
      } else {
        await toggle.click();
      }

      const list = page.locator(multi ? '[data-ui-multi-select-options]' : '[data-ui-select-options]');
      const surface = await luminance(list, 'backgroundColor');
      await other.hover();
      const hover = await luminance(other, 'backgroundColor');
      const row = await luminance(selected, 'backgroundColor');
      const indicator = await luminance(selected, 'borderInlineStartColor', '::before');
      expect(contrast(row, surface)).toBeGreaterThan(contrast(hover, surface));
      expect(await selected.evaluate(el => getComputedStyle(el, '::before').borderInlineStartWidth)).toBe('4px');
      expect(await other.evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');

      for (const background of [row, hover, surface]) {
        expect(contrast(indicator, background)).toBeGreaterThanOrEqual(3);
      }
      await selected.hover();
      expect(contrast(indicator, await luminance(selected, 'backgroundColor'))).toBeGreaterThanOrEqual(3);
      test.info().annotations.push({ type: 'indicator / row', description: contrast(indicator, row).toFixed(2) });

      if (multi) {
        await page.emulateMedia({ contrast: 'more' });
        const checkbox = selected.getByRole('checkbox');
        await expect
          .poll(async () =>
            contrast(await luminance(checkbox, 'borderInlineStartColor'), await luminance(selected, 'backgroundColor'))
          )
          .toBeGreaterThanOrEqual(3);
        const border = await luminance(checkbox, 'borderInlineStartColor');
        test
          .info()
          .annotations.push({ type: 'checkbox border / selected row', description: contrast(border, row).toFixed(2) });
        await all.press('Space');
        await expect(all).toBeChecked();
        await page.mouse.move(0, 0);
        const mark = all.locator('..').locator('[data-ui-checkbox-checkmark]');
        await expect(mark).toHaveCSS('opacity', '1');
        const edge = await luminance(all, 'borderInlineStartColor');
        expect(contrast(edge, surface)).toBeGreaterThanOrEqual(4);
        test
          .info()
          .annotations.push({ type: 'checkbox border / list', description: contrast(edge, surface).toFixed(2) });
        await all.click();
        await expect(all).not.toBeChecked();
        await expect(mark).toHaveCSS('opacity', '0');
      }
    });
  }

  test(`Alert error, ${theme}: заголовок и описание`, async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-alert-stories--alert-default&viewMode=story&args=severity:error;showChildren:true'
    );
    const alert = page.locator('[data-ui-alert-container]');
    await expect(alert).toBeVisible();
    await page.evaluate(theme => {
      document.documentElement.dataset.theme = theme;
    }, theme);
    const background = await luminance(alert, 'backgroundColor');
    for (const text of [alert.getByText('Alert по умолчанию'), alert.getByText('Первый пункт списка')]) {
      const ratio = contrast(await luminance(text, 'color'), background);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      test.info().annotations.push({ type: 'text / alert', description: ratio.toFixed(2) });
    }
  });
}
