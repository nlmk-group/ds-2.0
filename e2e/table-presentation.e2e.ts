import { expect, test } from '@playwright/test';

for (const variant of ['dynamic-row-height', 'horizontal-virtualization']) {
  test(`Выравнивание данных и статусов при виртуализации · ${variant}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=table-stories--virtualized-table-with-${variant}&viewMode=story`);
    const table = page.getByRole('table');
    const status = table.getByRole('columnheader', { name: 'Статус' });
    await table.getByRole('columnheader', { name: 'ID', exact: true }).waitFor();

    // On narrow screens a virtualized column mounts only when its scroll range is visible.
    const scroll = table.locator('../..');
    for (const theme of ['light-theme', 'dark-theme']) {
      await page.evaluate(value => {
        document.documentElement.dataset.theme = value;
      }, theme);
      await scroll.evaluate(el => {
        el.scrollLeft = 0;
      });
      const firstRow = table.locator('tbody tr').first();
      for (const [index, name, alignment] of [
        [0, 'ID', 'left'],
        [1, 'Имя', 'left'],
        [3, 'Возраст', 'right']
      ] as const) {
        if (variant === 'horizontal-virtualization' && index === 3) {
          await scroll.evaluate(el => {
            el.scrollLeft = 150;
          });
        }
        const header = table.getByRole('columnheader', { name, exact: true });
        const currentIndex = await header.evaluate(el => (el as HTMLTableCellElement).cellIndex);
        await expect(firstRow.locator('td').nth(currentIndex).locator('[data-ui-cell-content] > *')).toHaveCSS(
          'text-align',
          alignment
        );
        expect(
          await header.evaluate((el, side) => {
            const range = document.createRange();
            range.selectNodeContents(el.querySelector('[data-ui-typography]') ?? el.querySelector('p, span')!);
            const title = range.getBoundingClientRect();
            const cell = el.getBoundingClientRect();
            return side === 'right' ? cell.right - title.right : title.left - cell.left;
          }, alignment)
        ).toBeLessThan(12);
      }
      if (variant === 'horizontal-virtualization')
        await scroll.evaluate(el => {
          el.scrollLeft = 520;
        });
      await status.scrollIntoViewIfNeeded();
      await expect(firstRow.locator('[data-ui-status]')).toHaveText('На проверке');
      await expect(table.locator('tbody tr').nth(1).locator('[data-ui-status]')).toHaveText('Подтверждён');
      if (variant === 'dynamic-row-height') {
        await scroll.evaluate(el => {
          el.scrollTop = 2000;
        });
        await expect(firstRow.locator('td').first()).not.toHaveText('1');
        await expect(firstRow.locator('[data-ui-status]')).toBeVisible();
        await scroll.evaluate(el => {
          el.scrollTop = 0;
        });
        await expect(firstRow.locator('td').first()).toHaveText('1');
      }
    }
  });
}

test('Статусы в группе показателей и размер бейджа приёмки', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--group-header-table-with-resize&viewMode=story');
  const rows = page.locator('#storybook-root tbody tr');
  await expect(rows.first().locator('[data-ui-status]')).toHaveText('Принято');
  await expect(rows.nth(1).locator('[data-ui-status]')).toHaveText('На проверке');
  await page.goto('/iframe.html?id=table-stories--expandable-table&viewMode=story');
  const accepted = page.locator('[data-ui-badge]').filter({ hasText: 'Принято' }).first();
  await expect(accepted).toBeVisible();
  expect((await accepted.boundingBox())!.height).toBeGreaterThanOrEqual(24);
});

for (const example of ['table-with-settings', 'local-storage-table']) {
  test(`Шеврон раскрывает группу колонок с клавиатуры · ${example}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=table-stories--${example}&viewMode=story`);
    const trigger =
      example === 'table-with-settings'
        ? page.getByTitle('Настройки таблицы')
        : page.getByRole('button', { name: 'Настроить столбцы' });
    await trigger.click();
    const button = page.getByRole('button', { name: 'Личные данные', exact: true });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await button.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(button.locator('svg')).toHaveCSS('transform', 'matrix(0, 1, -1, 0, 0, 0)');
    await button.press('Space');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });
}

test('Граница «Предприятие» меняет ширину только при перетаскивании', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--group-header-table-with-resize&viewMode=story');
  const grip = page.getByRole('separator', { name: 'Ширина: Предприятие', exact: true });
  const header = page.locator('th').filter({ has: grip });
  await grip.scrollIntoViewIfNeeded();
  const table = page.locator('#storybook-root table');
  const dimensions = await table.evaluate(el => ({
    viewport: el.parentElement!.clientWidth,
    width: el.getBoundingClientRect().width
  }));
  expect(dimensions.width).toBeGreaterThanOrEqual(dimensions.viewport - 1);
  const bounds = (await header.boundingBox())!;
  const initial = Math.round(bounds.width);
  const x = Math.floor(bounds.x + bounds.width - 1);
  const y = Math.floor(bounds.y + bounds.height * 0.75);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.up();
  await page.mouse.move(x + 40, y);
  await expect(grip).toHaveAttribute('aria-valuenow', String(initial));

  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 50, y + 80, { steps: 5 });
  await expect(grip).toHaveAttribute('aria-valuenow', String(initial + 50));
  await page.mouse.up();
  await page.mouse.move(x + 100, y);
  expect(Math.round((await header.boundingBox())!.width)).toBe(initial + 50);
  await grip.press('ArrowLeft');
  expect(Math.round((await header.boundingBox())!.width)).toBe(initial + 34);
});

test('Недоступное количество закрашивает всю ячейку при наведении на строку', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--row-highlight&viewMode=story');
  const cell = page
    .getByRole('cell', { name: '8', exact: true })
    .filter({ hasNot: page.getByRole('spinbutton') })
    .and(page.locator('td[aria-disabled="true"]'));
  await expect(cell).toBeVisible();
  for (const theme of ['light-theme', 'dark-theme']) {
    await page.evaluate(t => {
      document.documentElement.dataset.theme = t;
    }, theme);
    const gray = await cell.evaluate(el => {
      const probe = document.createElement('span');
      probe.style.backgroundColor = 'var(--steel-30)';
      el.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    });
    await expect(cell).toHaveCSS('background-color', gray);
    await cell.locator('..').getByRole('cell').first().hover();
    await expect(cell).toHaveCSS('background-color', gray);
  }
});
