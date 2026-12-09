import { expect, test } from '@playwright/test';

import { contrast, luminance } from './contrast';

test('all mobile dialogs place primary actions on the right', async ({ page }, info) => {
  test.skip(info.project.name === 'desktop', 'Mobile action ordering only');
  const stories = [
    { id: 'components-timepicker-stories--time-picker-period-with-seconds', trigger: 'Выбрать время' },
    { id: 'components-datepicker-stories--date-picker-open-picker-on-input-focus' },
    { id: 'components-modal-stories--modal-default', trigger: 'Изменить название' }
  ];
  for (const story of stories) {
    await page.goto(`/iframe.html?id=${story.id}&viewMode=story`);
    if (story.trigger) await page.getByRole('button', { name: story.trigger, exact: true }).click();
    else await page.getByRole('textbox').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.evaluate(async element => {
      const overlay = element.closest('[data-ui-modal]') ?? element;
      await Promise.all(overlay.getAnimations({ subtree: true }).map(animation => animation.finished));
    });
    const primary = dialog.locator('[data-ui-button-variant="primary"]').last();
    const secondary = dialog.locator('[data-ui-button-variant="secondary"]').last();
    await expect(primary).toBeInViewport();
    // Measure both actions in one frame, after the sheet entrance animation.
    const alignment = await dialog.evaluate(element => {
      const main = element.querySelectorAll('[data-ui-button-variant="primary"]');
      const cancel = element.querySelectorAll('[data-ui-button-variant="secondary"]');
      const mainBox = main[main.length - 1].getBoundingClientRect();
      const cancelBox = cancel[cancel.length - 1].getBoundingClientRect();
      return { verticalOffset: Math.abs(mainBox.y - cancelBox.y), mainX: mainBox.x, cancelX: cancelBox.x };
    });
    await expect(secondary).toBeInViewport();
    expect(alignment.verticalOffset).toBeLessThanOrEqual(1);
    expect(alignment.mainX).toBeGreaterThan(alignment.cancelX);
  }
});

test('adaptive time picker applies, cancels and restores focus', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/iframe.html?id=components-timepicker-stories--time-picker-with-label&viewMode=story');
  const input = page.locator('[data-ui-timepicker] input:not([type="hidden"])');
  await expect(input).toBeVisible({ timeout: 30000 });
  await page.evaluate(() =>
    document.documentElement.setAttribute(
      'data-theme',
      matchMedia('(prefers-color-scheme: dark)').matches ? 'dark-theme' : 'light-theme'
    )
  );
  const before = await input.inputValue();
  const mobile = info.project.name !== 'desktop';
  if (mobile) await input.click();
  else await page.getByRole('button', { name: 'Выбрать время', exact: true }).click();
  const selector = page.locator('[data-ui-time-selector]').first();
  await expect(selector).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(mobile ? 1 : 0);
  const hours = selector
    .locator('[class*="selector-column"]')
    .filter({ has: page.getByRole('button') })
    .first();
  const firstHour = hours.getByRole('button', { name: '00', exact: true });
  await firstHour.scrollIntoViewIfNeeded();
  await firstHour.focus();
  await page.keyboard.press('Enter');
  if (mobile) {
    await expect(input).toHaveValue(before);
    await page.getByRole('button', { name: 'Применить', exact: true }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(input).toBeFocused();
    await expect(input).toHaveValue(/^00:/);
    const accepted = await input.inputValue();
    await input.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const lastHour = selector.getByRole('button', { name: '23', exact: true }).first();
    await lastHour.scrollIntoViewIfNeeded();
    await lastHour.click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(input).toHaveValue(accepted);
    await input.click();
    await expect(selector.getByRole('button', { name: '00', exact: true }).first()).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await page.getByRole('button', { name: 'Отмена', exact: true }).click();
  } else {
    await page.getByRole('button', { name: 'Выбрать время', exact: true }).click();
    await expect(input).toHaveValue(/^00:/);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(4);
  expect(errors).toEqual([]);
  await info.attach('timepicker', { body: await page.screenshot(), contentType: 'image/png' });
});

test('period with seconds fits and uses loaded fonts in both themes', async ({ page }, info) => {
  await page.goto('/iframe.html?id=components-timepicker-stories--time-picker-period-with-seconds&viewMode=story');
  await expect(page.getByRole('textbox')).toBeVisible({ timeout: 30000 });
  await page.evaluate(() =>
    document.documentElement.setAttribute(
      'data-theme',
      matchMedia('(prefers-color-scheme: dark)').matches ? 'dark-theme' : 'light-theme'
    )
  );
  await page.getByRole('button', { name: 'Выбрать время', exact: true }).click();
  const selectors = page.locator('[data-ui-time-selector]');
  await expect(selectors).toHaveCount(2);
  for (const [index, title] of ['Начало', 'Окончание'].entries()) {
    const offset = await selectors
      .nth(index)
      .getByText(title, { exact: true })
      .evaluate(element => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const text = range.getBoundingClientRect();
        const block = element.closest('[data-ui-time-selector]')!.getBoundingClientRect();
        return Math.abs(text.x + text.width / 2 - block.x - block.width / 2);
      });
    expect(offset).toBeLessThanOrEqual(1);
  }
  const geometry = await selectors.evaluateAll(elements =>
    elements.map(element => {
      const bounds = element.getBoundingClientRect();
      return {
        width: element.clientWidth,
        scroll: element.scrollWidth,
        left: bounds.left,
        right: bounds.right,
        viewport: innerWidth
      };
    })
  );
  geometry.forEach(box => {
    expect(box.scroll - box.width).toBeLessThanOrEqual(1);
    expect(box.left).toBeGreaterThanOrEqual(0);
    expect(box.right).toBeLessThanOrEqual(box.viewport);
  });
  const text = selectors.first().getByRole('button', { name: '00', exact: true }).first().locator('span');
  const fonts = await text.evaluate(async element => {
    const style = getComputedStyle(element);
    const faces = await document.fonts.load(`${style.fontWeight} ${style.fontSize} "PT Root UI"`, 'Выберите время');
    return { family: style.fontFamily, loaded: faces.length > 0 && faces.every(face => face.status === 'loaded') };
  });
  expect(fonts.family).toContain('PT Root UI');
  expect(fonts.loaded).toBe(true);
  const background = await luminance(selectors.first(), 'backgroundColor');
  expect(contrast(await luminance(text, 'color'), background)).toBeGreaterThanOrEqual(4.5);
  if (info.project.name !== 'desktop') {
    const heading = page.getByRole('dialog').locator('h2');
    expect(contrast(await luminance(heading, 'color'), background)).toBeGreaterThanOrEqual(4.5);
    await expect(page.getByRole('button', { name: 'Применить', exact: true })).toBeInViewport();
  }
  await info.attach('period-seconds', { body: await page.screenshot(), contentType: 'image/png' });
});
