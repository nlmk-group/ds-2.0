import { expect, Locator, Page, test } from '@playwright/test';

import { contrast, luminance } from './contrast';

const panelSelector = '[data-ui-datepicker-calendar-panel]';
const cells = (page: Page, mode: string) => page.locator(`[data-ui-datepicker-cell="${mode}"]`);

async function open(page: Page, story = 'date-picker-default', args = '') {
  await page.clock.setFixedTime(new Date(2027, 3, 15, 12));
  await page.goto(`/iframe.html?id=components-datepicker-stories--${story}&viewMode=story${args}`);
  await page.evaluate(() => {
    document.documentElement.setAttribute(
      'data-theme',
      matchMedia('(prefers-color-scheme: dark)').matches ? 'dark-theme' : 'light-theme'
    );
  });
  await page.locator('[data-ui-input-custom-icon]').click();
  await expect(page.locator(panelSelector)).toBeVisible();
  await page.locator(panelSelector).evaluate(async element => {
    const overlay = element.closest('[data-ui-modal]') ?? element;
    await Promise.all(overlay.getAnimations({ subtree: true }).map(animation => animation.finished));
  });
}

async function fits(page: Page, mode: string, mobile: boolean) {
  const panel = page.locator(panelSelector);
  await expect(panel).toHaveAttribute('data-ui-datepicker-mode', mode);
  const box = (await panel.boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const items = cells(page, mode);
  if (mode !== 'day') await expect(items).toHaveCount(12);
  const row = await items.evaluateAll(elements =>
    elements.slice(0, 7).map(e => {
      const r = e.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    })
  );
  if (mode === 'day') {
    // The first month row can start with empty cells before the first day.
    expect(
      await items.first().evaluate(e => getComputedStyle(e.parentElement!).gridTemplateColumns.split(' ').length)
    ).toBe(7);
    expect(new Set(row.map(r => r.x)).size).toBe(7);
  } else {
    expect(row[0].y).toBe(row[2].y);
    expect(row[3].y).toBeGreaterThan(row[0].y);
  }
  if (mobile) {
    expect(row[0].height).toBeGreaterThanOrEqual(44);
    expect(row[0].width).toBeGreaterThanOrEqual(mode === 'day' && viewport.width === 320 ? 41 : 44);
    const buttons = panel.locator('button');
    for (const button of await buttons.all()) {
      if (!(await button.isVisible())) continue;
      const target = (await button.boundingBox())!;
      expect(target.width).toBeGreaterThanOrEqual(44);
      expect(target.height).toBeGreaterThanOrEqual(44);
    }
  } else {
    expect(box.width).toBe(312);
  }
}

async function activateText(cell: Locator, text: string) {
  await cell.filter({ hasText: new RegExp(`^${text}$`) }).click();
}

test('all modes, arrows, return transitions, date commit and outside dismissal', async ({ page }, info) => {
  const mobile = page.viewportSize()!.width <= 430;
  await open(page);
  await fits(page, 'day', mobile);
  const heading = page.getByTestId('level-switcher');
  expect(
    contrast(await luminance(heading, 'color'), await luminance(page.locator(panelSelector), 'backgroundColor'))
  ).toBeGreaterThanOrEqual(4.5);
  await page.locator(`${panelSelector} button`).last().click();
  await expect(page.getByTestId('level-switcher')).toContainText('Май');
  await page.locator(`${panelSelector} button`).first().click();
  await expect(page.getByTestId('level-switcher')).toContainText('Апрель');
  if (mobile) await page.getByTestId('level-switcher').locator('button').click();
  else await page.getByTestId('level-switcher').click();
  await fits(page, 'month', mobile);
  await expect(page.getByTestId('level-switcher')).toContainText('2027');
  await expect(cells(page, 'month')).toHaveText([
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь'
  ]);
  await page.locator(`${panelSelector} button`).last().click();
  await expect(page.getByTestId('level-switcher')).toContainText('2028');
  await page.locator(`${panelSelector} button`).first().click();
  await expect(page.getByTestId('level-switcher')).toContainText('2027');
  if (mobile) await page.getByTestId('level-switcher').locator('button').click();
  else await page.getByTestId('level-switcher').click();
  await fits(page, 'year', mobile);
  await expect(page.getByTestId('level-switcher')).toContainText('2021 — 2032');
  const firstYear = Number(await cells(page, 'year').first().textContent());
  await page.locator(`${panelSelector} button`).last().click();
  await expect(cells(page, 'year').first()).toHaveText(String(firstYear + 12));
  await page.locator(`${panelSelector} button`).first().click();
  await activateText(cells(page, 'year'), '2027');
  await fits(page, 'month', mobile);
  await activateText(cells(page, 'month'), 'Апрель');
  await fits(page, 'day', mobile);
  await info.attach('day-calendar', { body: await page.locator(panelSelector).screenshot(), contentType: 'image/png' });
  await page.locator('[id="16-04-2027"]').click();
  await expect(page.locator(panelSelector)).toHaveCount(0);
  await expect(page.locator('[data-ui-textfield]')).toHaveValue('16.04.2027');
  await page.locator('[data-ui-input-custom-icon]').click();
  await expect(page.locator('[id="16-04-2027"]')).toHaveAttribute('data-testid', 'selected');
  await page.mouse.click(1, 1);
  await expect(page.locator(panelSelector)).toHaveCount(0);
});

test('portal, narrow height and font assets', async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 360 });
  await open(page, 'date-picker-default', '&args=withPortal:true');
  const panel = page.locator(panelSelector);
  const box = (await panel.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  if (page.viewportSize()!.width <= 430) {
    const scrollArea = page.locator('[data-ui-datepicker-scroll-area]');
    const visibleBox = (await scrollArea.boundingBox())!;
    expect(visibleBox.y + visibleBox.height).toBeLessThanOrEqual(361);
    await expect(scrollArea).toHaveCSS('overflow-y', 'auto');
    await scrollArea.evaluate(e => {
      e.scrollTop = e.scrollHeight;
    });
  }
  const font = await panel.evaluate(async e => {
    const sample = e.querySelector('span') || e;
    const s = getComputedStyle(sample);
    const faces = await document.fonts.load(`${s.fontWeight} ${s.fontSize} "PT Root UI"`, 'Дата Апрель Сентябрь');
    return { family: s.fontFamily, loaded: faces.length > 0 && faces.every(f => f.status === 'loaded') };
  });
  expect(font.family).toContain('PT Root UI');
  expect(font.loaded).toBe(true);
});
