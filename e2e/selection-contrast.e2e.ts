import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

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

  for (const palette of ['low', 'high']) {
    const high = palette === 'high';
    const globals = high ? '&globals=colorPalette:high' : '';
    test.describe(`Палитра ${palette}`, () => {
      test.beforeEach(async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme === 'dark-theme' ? 'dark' : 'light' });
      });
      test(`Checkbox, ${theme}: цветовые примеры в документации`, async ({ page }) => {
        await page.goto('/iframe.html?id=components-checkbox-info--docs&viewMode=docs' + globals);
        await expect(page.getByRole('status', { name: 'Загрузка документации' })).toBeHidden({ timeout: 30000 });
        const preview = page
          .locator('.preview-container')
          .filter({ has: page.getByRole('checkbox', { name: 'Основной' }) });
        const inputs = preview.getByRole('checkbox');
        await expect(inputs).toHaveCount(4);
        for (const input of await inputs.all()) {
          await expect(input).toBeChecked();
          const mark = input.locator('..').locator('svg path').first();
          await expect(input).toHaveCSS('border-width', '0px');
          await expect(mark).toHaveCSS('stroke', 'none');
          if (!high) await expect(mark).toHaveCSS('fill', 'rgb(255, 255, 255)');
          else
            expect(
              contrast(await luminance(mark, 'fill'), await luminance(input, 'backgroundColor'))
            ).toBeGreaterThanOrEqual(3);
          await input.uncheck();
          await expect(input).not.toBeChecked();
        }
      });

      test(`Checkbox, ${theme}: граница, галочка, частичный выбор и фокус при повышенной контрастности`, async ({
        page
      }) => {
        await page.emulateMedia({ contrast: 'more' });
        for (const color of ['brand', 'error', 'warning', 'success']) {
          for (const mixed of [false, true]) {
            const args = new URLSearchParams({
              id: 'components-checkbox-stories--checkbox-default',
              viewMode: 'story',
              ...(high ? { globals: 'colorPalette:high' } : {}),
              args: `color:${color};indeterminate:${mixed}`
            });
            await page.goto('/iframe.html?' + args);
            const input = page.getByRole('checkbox');
            await expect(input).toHaveAttribute('data-color', color);
            await page.evaluate(theme => {
              window.dispatchEvent(
                new CustomEvent('nlmk-theme-preference', { detail: theme === 'dark-theme' ? 'dark' : 'light' })
              );
            }, theme);
            await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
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
            const markSurface = high
              ? await luminance(input, 'backgroundColor')
              : await luminance(mark.locator('svg path').first(), 'stroke');
            const ratios = [contrast(border, list), contrast(border, surface), contrast(glyph, markSurface)];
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
        const story = multi
          ? 'multiselect-stories--multi-select-with-select-all'
          : 'simpleselect-stories--select-default';
        test(`${story}, ${theme}: выбор различим при наведении`, async ({ page }, info) => {
          await page.goto('/iframe.html?id=components-' + story + '&viewMode=story' + globals);
          const toggle = page.getByRole('button');
          await toggle.click();
          await page.evaluate(theme => {
            window.dispatchEvent(
              new CustomEvent('nlmk-theme-preference', { detail: theme === 'dark-theme' ? 'dark' : 'light' })
            );
          }, theme);
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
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
          const bg = (locator: typeof list) => locator.evaluate(el => getComputedStyle(el).backgroundColor);
          const mobileSheet = multi && info.project.name === 'mobile-width';
          const sheet = page.locator('[data-ui-overlay-sheet-dialog]').filter({ has: list });
          if (mobileSheet) await expect(sheet).toBeVisible();
          await page.mouse.move(0, 0);
          const surfaceBg = await bg(list);
          const otherBg = await bg(other);
          await expect(selected).toHaveCSS(
            'background-color',
            await tokenColor(selected, high ? '--brand-sapphire-30' : '--brand-sapphire-10')
          );
          const selectedBg = await bg(selected);
          await other.hover();
          const hoverBg = await bg(other);
          if (mobileSheet) {
            expect(hoverBg).toBe(otherBg);
            expect(selectedBg).not.toBe(otherBg);
            expect(selectedBg).not.toBe(surfaceBg);
          } else {
            expect(new Set([surfaceBg, hoverBg, selectedBg]).size).toBe(3);
          }
          expect(await other.evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');
          await selected.hover();
          const selectedHoverBg = await bg(selected);
          if (mobileSheet) {
            expect(selectedHoverBg).toBe(selectedBg);
          } else {
            expect(new Set([surfaceBg, hoverBg, selectedBg, selectedHoverBg]).size).toBe(4);
          }

          await page.emulateMedia({ contrast: 'more' });
          await other.hover();
          const surface = await luminance(list, 'backgroundColor');
          // У прозрачной строки в шторке виден фон списка.
          const hover = mobileSheet ? surface : await luminance(other, 'backgroundColor');
          const row = await luminance(selected, 'backgroundColor');
          const indicator = await luminance(selected, 'borderInlineStartColor', '::before');
          expect(await selected.evaluate(el => getComputedStyle(el, '::before').borderInlineStartWidth)).toBe('4px');
          expect(await other.evaluate(el => getComputedStyle(el, '::before').content)).toBe('none');

          for (const background of [row, hover, surface]) {
            expect(contrast(indicator, background)).toBeGreaterThanOrEqual(3);
          }
          await selected.hover();
          expect(contrast(indicator, await luminance(selected, 'backgroundColor'))).toBeGreaterThanOrEqual(3);
          test.info().annotations.push({ type: 'indicator / row', description: contrast(indicator, row).toFixed(2) });

          if (mobileSheet) {
            await page.mouse.move(0, 0);
            await sheet.press('ArrowDown');
            const firstOption = options.first();
            await expect(firstOption).toHaveCSS('outline-style', 'solid');
            await expect(firstOption).toHaveCSS('outline-width', '2px');
            await expect(firstOption).toHaveAttribute('aria-selected', 'true');
          }

          if (multi) {
            const checkbox = selected.getByRole('checkbox');
            await expect
              .poll(async () =>
                contrast(
                  await luminance(checkbox, 'borderInlineStartColor'),
                  await luminance(selected, 'backgroundColor')
                )
              )
              .toBeGreaterThanOrEqual(3);
            const border = await luminance(checkbox, 'borderInlineStartColor');
            test
              .info()
              .annotations.push({
                type: 'checkbox border / selected row',
                description: contrast(border, row).toFixed(2)
              });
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
    });
  }
}
