import { expect, test } from '@playwright/test';

test('Modal keeps short actions inline and stacks long actions without clipping', async ({ page }) => {
  await page.goto('/iframe.html?id=components-modal-stories--modal-default&viewMode=story');
  await page.getByRole('button', { name: 'Изменить название', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.evaluate(async element => {
    await document.fonts.ready;
    await Promise.all(element.closest('[data-ui-modal]')!.getAnimations({ subtree: true }).map(a => a.finished));
  });
  const primary = dialog.locator('[data-ui-button-variant="primary"]');
  const secondary = dialog.locator('[data-ui-button-variant="secondary"]:not([data-ui-modal-button])');
  const shortPrimary = (await primary.boundingBox())!;
  const shortSecondary = (await secondary.boundingBox())!;
  expect(Math.abs(shortPrimary.y - shortSecondary.y)).toBeLessThanOrEqual(1);

  // Change only label text, retaining the real Button markup and shared styles.
  for (const [button, label] of [
    [primary, 'Сохранить все внесённые изменения'],
    [secondary, 'Вернуться к редактированию заявки']
  ] as const) {
    await button.evaluate((element, text) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const node = walker.nextNode();
      if (!node) throw new Error('Missing button label');
      node.textContent = text;
    }, label);
  }
  const main = (await primary.boundingBox())!;
  const cancel = (await secondary.boundingBox())!;
  expect(Math.abs(main.y - cancel.y)).toBeGreaterThanOrEqual(Math.min(main.height, cancel.height));
  expect(Math.abs(main.width - cancel.width)).toBeLessThanOrEqual(1);
  const groupWidth = await primary.evaluate(element => element.parentElement!.clientWidth);
  expect(main.width).toBeCloseTo(groupWidth, 0);
  for (const button of [primary, secondary]) {
    expect(await button.evaluate(element => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const text = range.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      return text.top >= box.top && text.bottom <= box.bottom && text.left >= box.left && text.right <= box.right;
    })).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await primary.evaluate(element => {
    element.querySelector('span')!.textContent = 'Сохранить';
  });
  await secondary.evaluate(element => {
    element.querySelector('span')!.textContent = 'Отменить';
  });
  expect(Math.abs((await primary.boundingBox())!.y - (await secondary.boundingBox())!.y)).toBeLessThanOrEqual(1);
});

test('DatePicker scroll area remains inside a short viewport', async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 360 });
  await page.goto('/iframe.html?id=components-datepicker-stories--date-picker-default&viewMode=story&args=withPortal:true');
  await page.locator('[data-ui-input-custom-icon]').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.evaluate(async element => {
    await Promise.all(element.closest('[data-ui-modal]')!.getAnimations({ subtree: true }).map(a => a.finished));
  });
  const scroll = page.locator('[data-ui-datepicker-scroll-area]');
  const box = (await scroll.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(361);
  await expect(scroll).toHaveCSS('overflow-y', 'auto');
  expect(await scroll.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
  await scroll.evaluate(element => { element.scrollTop = element.scrollHeight; });
  await expect(page.locator('[data-ui-datepicker-cell="day"]').last()).toBeInViewport();
});
