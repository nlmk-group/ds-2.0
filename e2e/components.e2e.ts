import { expect, Page, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

async function story(page: Page, id: string, args?: string) {
  const params = new URLSearchParams({ id, viewMode: 'story' });
  if (args) params.set('args', args);
  await page.goto('/iframe.html?' + params);
  await expect(page.locator('#storybook-root > *').first()).toBeAttached();
}

test('Switch принимает фокус по Tab и меняет состояние по пробелу', async ({ page }) => {
  await story(page, 'components-switch-stories--default-switch');
  const toggle = page.getByRole('switch').first();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  const initial = await toggle.isChecked();
  await page.keyboard.press('Space');
  await expect(toggle).toBeChecked({ checked: !initial });
});

test('Radio переключается стрелками внутри группы', async ({ page }) => {
  await story(page, 'components-radio-stories--radio-default');
  await page.getByRole('radio', { name: 'Липецк' }).check();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: 'Москва' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Липецк' })).not.toBeChecked();
});

test('Tabs поддерживает стрелки и переходы Home и End', async ({ page }) => {
  await story(page, 'components-tabs-stories--tabs-default');
  const tabs = page.getByRole('tablist').getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tabs.first()).toBeFocused();
});

test('Стрелки Tabs остаются внутри панели и исчезают, когда все вкладки помещаются', async ({ page }) => {
  await story(page, 'components-tabs-stories--tabs-scrollable');
  const list = page.locator('[data-ui-tabs]');
  const panel = list.locator('..');
  await panel.evaluate(element => { element.style.width = '260px'; });
  const right = panel.getByRole('button', { name: 'Прокрутить вкладки вправо' });
  const left = panel.getByRole('button', { name: 'Прокрутить вкладки влево' });
  await expect(right).toBeEnabled();
  const bounds = (await panel.boundingBox())!;
  const arrow = (await right.boundingBox())!;
  expect(arrow.x + arrow.width).toBeLessThanOrEqual(bounds.x + bounds.width);
  expect((await left.boundingBox())!.x).toBeGreaterThanOrEqual(bounds.x);
  await right.click();
  await expect(left).toBeEnabled();
  await panel.evaluate(element => { element.style.width = element.querySelector('[role="tablist"]')!.scrollWidth + 'px'; });
  await expect(right).toHaveCount(0);
  await expect(left).toHaveCount(0);
});

test('Сводка ошибок переводит фокус на соответствующее обязательное поле', async ({ page }) => {
  await story(page, 'components-input-stories--form-validation');
  const submit = page.getByRole('button', { name: 'Отправить заявку' });
  await submit.click();
  await expect(page.getByRole('group', { name: 'Исправьте поля' })).toBeFocused();
  const material = page.getByRole('textbox', { name: 'Материал' });
  const address = page.getByRole('textbox', { name: 'Адрес поставки' });
  await page.getByRole('link', { name: 'Укажите материал' }).click();
  await expect(material).toBeFocused();
  await expect(material).toHaveAccessibleDescription('Укажите материал');
  await expect(material).toHaveJSProperty('required', true);
  await expect(address).toHaveJSProperty('required', true);
  await material.fill('Сталь');
  await address.fill('Липецк');
  await submit.click();
  await expect(page.getByRole('status')).toHaveText('Заявка отправлена');
});

test('Modal удерживает Tab и Shift+Tab и возвращает фокус после закрытия', async ({ page }) => {
  await story(page, 'components-modal-stories--modal-default');
  const trigger = page.getByRole('button', { name: 'Изменить название' });
  const dialog = page.getByRole('dialog');
  const field = dialog.getByRole('textbox');
  const close = dialog.getByRole('button', { name: 'Закрыть окно' });
  await page.keyboard.press('Tab');
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await expect(field).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(field).toBeFocused();
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let index = 0; index < 12; index++) {
      await page.keyboard.press(key);
      await expect.poll(() => dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
    }
  }
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.press('Space');
  await close.click();
  await expect(trigger).toBeFocused();
});

for (const id of ['simpleselect-stories--select-default', 'multiselect-stories--multi-select-default']) {
  test(`Стрелка селекта доступна без дополнительной остановки Tab · ${id}`, async ({ page }, info) => {
    await story(page, 'components-' + id);
    const input = page.getByRole('textbox');
    const arrow = page.locator('[data-ui-select-arrow-button]');
    await expect(arrow).toHaveAccessibleName('Открыть список');
    await expect(arrow).toHaveAttribute('tabindex', '-1');
    await page.keyboard.press('Tab');

    if (info.project.name === 'mobile-width') {
      const dialog = page.locator('[data-ui-overlay-sheet-dialog]');
      await expect(dialog).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(input).toBeFocused();
      await expect(arrow).toHaveAttribute('aria-expanded', 'false');
      await input.press('ArrowDown');
      await expect(dialog).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await page.keyboard.press('Tab');
      await expect(arrow).not.toBeFocused();
      await arrow.click();
      await expect(dialog).toBeVisible();
      await dialog.getByRole('button', { name: 'Закрыть' }).click();
      await expect(dialog).toHaveCount(0);
      return;
    }

    await expect(input).toBeFocused();
    await expect(arrow).toHaveAccessibleName('Закрыть список');
    await input.press('Escape');
    await expect(arrow).toHaveAttribute('aria-expanded', 'false');
    await input.press('ArrowDown');
    await expect(arrow).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(arrow).toHaveAttribute('aria-expanded', 'false');
    await expect(arrow).not.toBeFocused();
    await arrow.click();
    await expect(arrow).toHaveAttribute('aria-expanded', 'true');
    await arrow.click();
    await expect(arrow).toHaveAttribute('aria-expanded', 'false');
  });
}

test('Escape закрывает одно окно и возвращает фокус на кнопку открытия', async ({ page }) => {
  await page.goto('/iframe.html?id=introduction-z-index--docs&viewMode=docs');
  const trigger = page.getByRole('button', { name: 'Каталог продукции', exact: true });
  await page
    .getByText(/^Модалка поверх модалки\./)
    .first()
    .scrollIntoViewIfNeeded();
  await trigger.click();
  const dialogs = page.getByRole('dialog', { includeHidden: true });
  const material = page.getByRole('button', { name: /Сталь 09Г2С/ });
  await material.click();
  await expect(dialogs).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(dialogs).toHaveCount(1);
  await expect(material).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialogs).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('Drawer закрывается по Escape и возвращает фокус', async ({ page }) => {
  await story(page, 'components-drawer-stories--drawer-default');
  const trigger = page.getByRole('button', { name: 'Открыть Drawer', exact: true });
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('Выбор и перенос файлов соблюдают ограничения, загрузку можно отменить', async ({ page }) => {
  await story(page, 'components-draganddrop-stories--dnd-default', 'multiple:false');
  const input = page.locator('input[type=file]');
  const drop = async (names: string[]) =>
    input.evaluate((el, files) => {
      const dataTransfer = new DataTransfer();
      for (const name of files) dataTransfer.items.add(new File(['x'], name, { type: 'image/png' }));
      el.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
    }, names);
  await drop(['a.png', 'b.png']);
  await expect(page.getByRole('alert')).toHaveText('Выберите один файл.');
  await input.setInputFiles({ name: 'list.txt', mimeType: 'text/plain', buffer: Buffer.from('x') });
  await expect(page.getByRole('alert')).toContainText('list.txt');
  await drop(['photo.png']);
  await expect(input).toBeDisabled();
  await page.getByRole('button', { name: 'Отменить загрузку' }).click();
  await expect(input).toBeEnabled();
});

test('Реестр сохраняет фильтр после повтора и назначает выбранные поставки', async ({ page }) => {
  await story(page, 'table-stories--supply-registry', 'initialState:error');
  const search = page.getByRole('textbox', { name: 'Поиск по материалу' });
  await search.fill('сталь');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expect(page.getByRole('table')).toBeVisible();
  await expect(search).toHaveValue('сталь');
  const choices = page.getByRole('checkbox');
  await expect(choices).toHaveCount(2);
  await choices.first().check();
  await choices.last().check();
  await page.getByRole('button', { name: 'Назначить отдел снабжения (2)' }).click();
  await expect(page.getByRole('cell', { name: 'Отдел снабжения', exact: true })).toHaveCount(2);
  await expect(choices.first()).not.toBeChecked();
  await search.fill('нет такого материала');
  await page.getByRole('button', { name: 'Сбросить поиск' }).click();
  await expect(choices).toHaveCount(3);
});

test('Пустой реестр позволяет создать первую поставку', async ({ page }) => {
  await story(page, 'table-stories--supply-registry', 'initialState:empty');
  await page.getByRole('button', { name: 'Создать первую поставку' }).click();
  await expect(page.getByRole('cell', { name: 'Сталь листовая', exact: true })).toBeVisible();
});

test('Modal поверх Drawer получает первый Escape', async ({ page }) => {
  await page.goto('/iframe.html?id=introduction-z-index--docs&viewMode=docs');
  await page
    .getByText(/^Modal поверх Drawer\./)
    .first()
    .scrollIntoViewIfNeeded();
  const journal = page.getByRole('button', { name: 'Журнал задач', exact: true });
  await journal.click();
  const task = page.getByRole('button', { name: /Проверка прокатного стана/ });
  await task.click();
  await expect(page.locator('[data-ui-modal]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-ui-modal]')).toHaveCount(0);
  await expect(task).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-ui-drawer]')).toHaveCount(0);
  await expect(journal).toBeFocused();
});

test('Фильтр столбца выбирает несколько значений через чекбоксы', async ({ page }) => {
  await story(page, 'table-stories--filterable-multiselect-table');
  const name = page.getByRole('textbox', { name: 'Фильтр: Название' });
  await name.click();
  const options = page.locator('[data-ui-list-item]').filter({ has: page.getByRole('checkbox') });
  const first = options.first();
  const second = options.nth(1);
  const values = [(await first.innerText()).trim(), (await second.innerText()).trim()];
  await first.click();
  await second.click();
  await expect(first.getByRole('checkbox')).toBeChecked();
  await expect(second.getByRole('checkbox')).toBeChecked();
  await expect
    .poll(async () => {
      const names = await page.locator('#storybook-root tbody tr td:nth-child(2)').allInnerTexts();
      return [...new Set(names)].sort();
    })
    .toEqual(values.sort());
});

test('Заголовки таблицы с пагинацией выровнены с данными', async ({ page }) => {
  await story(page, 'table-stories--common-table-with-pagination-and-sorting-usage');
  const cells = page.locator('#storybook-root tbody tr').first().getByRole('cell');
  await expect(cells).toHaveCount(4);
  for (const [index, edge] of ['left', 'left', 'right', 'left'].entries()) {
    const positions = await Promise.all(
      [page.getByRole('columnheader').nth(index), cells.nth(index)].map(locator =>
        locator.evaluate((cell, side) => {
          const range = document.createRange();
          const status = cell.querySelector('[data-ui-status]');
          if (status) range.selectNode(status);
          else range.selectNodeContents(cell.querySelector('span')!);
          const rect = range.getBoundingClientRect();
          return side === 'left' ? rect.left : rect.right;
        }, edge)
      )
    );
    expect(Math.abs(positions[0] - positions[1])).toBeLessThanOrEqual(4);
  }
});

test('Версия пакета закреплена внизу боковой панели', async ({ page }, info) => {
  await page.goto('/?path=/story/components-radio-stories--radio-default');
  const sidebar = page.locator('#storybook-sidebar-region');
  const openMenu = page.getByRole('button', { name: 'Open navigation menu', exact: true });
  if (info.project.name === 'mobile-width') {
    await expect(sidebar).not.toBeVisible();
    await openMenu.click();
  }
  await expect(sidebar).toBeVisible();
  const label = sidebar.locator(':scope > .ds-package-label');
  const { name, version } = JSON.parse(readFileSync('package.json', 'utf8'));
  await expect(label).toBeVisible();
  await expect(label).toHaveText(`${name} — v${version}`);
  const panel = (await sidebar.boundingBox())!;
  const badge = (await label.boundingBox())!;
  expect(Math.abs(panel.y + panel.height - badge.y - badge.height)).toBeLessThan(16);
  expect(badge.height).toBeLessThan(30);
  if (info.project.name === 'mobile-width') {
    await page.getByRole('button', { name: 'Close menu', exact: true }).click();
    await expect(sidebar).not.toBeVisible();
    await openMenu.click();
    await expect(sidebar).toBeVisible();
    await expect(label).toHaveCount(1);
    await expect(label).toHaveText(`${name} — v${version}`);
  }
});

test('Обводка маркера заполнения совпадает с поверхностью таблицы', async ({ page }) => {
  await story(page, 'table-stories--fill-cell-table');
  const cell = page.locator('[data-fill-row="0"][data-fill-col="0"]');
  await cell.click();
  const handle = cell.locator('span').last();
  await expect(handle).toHaveCSS('cursor', 'crosshair');
  expect(
    await handle.evaluate(el => {
      const probe = document.createElement('span');
      probe.style.color = 'var(--steel-10)';
      el.appendChild(probe);
      const matches = getComputedStyle(el).borderTopColor === getComputedStyle(probe).color;
      probe.remove();
      return matches;
    })
  ).toBe(true);
});

test('Справка DragAndDrop показывает значения по умолчанию и помещается в окно', async ({ page }) => {
  await page.goto('/iframe.html?id=components-draganddrop-info--docs&viewMode=docs');
  await page.getByRole('button', { name: 'Свойства компонента' }).click();
  const dialog = page.getByRole('dialog');
  for (const [name, value] of Object.entries({
    title: 'Перетащите файл',
    fileType: 'image',
    statusColor: 'default',
    size: 'l'
  })) {
    const row = dialog.getByRole('row').filter({ has: page.getByRole('rowheader', { name, exact: true }) });
    await expect(row.getByRole('cell').last().locator('code')).toHaveText(value);
  }
  await expect(dialog.getByText(/Упс, ошибка!/)).toBeAttached();
  const bounds = await dialog.getByRole('table').first().boundingBox();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
});

test('Каталог Icon позволяет найти точный размер и скопировать JSX', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const formula: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/glyph-Formula44-')) formula.push(request.url());
  });
  await page.goto('/iframe.html?id=components-icon-info--docs&viewMode=docs');
  const catalog = page.getByRole('region', { name: 'Каталог иконок' });
  const search = catalog.getByRole('textbox', { name: 'Поиск иконок' });
  await search.fill('IconSearchOutlined24');
  const detail = catalog.getByRole('complementary', { name: 'Выбранная иконка' });
  await expect(detail.locator('code').filter({ hasText: /^IconSearchOutlined24$/ })).toBeVisible();
  await expect(detail.locator('pre .token.keyword').first()).toBeVisible();
  await expect(detail.locator('[data-ui-toggle-button-group]')).toBeVisible();
  const copy = detail.getByRole('button', { name: /Копировать код|Код скопирован/ });
  const copyFrame = () => copy.evaluate(button => {
    const { width, height } = button.getBoundingClientRect();
    const { borderTopWidth, borderColor, borderStyle } = getComputedStyle(button, '::after');
    return { width, height, borderTopWidth, borderColor, borderStyle };
  });
  const original = await copyFrame();
  expect(original).toMatchObject({ borderTopWidth: '2px', borderStyle: 'solid' });
  await copy.click();
  await expect(copy).toHaveAccessibleName('Код скопирован');
  expect(await copyFrame()).toEqual(original);
  await page.mouse.move(0, 0);
  expect(await copyFrame()).toEqual(original);
  await expect(copy).toHaveAccessibleName('Копировать код');
  expect(await copyFrame()).toEqual(original);
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('<IconSearchOutlined24');
  await search.fill('IconSearchOutlined');
  await catalog.getByRole('button', { name: 'Search Outlined', exact: true }).click();
  await detail.getByRole('button', { name: '32 px' }).click();
  await expect(detail.getByRole('button', { name: '32 px' })).toHaveAttribute('aria-pressed', 'true');
  await expect(detail.locator('pre')).toContainText('IconSearchOutlined32');
  const colorButton = detail.getByRole('button', { name: 'Выбрать цвет иконки' });
  await colorButton.scrollIntoViewIfNeeded();
  const colorInput = detail.locator('input[type=color]');
  const anchor = await colorButton.boundingBox();
  const picker = await colorInput.boundingBox();
  expect(Math.abs(anchor!.x - picker!.x) + Math.abs(anchor!.y - picker!.y)).toBeLessThan(2);
  await colorInput.fill('#a23b42');
  await expect(detail.locator('pre')).toContainText('#a23b42');
  await search.fill('no-such-icon');
  await expect(catalog.getByText('Подходящих иконок нет.')).toBeVisible();
  await catalog.getByRole('button', { name: 'Сбросить фильтры' }).click();
  await catalog.getByLabel('Размер', { exact: true }).click();
  expect(formula).toHaveLength(0);
  await page.getByText('44 px', { exact: true }).first().click();
  await expect(detail.locator('svg[viewBox="0 0 44 44"]')).toBeVisible();
  expect(formula).toHaveLength(1);
  await expect(detail.locator('code').filter({ hasText: /^IconFormula44$/ })).toBeVisible();
  await page.getByRole('button', { name: 'Свойства компонента' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('TIconName', { exact: true })).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Открыть каталог' })).toHaveAttribute('href', /all-icons/);
  await expect(dialog.locator('code')).not.toHaveCount(0);
  expect(await dialog.locator('code').count()).toBeLessThan(100);
});

test('Welcome центрирует содержимое и сохраняет поля на узком экране', async ({ page }) => {
  await page.goto('/iframe.html?id=introduction-welcome--docs&viewMode=docs');
  const title = page.getByText('Дизайн-система НЛМК', { exact: true });
  const license = page.getByText(/Лицензия:/);
  await expect(title).toBeVisible();
  await expect(license).toBeAttached();
  await page.evaluate(() => document.fonts.ready);
  const bounds = await title.evaluate(node => {
    const block = node.closest('.sb-unstyled')!.firstElementChild!.getBoundingClientRect();
    return { top: block.top, bottom: innerHeight - block.bottom, left: block.left, right: innerWidth - block.right };
  });
  for (const name of ['NPM', 'GitHub', 'Сайт дизайн-системы', 'Figma']) {
    const link = page.getByRole('link', { name, exact: true });
    const foreground = await link.locator('svg').evaluate(svg => getComputedStyle(svg.parentElement!).color);
    await expect(link.locator('svg path').first()).toHaveCSS('fill', foreground);
    await link.hover();
    await expect(link.locator('svg path').first()).toHaveCSS('fill', foreground);
  }
  if (page.viewportSize()!.width > 800) {
    const history = await page.getByRole('link', { name: 'История изменений' }).boundingBox();
    const guide = await page.getByRole('link', { name: 'Руководство' }).boundingBox();
    expect(history!.y).toBeCloseTo(guide!.y, 0);
  }
  expect(Math.abs(bounds.left - bounds.right)).toBeLessThan(4);
  if (bounds.bottom > 0) expect(Math.abs(bounds.top - bounds.bottom)).toBeLessThan(4);
  expect(bounds.top).toBeGreaterThanOrEqual(16);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()!.width
  );
});

test('Theme переключает оформление, сохраняет выбор и возвращает системную тему', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/iframe.html?id=introduction-theme--docs&viewMode=docs');
  const example = page.frameLocator('iframe[src*="introduction-theme--settings"]');
  const toggle = example.getByRole('switch', { name: 'Тёмная тема' });
  const reset = example.getByRole('button', { name: 'Вернуть системную тему' });
  const panel = example.getByText('Тема рабочего места').locator('..');
  await expect(reset).toBeDisabled();
  const lightBackground = await panel.evaluate(element => getComputedStyle(element).backgroundColor);
  await toggle.press('Space');
  await expect(toggle).toBeChecked();
  await expect(panel).not.toHaveCSS('background-color', lightBackground);
  await page.reload();
  await expect(toggle).toBeChecked();
  await reset.click();
  await expect(reset).toBeDisabled();
  await expect(panel).toHaveCSS('background-color', lightBackground);
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(toggle).toBeChecked();
});

test('Предпросмотр Header использует ширину примера при изменении размера окна', async ({ page }) => {
  await page.goto('/iframe.html?id=components-header-info--docs&viewMode=docs');
  const firstPreview = page.locator('.preview-container').first();
  await page.getByText('Базовый заголовок страницы.', { exact: true }).scrollIntoViewIfNeeded();
  await page.setViewportSize({ width: 1200, height: 800 });
  await expect(firstPreview).toBeVisible();
  const bounds = () => firstPreview.evaluate(element => {
    const preview = element.getBoundingClientRect();
    const code = element.previousElementSibling!.getBoundingClientRect();
    return { beside: Math.abs(preview.left - code.right) < 2, above: Math.abs(preview.bottom - code.top) < 2,
      fits: element.scrollWidth <= element.clientWidth };
  });
  await expect.poll(bounds).toMatchObject({ beside: true, fits: true });
  await page.setViewportSize({ width: 390, height: 800 });
  await expect.poll(bounds).toMatchObject({ above: true, fits: true });
});

test('Длинная опция MultiSelect помещается в строку при наведении на соседнюю', async ({ page }) => {
  await page.goto('/iframe.html?id=components-multiselect-info--docs&viewMode=docs');
  const field = page.getByRole('textbox', { name: 'Мультивыбор', exact: true }).first();
  await field.click();
  const options = page.locator('[data-ui-option-item]:visible');
  const steel = options.filter({ hasText: 'Высокопрочная низколегированная сталь' });
  const aluminum = options.filter({ hasText: 'Алюминий' });
  await aluminum.hover();
  const label = steel.getByText('Высокопрочная низколегированная сталь', { exact: true });
  const [line, content, next] = await Promise.all([steel.boundingBox(), label.boundingBox(), aluminum.boundingBox()]);
  expect(content!.y).toBeGreaterThanOrEqual(line!.y);
  expect(content!.y + content!.height).toBeLessThanOrEqual(next!.y);
  await expect(steel).toHaveAttribute('title', 'Высокопрочная низколегированная сталь');
  await expect(aluminum).toHaveAttribute('title', 'Алюминий');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(steel.getByRole('checkbox')).toBeChecked();
  await expect(aluminum.getByRole('checkbox')).not.toBeChecked();
});

test('Grid меняет число колонок на брейкпоинте и по выбору пользователя', async ({ page }) => {
  await page.goto('/iframe.html?id=components-grid-info--docs&viewMode=docs');
  const preview = page.locator('.preview-container');
  const plan = preview.getByText('План смены', { exact: true });
  const output = preview.getByText('Выпущено', { exact: true });
  await page.setViewportSize({ width: 1000, height: 800 });
  await expect(plan).toBeVisible();
  expect((await plan.boundingBox())!.y).toBe((await output.boundingBox())!.y);
  await page.setViewportSize({ width: 390, height: 800 });
  expect((await output.boundingBox())!.y).toBeGreaterThan((await plan.boundingBox())!.y);
  await page.getByText(/^Перенос ячеек\./).scrollIntoViewIfNeeded();
  const group = page.getByRole('group', { name: 'Колонок в строке' });
  await group.getByRole('button', { name: '1', exact: true }).click();
  const cut = preview.getByText('Резка', { exact: true });
  const roll = preview.getByText('Прокатка', { exact: true });
  expect((await roll.boundingBox())!.y).toBeGreaterThan((await cut.boundingBox())!.y);
  await group.getByRole('button', { name: '3', exact: true }).click();
  expect((await roll.boundingBox())!.y).toBe((await cut.boundingBox())!.y);
});

test('PDF занимает ширину примера при выборе и удалении файла', async ({ page }) => {
  await page.goto('/iframe.html?id=components-pdfpreview-info--docs&viewMode=docs');
  await page.getByText('Интерактивный пример загрузки и предпросмотра PDF-файла.', { exact: true }).scrollIntoViewIfNeeded();
  const preview = page.locator('.preview-container').filter({ has: page.locator('input[type=file]') });
  const embed = preview.locator('embed[type="application/pdf"]');
  await expect(embed).toBeAttached();
  expect((await embed.boundingBox())!.width).toBeGreaterThan((await preview.boundingBox())!.width - 44);
  await preview.getByTestId('REMOVED_CONTROL').getByRole('button').click();
  await expect(embed).toHaveCount(0);
  await preview.locator('input[type=file]').setInputFiles('public/docs/pdf-test.pdf');
  await expect(embed).toBeAttached();
});

test('Splitter сохраняет место для ручки при изменении размеров панелей', async ({ page }) => {
  await page.goto('/iframe.html?id=components-splitter-info--docs&viewMode=docs');
  for (const vertical of [false, true]) {
    await page.getByText(vertical ? /^Вертикальная ориентация разделителя/ : /^Базовое использование Splitter/).scrollIntoViewIfNeeded();
    const handle = page.locator('[data-ui-splitter-handle]').nth(Number(vertical));
    await handle.scrollIntoViewIfNeeded();
    const top = handle.locator('../..').locator('[data-ui-splitter-top-pane]');
    const bottom = handle.locator('../..').locator('[data-ui-splitter-bottom-pane]');
    const rect = (await handle.boundingBox())!;
    const axis = vertical ? 'width' : 'height';
    const start = vertical ? 'x' : 'y';
    const before = (await top.boundingBox())!;
    expect(rect[start]).toBeGreaterThanOrEqual(before[start] + before[axis] - 1);
    expect(rect[start] + rect[axis]).toBeLessThanOrEqual((await bottom.boundingBox())![start] + 1);
    await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await page.mouse.down();
    await page.mouse.move(rect.x + rect.width / 2 + (vertical ? 24 : 0), rect.y + rect.height / 2 + (vertical ? 0 : 24));
    await page.mouse.up();
    await expect.poll(async () => (await top.boundingBox())![axis]).toBeGreaterThan(before[axis] + 10);
  }
});

test('Button показывает и копирует самостоятельный JSX', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/iframe.html?id=components-button-stories--docs&viewMode=docs');
  await page.getByRole('switch', { name: 'Show code' }).first().click();
  const snippet = page.locator('pre').filter({ hasText: "from '@nlmk/ds-2.0'" }).first();
  await expect(snippet).toContainText('Сохранить');
  await expect(snippet).not.toContainText('args');
  await expect(snippet).not.toContainText('styles.wrapper');
  await page.getByRole('combobox', { name: 'startIcon', exact: true }).selectOption({ label: 'IconArticleOutlined24' });
  await expect(snippet).toContainText('IconArticleOutlined24');
  await page.getByRole('button', { name: 'Copy code' }).first().click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('<Button');
});

test('Команды подключения показывают галочку рядом со скопированной командой', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/iframe.html?id=introduction-welcome--docs&viewMode=docs');
  await expect(page.locator('[data-ui-card]')).toHaveCount(3);
  await expect(page.locator('a button')).toHaveCount(0);
  const example = page.locator('code').filter({ hasText: 'export default function App' });
  const keyword = example.locator('[data-token="keyword"]').first();
  const moduleName = example.locator('[data-token="string"]').first();
  await expect(keyword).toHaveText('import');
  await expect(moduleName).not.toHaveCSS('color', await keyword.evaluate(node => getComputedStyle(node).color));
  await page.getByRole('button', { name: 'Копировать пример', exact: true }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(await example.textContent());
  await page.getByRole('button', { name: 'Копировать импорты', exact: true }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(
    "import '@nlmk/ds-2.0/css/main.css';\nimport '@nlmk/ds-2.0/css/pt-root-ui.css';"
  );
  const componentExample = page.locator('code').filter({ hasText: "@nlmk/ds-2.0/Illustrations" });
  const comment = componentExample.locator('[data-token="comment"]').first();
  await expect(comment).toContainText('Из корня пакета');
  await page.getByRole('button', { name: 'Копировать импорт компонентов', exact: true }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(
    await componentExample.textContent()
  );
  for (const theme of ['dark-theme', 'light-theme']) {
    await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
    for (const command of ['npm install @nlmk/ds-2.0', 'yarn add @nlmk/ds-2.0', 'pnpm add @nlmk/ds-2.0']) {
      const button = page.getByRole('button', { name: 'Копировать команду: ' + command, exact: true });
      const copied = page.getByRole('button', { name: 'Скопировано: ' + command, exact: true });
      const copyPath = await button.locator('svg path').first().getAttribute('d');
      const size = await button.locator('svg').boundingBox();
      await button.hover();
      await expect(page.getByText('Копировать команду', { exact: true })).toBeVisible();
      await button.click();
      await expect(copied.locator('svg')).toBeVisible();
      await expect(copied.locator('svg path').first()).not.toHaveAttribute('d', copyPath!);
      expect(await copied.locator('svg').boundingBox()).toMatchObject({ width: size!.width, height: size!.height });
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(command);
      await expect(button).toBeVisible();
    }
  }
});

test('Центр уведомлений фильтрует сообщения и обновляет счётчики разделов', async ({ page }) => {
  await page.goto('/iframe.html?id=components-notificationcard-info--docs&viewMode=docs');
  await page.getByText(/^Центр уведомлений\. Откройте панель/).scrollIntoViewIfNeeded();
  const open = page.getByRole('button', { name: 'Открыть уведомления' });
  await open.click();
  const dialog = page.getByRole('dialog', { name: 'Уведомления' });
  const cards = dialog.locator('[data-ui-notification-card]');
  await expect(cards).toHaveCount(2);
  await dialog.getByText('Только непрочитанные', { exact: true }).click();
  await expect(cards).toHaveCount(1);
  await dialog.getByRole('button', { name: 'Показать больше' }).click();
  await expect(dialog.getByRole('button', { name: 'Свернуть' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Прочитать все в разделе' }).click();
  await expect(dialog.getByRole('status')).toHaveText('Все сообщения в этом разделе прочитаны.');
  await expect(dialog.getByRole('tab', { name: /^Задачи/ })).toHaveText('Задачи');
  await dialog.getByRole('tab', { name: /^Новости/ }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText('Открыта запись на обучение');
  await expect(dialog.getByRole('button', { name: 'Закрыть уведомления' })).toBeInViewport();
  expect(await dialog.evaluate(e => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await open.click();
  await dialog.getByRole('tab', { name: /^Задачи/ }).click();
  await dialog.getByText('Только непрочитанные', { exact: true }).click();
  await expect(cards).toHaveCount(2);
  await dialog.getByRole('button', { name: 'Закрыть уведомления' }).click();
  await expect(dialog).toBeHidden();
});

test('Компактный индикатор занимает 16 px и сохраняет размеры кнопки', async ({ page }) => {
  await page.goto('/iframe.html?id=components-spinner-info--docs&viewMode=docs');
  const ring = '[data-ui-spinner-loader]';
  await expect(page.locator('.preview-container').first().locator(ring)).toHaveCSS('width', '16px');
  await page.getByText(/^Компактная кнопка с индикатором/).scrollIntoViewIfNeeded();
  const save = page.getByRole('button', { name: 'Сохранить', exact: true });
  const before = await save.boundingBox();
  await save.click();
  await expect(save).toBeDisabled();
  await expect(save).toHaveAttribute('aria-busy', 'true');
  await expect(save.locator(ring)).toHaveCSS('height', '16px');
  await expect(save.locator('[data-ui-spinner-overlay] circle')).toHaveCSS('stroke', 'rgba(0, 0, 0, 0)');
  expect(await save.boundingBox()).toMatchObject({ width: before!.width, height: before!.height });
  await expect(save).toBeEnabled();
  await expect(save.locator(ring)).toHaveCount(0);
});

test('Вертикальные примеры Splitter помещаются в окно и сохраняют прокрутку внутри таблицы', async ({ page }) => {
  for (const story of ['splitter-vertical', 'vertical-splitter-with-sizes']) {
    await page.goto('/iframe.html?id=components-splitter-stories--' + story + '&viewMode=story');
    const top = page.locator('[data-ui-splitter-top-pane]');
    const right = page.locator('[data-ui-splitter-bottom-pane]');
    await expect(right).toContainText(story === 'splitter-vertical' ? 'Исполнитель' : 'Номер сертификата');
    const handle = page.locator('[data-ui-splitter-handle]');
    await handle.scrollIntoViewIfNeeded();
    for (const distance of [0, 25]) {
      const bounds = (await handle.boundingBox())!;
      if (distance) {
        await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
        await page.mouse.down();
        await page.mouse.move(bounds.x + bounds.width / 2 + distance, bounds.y + bounds.height / 2);
        await page.mouse.up();
      }
      for (const pane of [top, right]) {
        expect(await pane.evaluate(e => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
      }
      if (story === 'splitter-vertical') {
        expect(await right.evaluate(e => e.scrollHeight - e.clientHeight)).toBeLessThanOrEqual(1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
});

test('Ползунок Splitter раскрывает две версии неподвижного логотипа', async ({ page }) => {
  await story(page, 'components-splitter-stories--splitter-images');
  const comparison = page.getByRole('group', { name: /Сравнение логотипа/ });
  const logos = comparison.locator('svg');
  const divider = comparison.locator('[data-ui-splitter-divider]');
  const handle = comparison.locator('[data-ui-splitter-handle]');
  await handle.click({ trial: true });
  const bounds = (await comparison.boundingBox())!;
  const logo = (await logos.first().boundingBox())!;
  expect(logo.width).toBeGreaterThan(100);
  for (const fraction of [0.48, 0.25, 0.75]) {
    const bar = (await divider.boundingBox())!;
    const x = bar.x + bar.width / 4;
    await page.mouse.move(x, bar.y + bar.height / 2);
    await page.mouse.down();
    await page.mouse.move(x, bounds.y + bounds.height * fraction);
    await page.mouse.up();
    await expect.poll(async () => Math.abs((await divider.boundingBox())!.y - bounds.y - bounds.height * fraction)).toBeLessThan(2);
    for (const layer of await logos.all()) {
      const box = (await layer.boundingBox())!;
      expect(Math.abs(box.y - logo.y)).toBeLessThan(1);
      expect(box.width).toBe(logo.width);
    }
    expect(await handle.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
    })).toBe(true);
  }
});

test('Accordion меняет направление во время раскрытия и учитывает уменьшение движения', async ({ page }) => {
  await page.goto('/iframe.html?id=components-accordion-info--docs&viewMode=docs');
  const header = page.getByRole('button', { name: 'Требования', exact: true });
  await header.scrollIntoViewIfNeeded();
  const heights = await header.evaluate(async button => {
    const panel = document.getElementById(button.getAttribute('aria-controls')!)!;
    button.click();
    await new Promise(requestAnimationFrame);
    const transition = panel.getAnimations()[0];
    await transition.ready;
    transition.pause();
    transition.currentTime = Number(transition.effect!.getTiming().duration) / 2;
    const halfway = panel.getBoundingClientRect().height;
    const content = panel.querySelector('[data-ui-accordion-content]')!;
    const full = content.getBoundingClientRect().height;
    const background = getComputedStyle(panel).backgroundColor;
    const contentBackground = getComputedStyle(content).backgroundColor;
    button.click();
    return { halfway, full, background, contentBackground };
  });
  expect(heights.halfway).toBeGreaterThan(0);
  expect(heights.halfway).toBeLessThan(heights.full);
  expect(heights.background).toBe(heights.contentBackground);
  expect(heights.background).not.toBe('rgba(0, 0, 0, 0)');
  const panel = header.locator('..').locator('[data-ui-accordion-content-container]');
  await expect.poll(async () => (await panel.boundingBox())?.height ?? 0).toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await header.press('Enter');
  await expect(panel).toHaveCSS('transition-duration', '0s');
  await expect(panel).toHaveAttribute('aria-hidden', 'false');
  await expect(panel).toBeVisible();
});

test('Код из справочника назначается партии перетаскиванием, кликом и с клавиатуры', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--cross-table-cell-transfer&viewMode=story');
  const source = page.getByRole('table', { name: 'Справочник кодов дефектов' });
  const journal = page.getByRole('table', { name: 'Журнал ОТК' });
  const first = journal.getByRole('row').nth(1);
  const second = journal.getByRole('row').nth(2);
  const codeCell = first.getByRole('cell').last();
  const code = source.getByRole('button', { name: 'DEF-014' });
  const product = first.getByText('Лист г/к 4мм');
  await expect(code).toHaveAttribute('draggable', 'true');
  await expect(source.locator('tr[draggable=true]')).toHaveCount(0);
  await source.getByText('Неполное соединение').click();
  await expect(code).toHaveAttribute('aria-pressed', 'false');
  await code.scrollIntoViewIfNeeded();
  await code.hover();
  const start = (await code.boundingBox())!;
  const x = start.x + start.width / 2;
  const y = start.y + start.height / 2;
  await page.mouse.down();
  await page.mouse.move(x + 10, y, { steps: 4 });
  await product.hover();
  // Chromium emits dragover after dragenter. Keep the pointer inside this row for both events.
  await product.hover({ position: { x: 2, y: 2 } });
  await expect(codeCell).toHaveClass(/selected/);
  await page.mouse.up();
  await expect(codeCell).toHaveText('DEF-014');
  await source.getByRole('button', { name: 'DEF-027' }).click();
  await expect(codeCell).toContainText('DEF-014');
  await second.getByText('ПБ-240203').click();
  await expect(second.getByRole('cell').last()).toHaveText('DEF-027');
  await expect(codeCell).toHaveText('DEF-014');
  await source.getByRole('button', { name: 'DEF-088' }).press('Space');
  await first.getByRole('button', { name: 'Назначить DEF-088 партии ПБ-240201' }).press('Enter');
  await expect(codeCell).toHaveText('DEF-088');
  await expect(page.getByRole('status').filter({ hasText: 'Партии ПБ-240201 назначен код DEF-088' })).toBeVisible();
});

test('Окна Modal целиком видны поверх прокрученной страницы Docs', async ({ page }, info) => {
  await page.goto('/iframe.html?id=components-modal-stories--docs&viewMode=docs');
  for (const [id, triggerName] of [
    ['modal-default', 'Изменить название'],
    ['modal-scroll', 'Открыть инструкцию'],
    ['draggable-modal', 'Открыть данные смены'],
    ['resizable-modal', 'Открыть заключение']
  ]) {
    const story = page.locator(`#story--components-modal-stories--${id}-inner`);
    await story.scrollIntoViewIfNeeded();
    const trigger = story.getByRole('button', { name: triggerName });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeInViewport({ ratio: 1 });
    await expect(dialog.getByRole('heading')).toBeInViewport({ ratio: 1 });
    for (const button of await dialog.getByRole('button').all()) await expect(button).toBeInViewport({ ratio: 1 });
    const rect = (await dialog.boundingBox())!;
    expect(rect.width).toBeGreaterThan(300);
    expect(await dialog.evaluate(el => el.closest('.docs-story') === null)).toBe(true);
    if (id === 'modal-scroll') await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
    if (id === 'modal-default') {
      await dialog.getByRole('textbox').fill('Проверить прокат');
      await page.screenshot({ path: info.outputPath('edit.png') });
      await dialog.getByRole('button', { name: 'Сохранить' }).click();
      await expect(story).toContainText('Проверить прокат');
    } else {
      await page.keyboard.press('Escape');
    }
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
});

test('Меню Filter выходит за границы примера и следует за полем при прокрутке', async ({ page }) => {
  await page.goto('/iframe.html?id=components-filter-stories--docs&viewMode=docs');
  const story = page.locator('#story--components-filter-stories--filter-multiselect-inner');
  const input = story.getByRole('textbox');
  await input.evaluate(element => element.scrollIntoView({ block: 'center' }));
  await input.click();
  const menu = page.locator('#root [data-popper-placement]');
  await expect(menu).toBeVisible();

  const option = menu.getByText('Дополнение', { exact: true });
  const frame = page.locator('.sbdocs-preview').filter({ has: story });
  const frameBox = (await frame.boundingBox())!;
  const optionBox = (await option.boundingBox())!;
  const optionY = optionBox.y + optionBox.height / 2;
  expect(optionY < frameBox.y || optionY > frameBox.y + frameBox.height).toBe(true);
  await option.click();
  await menu.getByText('В работе', { exact: true }).click();
  await expect(story.getByText('Выбрано: 2')).toBeVisible();

  const fieldBefore = (await input.boundingBox())!;
  const menuBefore = (await menu.boundingBox())!;
  await page.evaluate(() => window.scrollBy(0, 40));
  expect((await input.boundingBox())!.y).toBeLessThan(fieldBefore.y - 30);
  await expect.poll(async () => {
    const fieldNow = (await input.boundingBox())!;
    const menuNow = (await menu.boundingBox())!;
    return Math.abs(menuNow.y - menuBefore.y - (fieldNow.y - fieldBefore.y));
  }).toBeLessThan(2);
  await expect(input).toBeInViewport();
  await frame.click({ position: { x: 8, y: 8 } });
  await expect(menu).toHaveCount(0);
});

for (const [cellSize, height] of [
  ['m', 56],
  ['s', 40],
  ['xs', 32]
] as const) {
  test(`Фильтр таблицы сохраняет геометрию ${cellSize} и отмечает выбранную операцию`, async ({ page }) => {
    await story(page, 'components-filter-stories--filter-default', `cellSize:${cellSize};align:right`);
    const field = page.getByRole('textbox');
    await expect(field).toHaveCSS('height', `${height}px`);
    await expect(field).toHaveCSS('text-align', 'right');
    const trigger = page.locator('[data-ui-input-custom-icon]');
    await trigger.click();
    const menu = page.locator('[data-popper-placement]');
    await expect(menu).toBeVisible();
    const option = menu.locator('[data-ui-list-item]').filter({ hasText: 'Содержит' });
    await expect(option).toHaveCSS('height', `${height}px`);
    await expect(option.locator('[aria-hidden="true"] > svg').last()).toBeVisible();
    await menu.getByText('Равно', { exact: true }).click();
    await expect(menu).toHaveCount(0);
    await trigger.click();
    await expect(
      menu.getByText('Равно', { exact: true }).locator('..').locator('span[aria-hidden="true"]')
    ).toBeVisible();
  });
}

test('Цвета ячеек предупреждения совпадают с макетом в обеих темах', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--cell-states&viewMode=story&args=size:xs&globals=colorPalette:default');
  const table = page.getByRole('table', { name: 'Состояния ячеек' });
  const warning = (state: string) =>
    table.getByRole('row').filter({ has: page.getByText(state, { exact: true }) }).getByRole('cell').nth(3);
  const normal = warning('Обычная');
  for (const [theme, base, hover, selected] of [
    ['light-theme', 'rgb(252, 236, 150)', 'rgb(255, 249, 194)', 'rgb(255, 225, 119)'],
    ['dark-theme', 'rgb(142, 122, 52)', 'rgb(100, 91, 59)', 'rgb(165, 140, 50)']
  ]) {
    await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
    await table.getByRole('columnheader').first().hover();
    await expect(normal).toHaveCSS('height', '32px');
    await expect(normal).toHaveCSS('background-color', base);
    await normal.hover();
    await expect(normal).toHaveCSS('background-color', hover);
    await expect(warning('Выбрана')).toHaveCSS('background-color', selected);
    await expect(warning('Активна')).toHaveCSS('outline-width', '2px');
  }
});

test('Раскрытие партии работает мышью и клавиатурой и сохраняется после сортировки', async ({ page }) => {
  await story(page, 'table-stories--expandable-table');
  const table = page.getByRole('table', { name: 'Входной контроль материалов' });
  const steel = table.getByRole('button', { name: 'Сталь 45' });
  const iron = table.getByRole('button', { name: 'Чугун СЧ20' });
  await expect(steel).toHaveAttribute('aria-expanded', 'true');
  await steel.click();
  await expect(table.getByText('Партия М-2418')).toHaveCount(0);
  await iron.focus();
  await iron.press('Space');
  await expect(table.getByText('Партия М-2419')).toBeVisible();
  await table.getByRole('button', { name: 'Масса, кг' }).click();
  await expect(iron).toHaveAttribute('aria-expanded', 'true');
  await expect(table.getByText('Партия М-2419')).toBeVisible();
  await iron.press('Enter');
  await expect(table.getByText('Партия М-2419')).toHaveCount(0);
  await expect(iron).toBeFocused();
});

test('В заголовке таблицы у фильтра один нижний разделитель', async ({ page }) => {
  await story(page, 'table-stories--filterable-table');
  const header = page.getByRole('columnheader').first();
  const input = header.getByRole('textbox');
  await expect(header).toHaveCSS('border-bottom-width', '1px');
  await expect(header.locator('[data-ui-table-filter]')).toHaveCSS('box-shadow', 'none');
  const initial = await header.evaluate(el => getComputedStyle(el).borderBottomColor);
  await input.focus();
  await expect(header).not.toHaveCSS('border-bottom-color', initial);
  await input.fill('10');
  await input.press('Enter');
  await expect(header).toHaveCSS('border-bottom-width', '2px');
  await expect(header.locator('[data-ui-table-filter]')).toHaveCSS('box-shadow', 'none');
});

test('Складские остатки фильтруются, сортируются и меняют ширину столбцов', async ({ page }) => {
  await story(page, 'table-stories--filterable-table');
  const table = page.getByRole('table', { name: 'Остатки на складе' });
  const rows = table.locator('tbody tr');
  const material = table.getByRole('textbox', { name: 'Фильтр по столбцу «Материал»' });
  await material.fill('лист');
  await material.press('Enter');
  await expect(rows).toHaveCount(3);
  const sort = table.getByRole('button', { name: 'Сортировать по столбцу «Остаток, т»' });
  await sort.click();
  await expect(rows.first()).toContainText('Лист оцинкованный');
  await sort.press('Enter');
  await expect(rows.first()).toContainText('Лист горячекатаный');

  const grip = table.getByRole('separator', { name: 'Ширина столбца «Материал»' });
  await grip.press('ArrowRight');
  await expect(grip).toHaveAttribute('aria-valuenow', '316');
  await grip.scrollIntoViewIfNeeded();
  const rect = (await grip.boundingBox())!;
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width / 2 - 32, rect.y + rect.height / 2, { steps: 4 });
  await page.mouse.up();
  await expect(table.getByRole('columnheader').first()).toHaveCSS('width', '284px');

  await material.fill('несуществующий материал');
  await material.press('Enter');
  await expect(table.getByText('По этим фильтрам ничего не найдено')).toBeVisible();
  await page.getByRole('button', { name: 'Сбросить настройки' }).click();
  await expect(rows).toHaveCount(6);
  await expect(material).toHaveValue('');
  await expect(grip).toHaveAttribute('aria-valuenow', '300');
  await expect(table.locator('[aria-sort]')).toHaveCount(0);
  for (const theme of ['light-theme', 'dark-theme']) {
    await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
    const status = rows.first().locator('[data-ui-status]');
    await expect(status).toHaveText('В наличии');
    await expect(status).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  }
});

test('Флажок и отметка имеют общий центр при касании', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 800 } });
  try {
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:6010/iframe.html?id=components-checkbox-stories--checkbox-default&viewMode=story');
    const input = page.getByRole('checkbox');
    await input.check();
    const mark = page.locator('[data-ui-checkbox-checkmark]');
    await expect(mark).toHaveCSS('opacity', '1');
    await expect(page.locator('[data-ui-checkbox-wrapper]')).toHaveCSS('width', '44px');
    expect(await mark.boundingBox()).toEqual(await input.boundingBox());
  } finally {
    await context.close();
  }
});

test('Сегменты сохраняют плотность и различают состояния при выборе и наведении', async ({ page }) => {
  for (const [size, height] of [['s', '28px'], ['m', '40px']]) {
    await story(page, 'components-segmentbuttongroup-stories--segment-button-group-default', 'size:' + size);
    const button = page.getByRole('button', { name: 'Сталь', exact: true });
    await expect(button).toHaveCSS('height', height);
    for (const theme of ['light-theme', 'dark-theme']) {
      await page.evaluate(theme => { document.documentElement.dataset.theme = theme; }, theme);
      const background = () => button.evaluate(el => getComputedStyle(el).backgroundColor);
      await page.mouse.move(0, 0);
      const base = await background();
      await button.hover();
      const hover = await background();
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      const active = await background();
      expect(new Set([base, hover, active]).size).toBe(3);
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'false');
    }
  }
});

test('Breadcrumbs подсвечивает текст пункта меню при наведении на всю строку', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumbs-stories--breadcrumbs-default&viewMode=story&args=width:250px');
  await page.getByTestId('HIDDEN_OPTIONS_BUTTON').click();

  const item = page.locator('[data-ui-crumbs-list-item]').filter({ hasText: 'Производство' }).first();
  const link = item.getByRole('link', { name: 'Производство', exact: true });
  await expect(link).toBeVisible();

  const itemBox = await item.boundingBox();
  const linkBox = await link.boundingBox();
  expect(linkBox!.width).toBeGreaterThanOrEqual(itemBox!.width - 1);

  const hoverColor = await link.evaluate(element => {
    const probe = document.createElement('span');
    probe.style.color = 'var(--brand-sapphire-60)';
    document.body.appendChild(probe);
    const resolved = getComputedStyle(probe).color;
    probe.remove();
    return resolved;
  });

  await item.hover({ position: { x: itemBox!.width - 12, y: itemBox!.height / 2 } });
  await expect(link).toHaveCSS('color', hoverColor);
});
