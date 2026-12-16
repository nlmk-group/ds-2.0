import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

for (const theme of ['light', 'dark']) {
  for (const palette of ['default', 'accent']) {
    const story = (name: string) => `/iframe.html?id=${name}&viewMode=story&globals=colorPalette:${palette}`;

    test(`Состояния и контраст ячеек Table · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('table-stories--cell-states'));
      await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
      const table = page.getByRole('table', { name: 'Состояния ячеек' });
      const plain = table.getByRole('row').filter({ has: page.getByText('Обычная', { exact: true }) });
      const selected = table.getByRole('row').filter({ has: page.getByText('Выбрана', { exact: true }) });
      const plainWarning = plain.getByRole('cell').nth(3);
      const selectedWarning = selected.getByRole('cell').nth(3);
      const lightAccent = theme === 'light' && palette === 'accent';
      await plain.getByRole('cell').first().hover();
      await expect(plainWarning).toHaveCSS('background-color', await tokenColor(plainWarning, '--spectrum-yellow-20'));
      if (palette === 'default') {
        await expect(selectedWarning).toHaveCSS(
          'background-color',
          await tokenColor(selectedWarning, '--spectrum-yellow-30')
        );
        const textColor = await tokenColor(plainWarning, '--steel-90');
        await expect(plainWarning.getByText('128')).toHaveCSS('color', textColor);
        await expect(selectedWarning.getByText('128')).toHaveCSS('color', textColor);
        await plainWarning.hover();
        await expect(plainWarning).toHaveCSS(
          'background-color',
          await tokenColor(plainWarning, '--spectrum-yellow-10')
        );
        await expect(plainWarning.getByText('128')).toHaveCSS('color', textColor);
        await selectedWarning.hover();
        await expect(selectedWarning.getByText('128')).toHaveCSS('color', textColor);
        const activeWarning = table
          .getByRole('row')
          .filter({ has: page.getByText('Активна', { exact: true }) })
          .getByRole('cell')
          .nth(3);
        await expect(activeWarning).toHaveCSS('outline-color', await tokenColor(activeWarning, '--brand-sapphire-60'));
        return;
      }
      if (lightAccent) {
        await expect(selectedWarning).toHaveCSS(
          'background-color',
          await tokenColor(selectedWarning, '--spectrum-yellow-60')
        );
      }
      const normalFill = await luminance(plainWarning, 'backgroundColor');
      const selectedFill = await luminance(selectedWarning, 'backgroundColor');
      expect(selectedFill).toBeLessThan(normalFill);
      if (!lightAccent) {
        expect(contrast(normalFill, selectedFill), 'Обычная / выбранная').toBeGreaterThanOrEqual(1.35);
      }

      await plainWarning.hover();
      await expect(plainWarning).toHaveCSS('background-color', await tokenColor(plainWarning, '--spectrum-yellow-10'));
      const hoverFill = await luminance(plainWarning, 'backgroundColor');
      await selectedWarning.hover();
      if (lightAccent) {
        await expect(selectedWarning).toHaveCSS(
          'background-color',
          await tokenColor(selectedWarning, '--spectrum-yellow-40')
        );
      }
      const selectedHoverFill = await luminance(selectedWarning, 'backgroundColor');
      expect(selectedHoverFill).toBeLessThan(hoverFill);
      if (lightAccent) {
        expect(selectedHoverFill).toBeGreaterThan(selectedFill);
      } else {
        expect(contrast(hoverFill, selectedHoverFill), 'Обычная / выбранная под курсором').toBeGreaterThanOrEqual(1.3);
        expect(contrast(selectedFill, selectedHoverFill), 'Выбранная до и после наведения').toBeGreaterThanOrEqual(
          1.12
        );
      }

      for (const state of ['Обычная', 'Выбрана', 'Активна']) {
        const row = table.getByRole('row').filter({ has: page.getByText(state, { exact: true }) });
        for (const [index, color] of [
          [1, 'default'],
          [2, 'success'],
          [3, 'warning'],
          [4, 'error']
        ] as const) {
          const cell = row.getByRole('cell').nth(index);
          const text = cell.getByText('128', { exact: true });
          await plain.getByRole('cell').first().hover();
          await expect(text).toBeVisible();
          const checkText = async () => {
            const ratio = contrast(await luminance(text, 'color'), await luminance(cell, 'backgroundColor'));
            expect(ratio, `${state} · ${color}`).toBeGreaterThanOrEqual(4.5);
          };
          await checkText();
          if (state === 'Активна') {
            await expect(cell).toHaveCSS('outline-width', '2px');
            await expect(cell).toHaveCSS('outline-offset', '-2px');
            const ratio = contrast(await luminance(cell, 'outlineColor'), await luminance(cell, 'backgroundColor'));
            expect(ratio, `Активный контур · ${color}`).toBeGreaterThanOrEqual(3);
          } else {
            await cell.hover();
            await checkText();
          }
        }
      }
    });

    test(`Пассивный заголовок Статус остаётся несортируемым · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('table-stories--sortable-table'));
      const status = page.getByRole('columnheader', { name: 'Статус', exact: true });
      const material = page.getByRole('columnheader', { name: 'Материал', exact: true });
      const label = status.getByText('Статус', { exact: true });
      const materialLabel = material.getByText('Материал', { exact: true });
      await expect(status).toHaveAttribute('data-ui-table-static-heading', 'true');
      await expect(material).not.toHaveAttribute('data-ui-table-static-heading');
      await expect(label).toHaveCSS('color', await tokenColor(label, '--steel-70'));
      await expect(materialLabel).toHaveCSS('color', await tokenColor(materialLabel, '--steel-70'));
      const effectiveOpacity = await label.evaluate(element => {
        let opacity = 1;
        for (
          let parent: HTMLElement | null = element;
          parent && parent.tagName !== 'TH';
          parent = parent.parentElement
        ) {
          opacity *= Number(getComputedStyle(parent).opacity);
        }
        return opacity;
      });
      expect(effectiveOpacity).toBe(palette === 'accent' ? 1 : 0.5);
      if (palette === 'accent') {
        expect(
          contrast(await luminance(label, 'color'), await luminance(status, 'backgroundColor'))
        ).toBeGreaterThanOrEqual(4.5);
      }

      const rows = page.locator('tbody tr');
      const order = await rows.allTextContents();
      await expect(status).toHaveCSS('pointer-events', 'none');
      await label.dispatchEvent('click');
      await expect(status.locator('svg')).toHaveCount(0);
      expect(await rows.allTextContents()).toEqual(order);
      await materialLabel.click();
      await expect(material.locator('svg')).toHaveCount(1);
      expect(await rows.allTextContents()).not.toEqual(order);
    });

    test(`Контур меню количества записей в таблице · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('table-stories--common-table-with-pagination-and-sorting-usage'));
      const input = page.locator('input[value="10 записей"]');
      const popup = page
        .locator('[data-ui-select-options]')
        .filter({ has: page.getByText('15 записей', { exact: true }) });
      const mobile = page.viewportSize()!.width < 600;
      const darkAccent = theme === 'dark' && palette === 'accent';
      const lightAccent = theme === 'light' && palette === 'accent';
      await expect(input).toHaveCSS(
        'border-top-color',
        await tokenColor(input, lightAccent ? '--steel-60' : '--steel-50')
      );
      if (lightAccent) {
        expect(
          contrast(
            await luminance(input, 'borderInlineStartColor'),
            await luminance(page.locator('body'), 'backgroundColor')
          )
        ).toBeGreaterThanOrEqual(3);
      }
      await input.hover();
      await expect(input).toHaveCSS('border-top-color', await tokenColor(input, '--steel-80'));
      await input.click();
      await expect(popup).toBeVisible();
      if (mobile) {
        await expect(popup).not.toHaveAttribute('data-popper-placement');
        await expect(popup).toHaveCSS('outline-style', 'none');
      } else {
        await expect(popup).toHaveAttribute('data-popper-placement', /^(top|bottom)-start$/);
        const { width, height } = (await popup.boundingBox())!;
        expect({ width, height }).toEqual({ width: 164, height: 96 });
        await expect(popup).toHaveCSS('box-shadow', 'rgba(0, 0, 0, 0.25) 0px 2px 8px 0px');
        await expect(popup).toHaveCSS('outline-style', darkAccent ? 'solid' : 'none');
        if (darkAccent) {
          await expect(popup).toHaveCSS('outline-width', '1px');
          await expect(popup).toHaveCSS('outline-offset', '-1px');
          await expect(popup).toHaveCSS('outline-color', await tokenColor(popup, '--steel-60'));
          expect(
            contrast(await luminance(popup, 'outlineColor'), await luminance(page.locator('body'), 'backgroundColor'))
          ).toBeGreaterThanOrEqual(3);
        }
        await expect(input).toBeFocused();
        await expect(input).toHaveCSS('border-top-color', await tokenColor(input, '--brand-sapphire-60'));
        await input.press('Escape');
        await expect(popup).toHaveCount(0);
        await expect(input).toBeFocused();
        await input.press('ArrowDown');
        await expect(popup).toBeVisible();
      }

      const option = popup.getByRole('option', { name: '15 записей', exact: true });
      await expect(option).toHaveAttribute('data-ui-pagination-select-item');
      await option.click();
      await expect(page.locator('input[value="15 записей"]')).toBeVisible();
      await expect(popup).toHaveCount(0);
    });

    test(`Контраст статусов, выбора строк и удаления в таблицах · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('table-stories--filterable-table'));
      const table = page.getByRole('table', { name: 'Остатки на складе' });
      for (const label of ['Заканчивается', 'Под заказ', 'В наличии']) {
        const status = table.locator('[data-ui-status]').filter({ hasText: label }).first();
        const text = status.getByText(label, { exact: true });
        await expect(text).toBeVisible();
        if (palette === 'accent') {
          expect(
            contrast(await luminance(text, 'color'), await luminance(status, 'backgroundColor')),
            label
          ).toBeGreaterThanOrEqual(4.5);
        } else {
          await expect(text).toHaveCSS('color', await tokenColor(text, '--steel-90'));
        }
      }

      await page.goto(story('table-stories--selectable-table'));
      const checkbox = page.locator('tbody').getByRole('checkbox').first();
      const header = page.locator('thead').getByRole('checkbox').first();
      await expect(checkbox).not.toBeChecked();
      const cell = checkbox.locator('xpath=ancestor::td').first();
      if (palette === 'accent') {
        expect(
          contrast(await luminance(checkbox, 'borderInlineStartColor'), await luminance(cell, 'backgroundColor'))
        ).toBeGreaterThanOrEqual(3);
      } else {
        await expect(checkbox).toHaveCSS('border-top-color', await tokenColor(checkbox, '--steel-60'));
      }
      await checkbox.press('Space');
      await expect(checkbox).toBeChecked();
      await expect(checkbox).toBeFocused();
      await expect(checkbox).toHaveCSS('outline-width', '2px');
      await expect(header).toBeChecked();
      await expect(header.locator('..').locator('[data-ui-checkbox-checkmark]')).toHaveCSS('opacity', '1');
      await checkbox.press('Space');
      await expect(checkbox).not.toBeChecked();

      await page.goto(story('table-stories--editable-cells-table'));
      const remove = page.getByRole('button', { name: 'Удалить', exact: true }).first();
      const icon = remove.locator('svg path').first();
      await expect(remove).toBeVisible();
      const activeColor = await tokenColor(remove, palette === 'accent' ? '--foreground-error' : '--spectrum-red-60');
      await expect(icon).toHaveCSS('fill', activeColor);
      if (palette === 'accent') {
        expect(
          contrast(await luminance(icon, 'fill'), await luminance(remove, 'backgroundColor'))
        ).toBeGreaterThanOrEqual(3);
      }

      await page.goto(story('components-checkbox-stories--checkbox-default'));
      const outside = page.getByRole('checkbox');

      await expect(outside).toHaveCSS(
        'border-top-color',
        await tokenColor(outside, palette === 'accent' ? '--steel-70' : '--steel-60')
      );
    });
  }
}
