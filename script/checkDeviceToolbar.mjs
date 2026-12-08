import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const base = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006';
const frame = page.frameLocator('#storybook-preview-iframe');
const report = [];

try {
  await page.goto(`${base}/?path=/story/mobile-kit-responsive-stories--adaptive-grid`);
  await frame.getByText('Адаптивный Grid', { exact: true }).waitFor();
  await assertDevice('Desktop', 1440, 3);
  // Controls remain the source of args; use its existing text control.
  const label = page.locator('#control-label');
  await label.fill('Проверка');
  await frame.getByRole('button', { name: 'Проверка' }).first().click();
  await frame.getByRole('status').filter({ hasText: 'Нажатий: 1' }).waitFor();
  for (const [name, width, columns] of [['Tablet', 768, 2], ['Mobile', 375, 1], ['Desktop', 1440, 3]]) {
    await page.getByRole('button', { name, exact: true }).click();
    await assertDevice(name, width, columns);
    assert.equal(await frame.getByRole('button', { name: 'Проверка' }).count(), 3);
    assert.match(await frame.getByRole('status').innerText(), /Нажатий: 1/);
  }
  // Exercise keyboard activation, not a synthetic click.
  await page.getByRole('button', { name: 'Mobile', exact: true }).focus();
  await page.keyboard.press('Space');
  await assertDevice('Mobile', 375, 1);

  // Story navigation must not reset the viewport or reload the manager.
  await page.evaluate(() => { window.__deviceTest = true; });
  for (const id of ['mobile-kit-button', 'mobile-kit-button-stories']) {
    const group = page.locator(`#${id}`);
    if (await group.getAttribute('aria-expanded') === 'false') await group.click();
  }
  await page.locator('#mobile-kit-button-stories--current').click();
  await frame.getByRole('button', { name: 'Сохранить', exact: true }).waitFor();
  assert.equal(await frame.locator('body').evaluate(() => window.innerWidth), 375);
  assert.equal(await page.evaluate(() => window.__deviceTest), true);
  await page.locator('#mobile-kit-responsive-stories--adaptive-grid').click();
  await frame.getByText('Адаптивный Grid', { exact: true }).waitFor();
  await assertDevice('Mobile', 375, 1);

  for (const theme of ['Светлая', 'Темная']) {
    const toggle = page.getByRole('button', { name: `Переключить на тему ${theme}`, exact: true });
    if (await toggle.count()) await toggle.click();
    for (const [name, width, columns] of [['Desktop', 1440, 3], ['Tablet', 768, 2], ['Mobile', 375, 1]]) {
      await page.getByRole('button', { name, exact: true }).click();
      await assertDevice(name, width, columns);
    }
    const fonts = await frame.locator('body').evaluate(async () => {
      const weights = await Promise.all([400, 500, 700].map(async weight => {
        const loaded = await document.fonts.load(`${weight} 16px "PT Root UI"`, 'Проверка адаптивной сетки');
        return { weight, faces: loaded.length, loaded: loaded.length > 0 && loaded.every(face => face.status === 'loaded') };
      }));
      return { weights, font: getComputedStyle(document.querySelector('[data-responsive-card] p') ?? document.querySelector('[data-responsive-card]')).fontFamily };
    });
    assert.ok(fonts.weights.every(weight => weight.loaded));
    const contrast = await frame.locator('[data-responsive-card]').first().evaluate(card => {
      const rgb = value => value.match(/[\d.]+/g).slice(0, 3).map(Number);
      const luminance = color => rgb(color).map(x => x / 255).map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4).reduce((sum, x, i) => sum + x * [0.2126, 0.7152, 0.0722][i], 0);
      const background = getComputedStyle(card.closest('section')).backgroundColor;
      const text = getComputedStyle(card).color;
      const values = [luminance(background), luminance(text)].sort((a, b) => a - b);
      return { background, text, ratio: (values[1] + 0.05) / (values[0] + 0.05) };
    });
    assert.ok(contrast.ratio >= 4.5, `Insufficient body contrast: ${JSON.stringify(contrast)}`);
    report.push({ theme, fonts, contrast });
  }
  // Documentation remains a normal Docs page, not an artificially narrowed iframe.
  await page.locator('#mobile-kit-button-info--docs').click();
  await frame.locator('.sbdocs').first().waitFor();
  assert.equal(await page.getByRole('group', { name: 'Preview device' }).count(), 0);
  await page.locator('#mobile-kit-responsive-stories--adaptive-grid').click();
  await assertDevice('Mobile', 375, 1);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ passed: true, report, errors }, null, 2));
} finally {
  await browser.close();
}

async function assertDevice(name, width, columns) {
  await page.waitForFunction(width => document.querySelector('#storybook-preview-iframe')?.contentWindow?.innerWidth === width, width);
  assert.equal(await page.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), 'true');
  const cards = await frame.locator('[data-responsive-card]').evaluateAll(elements => elements.map(e => {
    const r = e.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y) };
  }));
  assert.equal(new Set(cards.filter(card => card.y === cards[0].y).map(card => card.x)).size, columns);
  const overflow = await frame.locator('body').evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 1, `Unexpected document overflow: ${overflow}`);
  const layout = await page.locator('#storybook-preview-iframe').evaluate(iframe => {
    const box = iframe.getBoundingClientRect();
    const workspace = document.querySelector('#storybook-preview-wrapper').getBoundingClientRect();
    const resizer = iframe.closest('[data-scale]');
    return { centerDelta: Math.abs((box.left + box.right - workspace.left - workspace.right) / 2), transition: getComputedStyle(resizer).transition, transform: getComputedStyle(iframe.parentElement).transform };
  });
  assert.ok(layout.centerDelta < 4, `Canvas not centered: ${JSON.stringify(layout)}`);
  assert.match(layout.transition, /width/);
  assert.ok(layout.transform === 'none' || layout.transform === 'matrix(1, 0, 0, 1, 0, 0)');
  report.push({ name, width, columns, overflow, layout });
}
