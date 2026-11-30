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
    const source = items.nth(1);
    const target = items.first();
    const grip = (item: Locator) => (rows ? item.getByRole('button').first() : item);
    const sourceGrip = grip(source);
    const targetGrip = grip(target);
    await sourceGrip.waitFor({ state: 'visible' });
    await expect(sourceGrip).toHaveAttribute('draggable', 'true');
    // Other lazy tables above the drag example change its page coordinates when they mount.
    await expect(page.locator('#storybook-docs [data-sb-skeleton="table"]')).toHaveCount(0, { timeout: 30000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const before = await items.allTextContents();

    // Grab the second item and drop before the first. The insertion edge is visible even on a narrow screen.
    // Use the same point on both grips so the projected item should align with the target.
    await targetGrip.evaluate(element =>
      window.scrollTo(0, window.scrollY + element.getBoundingClientRect().top - window.innerHeight / 2)
    );
    const position = { x: 12, y: 12 };
    await sourceGrip.hover({ position });
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    const start = await bounds(sourceGrip);
    const sourceBounds = await bounds(source);
    await page.mouse.move(start.x + position.x, start.y + position.y);
    await page.mouse.down();
    await page.mouse.move(start.x + 20, start.y + 12, { steps: 4 });
    await targetGrip.hover({ position: { x: 16, y: 12 } });
    const end = await bounds(targetGrip);
    const x = end.x + position.x;
    const y = end.y + position.y;
    await page.mouse.move(x, y);
    const preview = page.locator('[data-drag-preview]');
    await expect(preview).toHaveCount(1);
    await expect(preview).toBeInViewport();
    await expect(story.locator('[data-insert-line]')).toBeInViewport();
    await expect
      .poll(async () => {
        const box = await bounds(preview);
        const grabX = start.x + position.x - sourceBounds.x;
        const grabY = start.y + position.y - sourceBounds.y;
        return Math.max(Math.abs(box.y + grabY - y), Math.abs(box.x + grabX - x));
      })
      .toBeLessThan(5);
    const path = info.outputPath(`docs-${axis}.png`);
    await page.screenshot({ path });
    await info.attach('Проекция в документации', { path, contentType: 'image/png' });
    await page.mouse.up();
    await expect.poll(() => items.allTextContents()).toEqual([before[1], before[0], ...before.slice(2)]);
    await expect(preview).toHaveCount(0);
  });
}
