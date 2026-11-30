import { expect, Locator, test } from '@playwright/test';

async function bounds(element: Locator) {
  const rect = await element.boundingBox();
  if (!rect) throw new Error('Элемент таблицы отсутствует');
  return rect;
}

for (const library of ['react-dnd', 'dnd-kit']) {
  for (const axis of ['rows', 'columns']) {
    test(`Перестановка ${axis} с видимой проекцией · ${library}`, async ({ page }, info) => {
      await page.goto(
        `/iframe.html?id=table-stories--draggable-${axis}-table-indicator-r-dnd&viewMode=story&args=library:${library}`
      );
      const table = page.locator('#storybook-root table').first();
      const rows = axis === 'rows';
      const items = table.locator(rows ? 'tbody tr' : 'thead th');
      await expect(items.first()).toBeVisible();
      const before = await items.allTextContents();
      for (const [from, to] of [
        [0, 1],
        [1, 0]
      ]) {
        const forward = from < to;
        const fraction = forward ? 0.8 : 0.2;
        const handle = rows ? items.nth(from).locator('button, [role="button"]').first() : items.nth(from);
        await handle.scrollIntoViewIfNeeded();
        const source = await bounds(handle);
        const target = await bounds(items.nth(to));
        const startX = source.x + Math.min(source.width / 2, 64);
        const startY = source.y + source.height / 2;
        const endX = rows ? startX : target.x + target.width * fraction;
        const endY = rows ? target.y + target.height * fraction : startY;
        await page.mouse.move(startX, startY);
        await page.mouse.down();
        await page.mouse.move(startX + 6, startY + 2, { steps: 4 });
        await page.mouse.move(endX, endY, { steps: 16 });
        await page.mouse.move(endX + 1, endY + 1);
        const preview = page.locator('[data-drag-preview]');
        const marker = page.locator('[data-insert-line]');
        await expect(preview).toBeVisible();
        await expect(marker).toBeInViewport();
        const line = await bounds(marker);
        expect(
          Math.abs(
            rows ? line.y - target.y - (forward ? target.height : 0) : line.x - target.x - (forward ? target.width : 0)
          )
        ).toBeLessThan(4);
        const projection = await bounds(preview);
        expect(Math.abs(rows ? projection.y - source.y : projection.x - source.x)).toBeGreaterThan(6);
        const capture = info.outputPath(`projection-${from}-${to}.png`);
        await page.screenshot({ path: capture });
        await info.attach('Положение перед отпусканием мыши', {
          path: capture,
          contentType: 'image/png'
        });
        await page.mouse.up();
        await expect
          .poll(() => items.allTextContents())
          .toEqual(forward ? [before[1], before[0], ...before.slice(2)] : before);
        await expect(marker).toHaveCount(0);
      }
    });
  }
}

test('Автозаполнение выделяет прямоугольник и применяет его после отпускания', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--fill-cell-table&viewMode=story');
  const cell = (r: number, c: number) => page.locator(`[data-fill-row="${r}"][data-fill-col="${c}"]`);
  const source = cell(0, 0);
  await source.click();
  const original = await source.innerText();
  const outside = await cell(2, 1).innerText();
  const handle = await bounds(page.locator('[data-fill-handle]'));
  const target = await bounds(cell(1, 1));
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, { steps: 8 });
  await expect(cell(1, 1).locator('[data-fill-handle]')).toBeVisible();
  await page.mouse.up();
  for (const r of [0, 1]) {
    for (const c of [0, 1]) await expect(cell(r, c)).toHaveText(original);
  }
  await expect(cell(2, 1)).toHaveText(outside);
  await source.focus();
  await page.keyboard.press('Shift+ArrowDown');
  await page.keyboard.press('Shift+ArrowDown');
  await page.keyboard.press('Escape');
  await expect(cell(2, 0)).toHaveText(outside);
  const zero = cell(0, 6);
  await zero.focus();
  await page.keyboard.press('Shift+ArrowLeft');
  await page.keyboard.press('Shift+ArrowDown');
  await page.keyboard.press('Enter');
  await expect(cell(0, 5)).toHaveText('0');
  await expect(cell(1, 5)).toHaveText('0');
  await expect(cell(2, 5)).toHaveText('30');
});

test('Заполнение 3 × 4 в обратную сторону сохраняет значения вне диапазона', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--fill-cell-table&viewMode=story');
  const cells = page.locator('td[data-fill-row]');
  const source = page.locator('[data-fill-row="2"][data-fill-col="3"]');
  await source.focus();
  const original = await cells.allTextContents();
  const value = await source.textContent();
  for (const key of ['ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'ArrowUp', 'ArrowUp']) {
    await page.keyboard.press('Shift+' + key);
  }
  await expect(page.locator('[data-fill-row="0"][data-fill-col="0"] [data-fill-handle]')).toBeVisible();
  expect(await cells.allTextContents()).toEqual(original);
  await page.keyboard.press('Enter');
  const expected = original.map((text, index) => (Math.floor(index / 7) < 3 && index % 7 < 4 ? value : text));
  await expect.poll(() => cells.allTextContents()).toEqual(expected);

  await source.scrollIntoViewIfNeeded();
  const handle = await bounds(source.locator('[data-fill-handle]'));
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(1, 1, { steps: 12 });
  await page.mouse.up();
  expect(await cells.allTextContents()).toEqual(expected);
});

for (const axis of ['columns', 'rows']) {
  test(`Проекция ${axis} остаётся под курсором на прокрученной странице документации`, async ({ page }, info) => {
    await page.goto('/iframe.html?id=table-stories--docs&viewMode=docs');
    const story = page.locator(`#story--table-stories--draggable-${axis}-table-indicator-r-dnd-inner`);
    await story.scrollIntoViewIfNeeded();
    const rows = axis === 'rows';
    const items = story.locator(rows ? 'tbody tr' : 'thead th');
    const handle = rows ? items.first().getByRole('button').first() : items.first();
    await handle.hover();
    const scroller = story.locator('[class*="tableContainer"]').first();
    if (!rows && info.project.name === 'mobile-width') {
      // Keep a grabbable part of the first header and the far edge of the second header visible.
      const nextHeader = await bounds(items.nth(1));
      const frame = await bounds(scroller);
      await scroller.evaluate(
        (node, offset) => {
          node.scrollLeft += offset;
        },
        Math.max(0, nextHeader.x + nextHeader.width - frame.x - frame.width + 8)
      );
    }
    const viewport = await bounds(scroller);
    const source = await bounds(items.first());
    const grip = await bounds(handle);
    const next = await bounds(items.nth(1));
    const x = rows ? grip.x + grip.width / 2 : Math.max(viewport.x + 8, grip.x + Math.min(grip.width / 2, 30));
    const y = grip.y + grip.height / 2;
    const endX = rows ? x : Math.min(next.x + next.width * 0.65, page.viewportSize()!.width - 10);
    const endY = rows ? next.y + next.height * 0.75 : y + 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 7, y, { steps: 3 });
    await page.mouse.move(endX, endY, { steps: 12 });
    await page.mouse.move(endX + 1, endY + 1);
    const preview = page.locator('[data-drag-preview]');
    await expect(preview).toHaveCount(1);
    await expect(preview).toBeInViewport();
    await expect(story.locator('[data-insert-line]')).toBeInViewport();
    await expect
      .poll(async () => {
        const box = await bounds(preview);
        return Math.max(Math.abs(box.y - (endY + 1 - y + source.y)), Math.abs(box.x - (endX + 1 - x + source.x)));
      })
      .toBeLessThan(5);
    const path = info.outputPath(`docs-${axis}.png`);
    await page.screenshot({ path });
    await info.attach('Проекция в документации', { path, contentType: 'image/png' });
    await page.mouse.up();
    await expect(preview).toHaveCount(0);
  });
}
