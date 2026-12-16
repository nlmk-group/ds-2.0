import { expect, Page, test } from '@playwright/test';

async function openStory(page: Page, id: string, args?: string) {
  const params = new URLSearchParams({ id, viewMode: 'story' });
  if (args) params.set('args', args);
  await page.goto('/iframe.html?' + params);
  await expect(page.locator('#storybook-root > *').first()).toBeAttached();
}

test('Density меняет размеры контролов в touch и поддерживает вложенное переопределение', async ({ page }) => {
  await openStory(page, 'introduction-density--density-touch');

  const defaultArea = page.locator('[data-density="default"]');
  const touchArea = page.locator('[data-density="touch"]');

  await expect(defaultArea.getByRole('button', { name: 'Подтвердить' })).toHaveCSS('height', '40px');
  await expect(defaultArea.getByRole('button', { name: 'Черновик' })).toHaveCSS('height', '32px');
  await expect(defaultArea.getByRole('button', { name: 'Сбросить' })).toHaveCSS('height', '28px');
  await expect(defaultArea.locator('input').first()).toHaveCSS('height', '40px');

  await expect(touchArea.getByRole('button', { name: 'Подтвердить' })).toHaveCSS('height', '48px');
  await expect(touchArea.getByRole('button', { name: 'Черновик' })).toHaveCSS('height', '44px');
  await expect(touchArea.getByRole('button', { name: 'Сбросить' })).toHaveCSS('height', '40px');
  await expect(touchArea.locator('input').first()).toHaveCSS('height', '48px');
  await expect(touchArea.locator('[data-ui-checkbox]').first()).toHaveCSS('min-height', '44px');

  await openStory(page, 'introduction-density--density-nested');
  await expect(page.getByRole('button', { name: 'Запустить линию' })).toHaveCSS('height', '48px');
  await expect(page.getByRole('button', { name: 'Применить' })).toHaveCSS('height', '40px');
  await expect(page.getByRole('button', { name: 'Сбросить' })).toHaveCSS('height', '40px');
});

test('Textarea сокращает длинный текст на мобильном экране, сохраняя значение для редактирования', async ({ page }, info) => {
  await openStory(page, 'components-input-stories--input-multiline-default');
  const field = page.getByRole('textbox');
  const preview = page.locator('[data-ui-textarea-preview]');
  const value = 'Длинный текст для примера. '.repeat(24).trim();
  await field.fill(value);
  await expect(preview).toBeHidden();
  await field.blur();
  await expect(field).toHaveValue(value);

  if (info.project.name === 'mobile-width') {
    const width = page.viewportSize()!.width;
    const fieldBox = (await field.boundingBox())!;
    expect(fieldBox.width).toBeGreaterThanOrEqual(width - 48);
    await expect(preview).toBeVisible();
    await expect(preview).toHaveAttribute('aria-hidden', 'true');
    await expect(preview).toHaveCSS('-webkit-line-clamp', '3');
    expect(await preview.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
    await field.focus();
    await expect(preview).toBeHidden();
    await expect(field).toHaveValue(value);
  } else {
    await expect(preview).toBeHidden();
  }
});

test('Строки Table масштабируются при data-density="touch"', async ({ page }) => {
  for (const [size, defaultHeight, touchHeight] of [
    ['m', '56px', '64px'],
    ['s', '40px', '48px'],
    ['xs', '32px', '44px']
  ]) {
    await openStory(page, 'table-stories--cell-states', `size:${size}`);
    const cell = page.getByRole('table', { name: 'Состояния ячеек' }).locator('tbody td').first();
    await expect(cell).toHaveCSS('height', defaultHeight);

    await page.evaluate(() => {
      document.documentElement.dataset.density = 'touch';
    });
    await expect(cell).toHaveCSS('height', touchHeight);

    await page.evaluate(() => {
      document.documentElement.removeAttribute('data-density');
    });
  }
});

test('SimpleSelect в режиме шторки блокирует скролл, закрывается по Escape и выбирает опцию', async ({ page }) => {
  await openStory(page, 'components-simpleselect-stories--simple-select-sheet');

  const input = page.locator('[data-ui-select-input]');
  await expect(input).toHaveRole('textbox');

  await page.locator('[data-ui-select-arrow-button]').click();
  const dialog = page.locator('[data-ui-overlay-sheet-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute('role', 'dialog');
  await expect(dialog.locator('[data-ui-overlay-sheet-handle]')).toHaveCount(0);
  await expect(dialog.getByLabel('Поиск')).not.toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');

  await page.locator('[data-ui-select-arrow-button]').click();
  await expect(dialog).toBeVisible();
  await dialog.locator('[data-ui-option-item]').filter({ hasText: 'Aluminum' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(input).toHaveValue('Aluminum');
});

test('MultiSelect в режиме шторки выбирает несколько опций и закрывается по кнопке Готово', async ({ page }, info) => {
  await openStory(page, 'components-multiselect-stories--multi-select-sheet');

  const input = page.locator('[data-ui-multi-select-input]');
  await expect(input).toHaveRole('textbox');

  await page.locator('[data-ui-select-arrow-button]').click();
  const dialog = page.locator('[data-ui-overlay-sheet-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel('Поиск')).not.toBeFocused();

  const selectAllBox = (await dialog
    .locator('[data-ui-multi-select-options] > [data-ui-checkbox] [data-ui-checkbox-wrapper]')
    .first()
    .boundingBox())!;
  const firstOptionBox = (await dialog
    .locator('[data-ui-option-item] [data-ui-checkbox-wrapper]')
    .first()
    .boundingBox())!;
  expect(Math.abs(selectAllBox.x - firstOptionBox.x)).toBeLessThanOrEqual(1);
  if (info.project.name === 'mobile-width') {
    const searchBox = (await dialog.getByLabel('Поиск').boundingBox())!;
    expect(Math.abs(firstOptionBox.x + firstOptionBox.width - (searchBox.x + searchBox.width))).toBeLessThanOrEqual(1);
    const firstOption = dialog.locator('[data-ui-option-item]').first();
    const beforeHover = await firstOption.evaluate(element => getComputedStyle(element).backgroundColor);
    await firstOption.hover();
    await expect(firstOption).toHaveCSS('background-color', beforeHover);
  }

  await dialog.locator('[data-ui-option-item]').filter({ hasText: 'Aluminum' }).click();
  await dialog.locator('[data-ui-option-item]').filter({ hasText: 'Nickel' }).click();
  await expect(dialog.locator('[data-ui-overlay-sheet-footer]')).toContainText('Выбрано: 2');

  const doneButton = dialog.getByRole('button', { name: 'Готово' });
  const dialogBox = (await dialog.boundingBox())!;
  const doneBox = (await doneButton.boundingBox())!;
  expect(doneBox.width).toBeGreaterThanOrEqual(dialogBox.width - 36);

  await doneButton.click();
  await expect(dialog).toHaveCount(0);
  await expect(input).toHaveValue(/Aluminum/);
  await expect(input).toHaveValue(/Nickel/);
});

test('DatePicker и TimePicker открываются шторкой и корректно закрываются', async ({ page }, info) => {
  await openStory(page, 'components-datepicker-stories--date-picker-sheet');
  await page.locator('[class*="calendar"] svg').first().click();
  const dateDialog = page.locator('[data-ui-overlay-sheet-dialog]');
  await expect(dateDialog).toBeVisible();
  await expect(dateDialog.locator('[data-ui-datepicker-calendar-panel]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dateDialog).toHaveCount(0);

  await openStory(page, 'components-datepicker-stories--date-picker-with-time');
  await page.locator('[class*="calendar"] svg').first().click();
  if (info.project.name === 'mobile-width') {
    await expect(dateDialog).toBeVisible();
    await expect(dateDialog.getByRole('tab', { name: 'Календарь' })).toHaveAttribute('aria-selected', 'true');
    await dateDialog.getByRole('button', { name: 'Далее' }).click();
    await expect(dateDialog.getByRole('tab', { name: 'Время' })).toHaveAttribute('aria-selected', 'true');
    await dateDialog.getByRole('button', { name: 'Применить' }).click();
    await expect(dateDialog).toHaveCount(0);
  } else {
    await expect(dateDialog).toHaveCount(0);
    await expect(page.locator('[data-ui-datepicker-calendar-panel]')).toBeVisible();
  }

  await openStory(page, 'components-timepicker-stories--time-picker-sheet');
  await page.locator('[class*="clock"]').first().click();
  const timeDialog = page.locator('[data-ui-overlay-sheet-dialog]');
  await expect(timeDialog).toBeVisible();
  const selector = timeDialog.locator('[data-ui-time-selector]').first();
  await expect(selector).toBeVisible();
  const timeDialogBox = (await timeDialog.boundingBox())!;
  const selectorBox = (await selector.boundingBox())!;
  expect(selectorBox.width).toBeGreaterThanOrEqual(timeDialogBox.width - 36);
  if (info.project.name === 'mobile-width') {
    const columnWidths = await selector.evaluate(element =>
      getComputedStyle(element).gridTemplateColumns.split(' ').map(Number.parseFloat)
    );
    expect(columnWidths).toHaveLength(2);
    expect(Math.abs(columnWidths[0] - columnWidths[1])).toBeLessThanOrEqual(1);
    expect(selectorBox.height).toBeCloseTo(page.viewportSize()!.height * 0.42, 0);
    await expect(selector).toHaveCSS('box-shadow', 'none');
  }

  const cancelButton = timeDialog.getByRole('button', { name: 'Отмена' });
  const applyButton = timeDialog.getByRole('button', { name: 'Применить' });
  await expect(cancelButton).toBeVisible();
  await expect(applyButton).toBeVisible();
  const cancelBox = (await cancelButton.boundingBox())!;
  const applyBox = (await applyButton.boundingBox())!;
  expect(cancelBox.x).toBeLessThan(applyBox.x);

  await applyButton.click();
  await expect(timeDialog).toHaveCount(0);
});

test('Modal с mobileVariant="bottom-sheet" прижимается к низу на узком экране и возвращает фокус', async ({
  page
}, info) => {
  await openStory(page, 'components-modal-stories--modal-bottom-sheet');

  const trigger = page.getByRole('button', { name: 'Открыть параметры смены' });
  await trigger.click();

  const wrapper = page.locator('[data-ui-modal]');
  const dialog = page.getByRole('dialog');
  await expect(wrapper).toHaveAttribute('data-mobile-variant', 'bottom-sheet');
  await expect(dialog).toBeVisible();

  const viewport = page.viewportSize()!;
  if (info.project.name === 'mobile-width') {
    await expect
      .poll(async () => {
        const box = await dialog.boundingBox();
        return box ? Math.max(Math.abs(box.width - viewport.width), Math.abs(box.y + box.height - viewport.height)) : 999;
      })
      .toBeLessThanOrEqual(2);
  } else {
    const box = (await dialog.boundingBox())!;
    expect(box.width).toBeLessThan(viewport.width - 100);
  }

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
