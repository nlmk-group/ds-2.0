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
