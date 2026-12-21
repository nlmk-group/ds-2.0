import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

const story = (id: string, args = '', palette = 'default') =>
  `/iframe.html?viewMode=story&id=${id}&args=${args}&globals=colorPalette:${palette}`;

for (const [component, label] of [
  ['link', 'Ссылка'],
  ['header', 'Настройки']
]) {
  test(`В ${component} подчёркивание ссылки исчезает при наведении и возвращается после ухода указателя`, async ({
    page
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(`/iframe.html?id=components-${component}-info--docs&viewMode=docs`);
    if (component === 'header') {
      await page
        .getByText('Шапка страницы с навигацией, датой и действиями.', { exact: true })
        .scrollIntoViewIfNeeded();
    }
    const link = page.locator('.preview-container').getByRole('link', { name: label, exact: true });
    await link.scrollIntoViewIfNeeded();
    await expect(link).toHaveCSS('text-decoration-line', 'underline');
    await link.hover();
    await expect(link).toHaveCSS('text-decoration-line', 'none');
    await page.mouse.move(0, 0);
    await expect(link).toHaveCSS('text-decoration-line', 'underline');
  });
}

test('Drawer оставляет кнопку закрытия в окне на узком экране', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 540 });
  await page.goto(story('components-drawer-stories--drawer-default'));
  await page.getByRole('button', { name: 'Открыть Drawer' }).click();
  const close = page.locator('[data-ui-drawer-close-button]');
  await expect(close).toBeInViewport({ ratio: 1 });
  await close.click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

for (const id of ['default-dropdown', 'portal-dropdown']) {
  test(`Dropdown управляется клавиатурой · ${id}`, async ({ page }) => {
    await page.goto(story('components-dropdown-stories--' + id));
    const trigger = page.locator('[data-ui-dropdown-button]').first();
    await trigger.press('Enter');
    const items = page.getByRole('menuitem');
    await expect(items.first()).toBeVisible();
    await trigger.press('ArrowDown');
    await expect(items.first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(items.nth(3)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    for (const key of ['Escape', 'Tab']) {
      await trigger.press('Enter');
      await expect(items.first()).toBeVisible();
      await trigger.press(key);
      await expect(items).toHaveCount(0);
    }
  });
}

test('Примеры загрузки, таблицы и подсказок не расширяют узкую страницу', async ({ page }) => {
  for (const id of [
    'components-draganddrop-stories--dnd-loading',
    'table-stories--editable-cells-table',
    'components-tooltip-stories--tooltip-placements'
  ]) {
    for (const width of [320, 360]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(story(id, '', 'accent;density:' + (width === 360 ? 'touch' : 'default')));
      await expect(page.locator('#storybook-root > *').first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => true));
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth), {
          message: id + ' ' + width
        })
        .toBe(0);
    }
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`Логотипы Sidebar контрастны на фоне шапки в обеих палитрах · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    for (const variant of ['default', 'with-custom-logo']) {
      await page.goto(story('components-sidebar-stories--sidebar-' + variant));
      if (page.viewportSize()!.width < 768) await page.locator('[data-ui-sidebar-burger]').click();
      const logo = page.locator('[data-ui-sidebar-logo]');
      const paths = logo.locator('svg path');
      await expect(paths.first()).toBeVisible();
      for (const accent of [false, true]) {
        await page.evaluate(enabled => document.documentElement.classList.toggle('accent-palette', enabled), accent);
        const background = await luminance(logo, 'surface');
        for (const path of await paths.all()) {
          expect(contrast(await luminance(path, 'fill'), background), variant).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  test(`Sidebar переключает цвета меню, наведения и выбранного раздела · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    const mobile = page.viewportSize()!.width < 768;
    const variants = mobile ? ['adaptive'] : ['default', 'horizontal'];
    for (const variant of variants) {
      await page.goto(story('components-sidebar-stories--sidebar-' + variant));
      const burger = page.locator('[data-ui-sidebar-burger]');
      if (mobile) await burger.click();
      const menu = page.locator(mobile ? '[data-ui-sidebar-adaptive-menu]' : '[data-ui-sidebar-menu]');
      await expect(menu).toBeVisible();
      const original = await tokenColor(menu, '--brand-jeans-20');
      await expect(menu).toHaveCSS('background-color', original);
      await page.evaluate(() => document.documentElement.classList.add('accent-palette'));
      const background = await tokenColor(menu, '--ds-accent-sidebar-background');
      expect(background).not.toEqual(original);
      await expect(menu).toHaveCSS('background-color', background);

      if (mobile) {
        await page.evaluate(() => document.fonts.ready);
        const link = menu.getByText('Производственные отчеты-ссылка', { exact: true });
        const lines = await link.evaluate(element => {
          const range = document.createRange();
          range.setStart(element.firstChild!, 0);
          range.setEnd(element.firstChild!, 'Производственные'.length);
          return range.getClientRects().length;
        });
        expect(lines).toBe(1);
      }
      const disabled = menu.locator('[data-ui-sidebar-menu-item][aria-disabled="true"]');
      const disabledColor = await tokenColor(menu, '--ds-accent-sidebar-disabled');
      await expect(disabled).not.toHaveCSS('background-color', background);
      expect(
        contrast(
          await luminance(disabled.locator('svg path').first(), 'fill'),
          await luminance(disabled, 'backgroundColor')
        )
      ).toBeGreaterThanOrEqual(4.5);
      await expect(disabled.locator('svg path').first()).toHaveCSS('fill', disabledColor);
      if (variant !== 'default') {
        await expect(disabled.getByText('Отключенный раздел')).toHaveCSS('color', disabledColor);
      }

      const item = menu.locator('[data-ui-sidebar-menu-item][title="Раздел меню"]');
      await item.hover();
      await expect(item).toHaveCSS('background-color', await tokenColor(menu, '--ds-accent-sidebar-hover'));
      await item.click();
      if (mobile) await burger.click();
      await page.mouse.move(0, 0);
      await expect(item).toHaveAttribute('data-sidebar-current', 'true');
      await expect(item).toHaveCSS('background-color', await tokenColor(menu, '--ds-accent-sidebar-selected'));
      await item.hover();
      await expect(item).toHaveCSS('background-color', await tokenColor(menu, '--ds-accent-sidebar-selected-hover'));
      await page.evaluate(() => document.documentElement.classList.remove('accent-palette'));
      await expect(menu).toHaveCSS('background-color', original);
    }
  });

  test(`Контраст текста уведомлений, кнопок и статусов в обычной палитре · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    for (const color of ['warning', 'success', 'error']) {
      await page.goto(story('components-button-stories--button-default', 'color:' + color + ';variant:primary'));
      const button = page.locator('[data-ui-button]').first();
      await expect(button).toBeVisible();
      expect(
        contrast(await luminance(button, 'color'), await luminance(button, 'backgroundColor')),
        color
      ).toBeGreaterThanOrEqual(4.5);
    }
    for (const severity of ['warning', 'success', 'info']) {
      await page.goto(
        story('components-alert-stories--alert-default', 'severity:' + severity + ';showCloseButton:true')
      );
      const alert = page.locator('[data-ui-alert-container]');
      await expect(alert.locator('[data-ui-alert-close-button]')).toHaveAccessibleName('Закрыть');
      expect(
        contrast(await luminance(alert, 'color'), await luminance(alert, 'backgroundColor')),
        severity
      ).toBeGreaterThanOrEqual(4.5);
    }
    for (const color of ['brand', 'grey']) {
      await page.goto(story('components-badge-stories--badge-default', 'color:' + color + ';variant:solid;size:l'));
      const badge = page.locator('[data-ui-badge]');
      expect(
        contrast(
          await luminance(badge.locator('[data-ui-badge-content]'), 'color'),
          await luminance(badge, 'backgroundColor')
        ),
        color
      ).toBeGreaterThanOrEqual(4.5);
    }
    await page.goto(story('components-status-stories--status-colors'));
    const status = page.locator('[data-ui-status-solid-color="warning"]');
    expect(
      contrast(
        await luminance(status.locator('[data-ui-status-content]'), 'color'),
        await luminance(status, 'backgroundColor')
      )
    ).toBeGreaterThanOrEqual(4.5);
    await page.goto(story('components-snackbar-stories--snackbar-colors'));
    const messages = page.locator('[data-ui-snackbar-color]');
    await expect(messages.first()).toBeVisible();
    for (const message of await messages.all()) {
      expect(
        contrast(
          await luminance(message.locator('[data-ui-snackbar-children]'), 'color'),
          await luminance(message, 'backgroundColor')
        )
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
}

test('Тёмная палитра сохраняет читаемость подписей и действий на фоне страницы', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const [id, text] of [
    ['radio-stories--radio-default', 'Площадка отгрузки'],
    ['notificationcard-stories--default-notification-card', 'Показать больше'],
    ['togglebuttongroup-stories--default-btn-group', 'Месяц'],
    ['segmentbuttongroup-stories--segment-button-group-with-default-active', 'Чугун'],
    ['progressbar-stories--progress-bar-with-label', 'Общий прогресс'],
    ['datepicker-stories--date-picker-default-with-error', 'Helper text'],
    ['pseudoinput-stories--pseudo-input-colors', 'Label']
  ]) {
    await page.goto(story('components-' + id));
    const labels = page.getByText(text, { exact: true });
    await expect(labels.first()).toBeVisible();
    for (const label of await labels.all()) {
      const bg = await luminance(label, 'surface');
      expect(contrast(await luminance(label, 'color'), bg), id + ' ' + text).toBeGreaterThanOrEqual(4.5);
    }
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`Контраст инициалов, счётчиков и предупреждений таблицы · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    for (const [id, selector] of [
      ['components-avatar-stories--default-avatars-with-sizes', '[data-ui-avatar-letters]'],
      [
        'components-button-stories--buttons-with-elements',
        ':is([data-ui-button-badge-left], [data-ui-button-badge-right]) [data-ui-badge-content]'
      ],
      ['components-status-stories--status-default', '[data-ui-status-content]'],
      ['components-icon-stories--icon-unit-component', '[data-testid="typography-wrapper"]'],
      ['components-snackbar-stories--snackbar-indication-colors', '[data-ui-snackbar-action]']
    ]) {
      await page.goto(story(id));
      const labels = page.locator(selector);
      await expect(labels.first()).toBeVisible();
      if (id.includes('avatar')) {
        const initials = await labels.first().evaluate(el => getComputedStyle(el).color);
        const icons = page.getByTestId('AVATAR_ICON').locator('path');
        await expect(icons.first()).toBeVisible();
        for (const icon of await icons.all()) await expect(icon).toHaveCSS('fill', initials);
      }
      for (const label of await labels.all()) {
        expect(contrast(await luminance(label, 'color'), await luminance(label, 'surface')), id).toBeGreaterThanOrEqual(
          4.5
        );
      }
    }

    await page.goto(story('table-stories--cell-states'));
    const table = page.getByRole('table', { name: 'Состояния ячеек' });
    for (const state of ['Обычная', 'Выбрана', 'Активна']) {
      const row = table.getByRole('row').filter({ has: page.getByText(state, { exact: true }) });
      const cell = row.getByRole('cell').nth(3);
      const label = cell.getByText('128', { exact: true });
      await expect(label).toBeVisible();
      expect(
        contrast(await luminance(label, 'color'), await luminance(cell, 'backgroundColor')),
        state
      ).toBeGreaterThanOrEqual(4.5);
      if (state === 'Выбрана') {
        const original = await label.evaluate(el => getComputedStyle(el).color);
        await cell.hover();
        await expect(label).toHaveCSS('color', original);
        expect(
          contrast(await luminance(label, 'color'), await luminance(cell, 'backgroundColor'))
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
}

test('ProgressBar резервирует место для подписи под полосой', async ({ page }) => {
  await page.goto(story('components-progressbar-stories--progress-bar-with-label'));
  const bar = page.getByRole('progressbar', { name: 'Общий прогресс' });
  await expect(bar).toHaveAttribute('aria-valuenow', '50');
  const root = page.locator('[data-ui-progress-bar]');
  const label = root.getByText('Общий прогресс', { exact: true });
  await expect(label).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const [track, caption, block] = await Promise.all([bar.boundingBox(), label.boundingBox(), root.boundingBox()]);
  expect(caption!.y).toBeGreaterThanOrEqual(track!.y + track!.height);
  expect(caption!.y + caption!.height).toBeLessThanOrEqual(block!.y + block!.height);
});

test('В узких полях и ячейках доступна полная подпись при наведении', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const [id, selector] of [
    ['components-simpleselect-stories--select-with-custom-options', '[data-ui-input-label]'],
    ['table-stories--group-header-table-with-resize', '[data-ui-status]']
  ]) {
    await page.goto(story(id));
    const labels = page.locator(selector);
    await expect(labels.first()).toBeVisible();
    for (const label of await labels.all()) {
      const text = (await label.innerText()).trim();
      expect(text).not.toBe('');
      await expect(label).toHaveAttribute('title', text);
    }
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`Фон счётчика отличается от фона кнопки при выборе и наведении · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    for (const [url, selector] of [
      [story('components-togglebuttongroup-stories--btn-group-icon-badge'), '[data-ui-toggle-button]'],
      [
        story('components-button-stories--button-default', 'variant:secondary;color:brand;endBadge:2'),
        '[data-ui-button]'
      ]
    ]) {
      await page.goto(url);
      const button = page.locator(selector).first();
      const badge = button.locator('[data-ui-badge]');
      await expect(badge).toBeVisible();
      for (const hover of [false, true]) {
        if (hover) await button.hover();
        await expect
          .poll(
            async () => (await luminance(badge, 'backgroundColor')) !== (await luminance(button, 'backgroundColor'))
          )
          .toBe(true);
        expect(
          contrast(
            await luminance(badge.locator('[data-ui-badge-content]'), 'color'),
            await luminance(badge, 'backgroundColor')
          )
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
}

test.describe('Сенсорный экран Avatar', () => {
  test.use({ hasTouch: true });

  test('Кнопка камеры помещается в круг фотографии', async ({ page }) => {
    await page.goto(story('components-avatar-stories--avatar-editable'));
    const avatar = page.locator('[data-ui-avatar]').first();
    const camera = avatar.locator('[data-ui-avatar-xxxl-overlay]');
    await expect(camera).toBeVisible();
    const photo = (await avatar.boundingBox())!;
    const button = (await camera.boundingBox())!;
    expect(button.width).toBe(44);
    expect(button.height).toBe(44);
    const dx = button.x + button.width / 2 - photo.x - photo.width / 2;
    const dy = button.y + button.height / 2 - photo.y - photo.height / 2;
    expect(Math.hypot(dx, dy) + button.width / 2).toBeLessThanOrEqual(photo.width / 2);
  });
});

test('Образцы цвета целиком помещаются в карточку палитр на узком экране', async ({ page }) => {
  await page.goto('/iframe.html?viewMode=docs&id=introduction-welcome--docs');
  const card = page.getByRole('link', { name: /2 палитры/ });
  const colors = card.locator('i');
  await expect(colors).toHaveCount(7);
  for (const width of [320, 390, 600]) {
    await page.setViewportSize({ width, height: 720 });
    const bounds = (await card.boundingBox())!;
    for (const color of await colors.all()) {
      const box = (await color.boundingBox())!;
      expect(box.height).toBeGreaterThan(0);
      expect(box.y + box.height).toBeLessThanOrEqual(bounds.y + bounds.height);
      expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width);
    }
  }
});
