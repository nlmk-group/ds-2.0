import { expect, Page, test } from '@playwright/test';

import { contrast, luminance } from './contrast';

async function openStory(page: Page, story: string) {
  await page.goto(`/iframe.html?id=components-datepicker-stories--${story}&viewMode=story`);
  await expect(page.getByRole('textbox')).toBeVisible({ timeout: 25000 });
  await page.evaluate(() => {
    document.documentElement.setAttribute(
      'data-theme',
      matchMedia('(prefers-color-scheme: dark)').matches ? 'dark-theme' : 'light-theme'
    );
  });
}

test('focus opening, Next, keyboard selection, apply and cancel stay stable', async ({ page }, info) => {
  await openStory(page, 'date-picker-open-picker-on-input-focus');
  const input = page.getByRole('textbox');
  await input.tap();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Далее', exact: true }).tap();
  await expect(page.getByRole('tab', { name: 'Время', exact: true })).toHaveAttribute('aria-selected', 'true');
  const hours = page.getByRole('listbox', { name: 'Часы', exact: true });
  const selected = hours.locator('[aria-selected="true"]');
  await expect(selected).toBeInViewport();
  await hours.focus();
  await page.keyboard.press('Home');
  await expect(selected).toHaveText('00');
  await page.keyboard.press('ArrowDown');
  await expect(selected).toHaveText('01');
  await expect(selected).toBeInViewport();
  const apply = page.getByRole('button', { name: 'Применить', exact: true });
  await expect(apply).toBeInViewport();
  const panel = page.locator('[data-ui-datepicker-calendar-panel]');
  const heading = page.getByRole('dialog').locator('h2');
  const body = hours.getByRole('option', { name: '02', exact: true }).locator('span');
  const background = await luminance(panel, 'backgroundColor');
  expect(contrast(await luminance(heading, 'color'), background)).toBeGreaterThanOrEqual(4.5);
  expect(contrast(await luminance(body, 'color'), background)).toBeGreaterThanOrEqual(4.5);
  const fonts = await panel.evaluate(async element => {
    const samples = [element.querySelector('span')!, element.ownerDocument.querySelector('h2')!];
    return Promise.all(
      samples.map(async sample => {
        const style = getComputedStyle(sample);
        const faces = await document.fonts.load(
          `${style.fontWeight} ${style.fontSize} "PT Root UI"`,
          'Дата Время Февраль'
        );
        return { family: style.fontFamily, loaded: faces.length > 0 && faces.every(face => face.status === 'loaded') };
      })
    );
  });
  fonts.forEach(font => {
    expect(font.family).toContain('PT Root UI');
    expect(font.loaded).toBe(true);
  });
  await info.attach('mobile-time-picker', { body: await page.screenshot(), contentType: 'image/png' });
  await apply.tap();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(input).toHaveValue(/ 01:\d\d$/);
  await page.waitForTimeout(300);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.locator('[data-ui-input-custom-icon] svg').tap();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('tab', { name: 'Время', exact: true }).tap();
  await hours.focus();
  await page.keyboard.press('End');
  await page.getByRole('button', { name: 'Отменить', exact: true }).tap();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(input).toHaveValue(/ 01:\d\d$/);
});

for (const story of ['date-picker-extra-compact', 'date-picker-with-infinite-time-scroll']) {
  test(`${story}: field actions are vertically centered`, async ({ page }) => {
    await openStory(page, story);
    const offsets = await page.getByRole('textbox').evaluate(input => {
      const field = input.getBoundingClientRect();
      return Array.from(
        input.parentElement!.querySelectorAll('[data-ui-input-custom-icon], [data-ui-input-reset-icon]')
      ).map(action => {
        const box = action.getBoundingClientRect();
        return Math.abs(box.y + box.height / 2 - field.y - field.height / 2);
      });
    });
    expect(offsets.length).toBeGreaterThan(0);
    offsets.forEach(offset => expect(offset).toBeLessThanOrEqual(1));
  });
}

test('seconds and infinite lists reveal the selected value after switching tabs', async ({ page }) => {
  for (const story of ['date-picker-with-seconds', 'date-picker-with-infinite-time-scroll']) {
    await openStory(page, story);
    await page.locator('[data-ui-input-custom-icon] svg').tap();
    await page.getByRole('button', { name: 'Далее', exact: true }).tap();
    for (const column of await page.getByRole('listbox').all()) {
      await expect
        .poll(async () =>
          column.evaluate(element => {
            const bounds = element.getBoundingClientRect();
            return Array.from(element.querySelectorAll('[aria-selected="true"]')).some(selected => {
              const box = selected.getBoundingClientRect();
              return box.top >= bounds.top + 32 && box.bottom <= bounds.bottom + 1;
            });
          })
        )
        .toBe(true);
    }
    await page.getByRole('button', { name: 'Отменить', exact: true }).tap();
  }
});
