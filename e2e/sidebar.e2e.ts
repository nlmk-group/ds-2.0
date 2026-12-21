import { expect, test } from '@playwright/test';

const story = '/iframe.html?viewMode=story&id=components-sidebar-stories--sidebar-keyboard-navigation';

test('Подменю Sidebar помещается в окно, кнопка возврата сохраняет раздел и фокус', async ({ page }) => {
  await page.goto(story);
  const burger = page.locator('[data-ui-sidebar-burger]');
  const parent = page.locator('[data-ui-sidebar-menu-item][title="Задание на добавление"]');
  const menu = page.locator('[data-ui-sidebar-adaptive-menu]');
  const panel = page.locator('[data-ui-sidebar-submenu]');
  const back = panel.getByRole('button', { name: 'Назад' });
  const nested = panel.locator('[data-ui-sidebar-submenu-item]').filter({ hasText: 'Обработка и термообработка' });

  if (page.viewportSize()!.width >= 768) {
    await page.locator('[data-ui-sidebar-collapse-button]').click();
    await parent.click();
    await expect(panel).toBeInViewport({ ratio: 1 });
    await expect(back).toHaveCount(0);
    await expect.poll(async () => (await panel.boundingBox())!.x).toBe(256);
    return;
  }

  await burger.click();
  for (const width of [320, 390, 602]) {
    await page.setViewportSize({ width, height: 640 });
    await parent.press('Space');
    await expect(menu).toHaveAttribute('inert', '');
    await expect(panel).toBeInViewport({ ratio: 1 });
    await expect(back).toBeInViewport({ ratio: 1 });
    await nested.press('Space');
    await expect(nested).toHaveAttribute('aria-expanded', 'true');
    await expect(panel.getByText('Закалка и отпуск')).toBeInViewport({ ratio: 1 });
    expect(await panel.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
    await back.click();
    await expect(panel).toBeHidden();
    await expect(parent).toBeFocused();
  }

  await page.setViewportSize({ width: 603, height: 640 });
  await parent.click();
  await expect(back).toHaveCount(0);
  await expect.poll(async () => (await panel.boundingBox())?.x).toBe(240);
  await expect(panel).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 390, height: 640 });
  await expect(back).toBeVisible();
  await expect(panel).toBeInViewport({ ratio: 1 });
  await nested.press('ArrowLeft');
  await expect(parent).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(burger).toBeFocused();
});

test('Длинное название системы в Sidebar оставляет место для логотипа и действия', async ({ page }) => {
  const name = 'Production'.repeat(12);
  await page.goto(story + '&args=systemName:' + name);
  const mobile = page.viewportSize()!.width < 768;
  await page.locator(mobile ? '[data-ui-sidebar-burger]' : '[data-ui-sidebar-collapse-button]').click();
  const title = page.getByTitle(name, { exact: true });
  await expect(title).toBeVisible();
  const logo = page.locator('[data-ui-sidebar-logo]');
  const action = page.locator('[data-ui-sidebar-action-button]');
  await expect(action).toBeInViewport({ ratio: 1 });
  await expect
    .poll(async () => {
      const label = (await title.boundingBox())!;
      const icon = (await logo.boundingBox())!;
      const button = (await action.boundingBox())!;
      return (
        label.width > 0 && label.height <= 48 && label.x >= icon.x + icon.width && label.x + label.width <= button.x
      );
    })
    .toBe(true);
});

for (const touch of [false, true]) {
  test.describe(touch ? 'Сенсорный экран' : 'Клавиатура', () => {
    test.use({ hasTouch: touch });

    test('В Sidebar можно добавить пункт в избранное без наведения', async ({ page }) => {
      await page.goto(story);
      const burger = page.locator('[data-ui-sidebar-burger]');
      const parent = page.locator('[data-ui-sidebar-menu-item]').first();
      const panel = page.locator('[data-ui-sidebar-submenu]');
      const star = panel.getByRole('button', { name: 'Избранное · Плавка стали', exact: true });
      const mobile = page.viewportSize()!.width < 768;

      if (touch) {
        if (mobile) await burger.tap();
        await parent.tap();
        await star.tap();
      } else {
        if (mobile) await burger.press('Enter');
        await parent.press('Enter');
        await expect(panel.locator('[data-ui-sidebar-submenu-item]').first()).toBeFocused();
        await page.keyboard.press('Shift+Tab');
        await expect(star).toBeFocused();
        await page.keyboard.press('Space');
      }

      await expect(star).toHaveAttribute('aria-pressed', 'true');
      const toggle = panel.getByRole('switch', { name: 'Избранное' });
      if (touch) await panel.locator('[data-ui-switch-label]').tap();
      else await toggle.press('Space');
      await expect(toggle).toHaveAttribute('aria-checked', 'true');
      await expect(panel.locator('[data-ui-sidebar-submenu-item]')).toHaveCount(1);
      await expect(panel.getByText('Плавка стали', { exact: true })).toBeVisible();
    });
  });
}
