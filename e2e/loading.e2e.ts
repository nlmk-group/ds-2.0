import { expect, test } from '@playwright/test';

const previews = [
  { id: 'components-radio-stories--radio-default', mode: 'story', kind: 'component', ready: '#storybook-root input' },
  { id: 'components-radio-info--docs', mode: 'docs', kind: 'docs', ready: '#storybook-docs [role="tablist"]' },
  { id: 'table-stories--compact-table', mode: 'story', kind: 'table', ready: '#storybook-root table' }
];

for (const { id, mode, kind, ready } of previews) {
  test(`Скелетон ${kind} виден до запуска Storybook и исчезает после загрузки`, async ({ page }, testInfo) => {
    const dark = testInfo.project.name === 'mobile-width';
    await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light', reducedMotion: dark ? 'reduce' : 'no-preference' });
    let release!: () => void;
    const pending = new Promise<void>(resolve => {
      release = resolve;
    });
    await page.route(/\/assets\/iframe-[^/]+\.js$/, async route => {
      await pending;
      await route.continue();
    });
    await page.goto(`/iframe.html?id=${id}&viewMode=${mode}`, { waitUntil: 'commit' });
    const skeleton = page.locator(`#preview-loading [data-sb-skeleton="${kind}"]`);
    try {
      await expect(skeleton).toBeVisible();
      await expect(page.locator('#preview-loading')).toHaveCSS(
        'background-color',
        dark ? 'rgb(32, 40, 51)' : 'rgb(255, 255, 255)'
      );
      await expect(page.locator('#preview-loading [role=status]:visible')).toHaveCount(1);
      const bar = skeleton.locator('[data-ui-skeleton-item]').first();
      await expect(bar).toBeVisible();
      if (dark) {
        await expect(bar).toHaveCSS('animation-name', 'none');
        await expect(bar).toHaveCSS('background-color', 'rgb(41, 51, 63)');
      } else await expect(bar).not.toHaveCSS('animation-name', 'none');
      const rect = (await bar.boundingBox())!;
      expect(rect.width).toBeGreaterThan(8);
      expect(rect.height).toBeGreaterThan(8);
      await testInfo.attach('Загрузка', { body: await page.screenshot(), contentType: 'image/png' });
    } finally {
      release();
    }
    await expect(page.locator(ready).first()).toBeAttached();
    await expect(page.locator('#preview-loading')).toBeHidden();
  });
}

test('При повторной загрузке поставок скелетон заменяет только данные', async ({ page }) => {
  await page.goto('/iframe.html?id=table-stories--supply-registry&viewMode=story&args=initialState:error');
  const retry = page.getByRole('button', { name: 'Повторить' });
  await expect(retry).toBeVisible();
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await retry.click();
  await expect(page.getByRole('textbox', { name: 'Поиск по материалу' })).toBeVisible();
  const table = page.getByRole('table', { name: 'Поставки' });
  await expect(table).toHaveAttribute('aria-busy', 'true');
  await expect(table.locator('[data-ui-skeleton-item]')).toHaveCount(9);
  await page.clock.runFor(301);
  await expect(table.getByText('Сталь листовая')).toBeVisible();
  await expect(table.locator('[data-ui-skeleton-item]')).toHaveCount(0);
});

test('Код и результат отложенного примера появляются при прокрутке', async ({ page }) => {
  await page.goto('/iframe.html?id=components-draganddrop-info--docs&viewMode=docs');
  const example = page
    .locator('#storybook-docs')
    .getByText('Полностью кастомный контент через children.', { exact: true });
  await expect(page.locator('#storybook-docs [data-sb-skeleton="code"]').last()).toBeAttached();
  await example.scrollIntoViewIfNeeded();
  await expect(page.locator('.preview-container').getByText('Кастомная зона загрузки', { exact: true })).toBeVisible();
});

for (const { id, mode, ready } of [
  { id: 'introduction-welcome--docs', mode: 'docs', ready: '#storybook-docs h1' },
  { id: 'components-button-stories--button-default', mode: 'story', ready: '#storybook-root [data-ui-button]' },
  { id: 'components-divider-stories--divider-default', mode: 'story', ready: '#storybook-root > *' },
  { id: 'components-input-stories--input-default', mode: 'story', ready: '#storybook-root input' },
  { id: 'components-icon-stories--icon-component', mode: 'story', ready: '#storybook-root svg' }
]) {
  test(`${id} открывается без загрузки полного каталога иконок`, async ({ page }) => {
    const catalog: string[] = [];
    page.on('request', request => {
      if (/\/assets\/icons-[^/]+\.js$/.test(new URL(request.url()).pathname)) catalog.push(request.url());
    });
    await page.goto(`/iframe.html?id=${id}&viewMode=${mode}`);
    await expect(page.locator(ready).first()).toBeVisible();
    expect(catalog).toEqual([]);
  });
}

test('При переходе из Table в документацию Box сохраняются акцентная палитра и скелетон документации', async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: 'dark' });
  const preview = page.frameLocator('#storybook-preview-iframe');
  await page.goto('/?path=/story/table-stories--compact-table');
  await expect(preview.locator('#storybook-root table').first()).toBeVisible();
  let release!: () => void;
  const pending = new Promise<void>(resolve => {
    release = resolve;
  });
  await page.route(/\/Box\.stories-[^/]+\.js$/, async route => {
    await pending;
    await route.continue();
  });
  try {
    await page.locator('#components-box').click();
    await page.locator('#components-box-stories').click();
    await expect(page).toHaveURL(/components-box-stories--docs/);
    const loader = preview.locator('#preview-loading');
    await expect(loader).toBeVisible();
    await expect(preview.locator('.sb-preparing-docs.sb-wrapper')).toBeHidden();
    await expect(loader.locator('[data-sb-skeleton="docs"]')).toBeVisible();
    await expect(loader.locator('[data-sb-skeleton="table"]')).toBeHidden();
    await expect(loader).toHaveCSS('background-color', 'rgb(32, 40, 51)');
  } finally {
    release();
  }
  await expect(preview.locator('.sbdocs-wrapper')).toBeVisible();
  await expect(preview.locator('#preview-loading')).toBeHidden();
  await expect(preview.locator('html')).toHaveClass(/accent-palette/);
});

test('В примерах Alert разделитель проходит между редактором и результатом', async ({ page }, testInfo) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/iframe.html?id=components-alert-info--docs&viewMode=docs');
  const pane = page.locator('.preview-container').first();
  await expect(pane).toBeVisible();
  const editor = pane.locator('xpath=preceding-sibling::div[1]');
  const stacked = testInfo.project.name === 'mobile-width';
  await expect(pane).toHaveCSS('border-left-width', stacked ? '0px' : '1px');
  await expect(editor).toHaveCSS('border-top-width', stacked ? '1px' : '0px');
  await expect(editor).toHaveCSS('border-right-width', '0px');
  const code = (await editor.boundingBox())!;
  const result = (await pane.boundingBox())!;
  if (stacked) expect(result.y + result.height).toBeCloseTo(code.y, 0);
  else expect(code.x + code.width).toBeCloseTo(result.x, 0);
});

test('Сохранение отчёта в Button показывает спиннер и допускает повтор после ответа', async ({ page }) => {
  await page.goto('/iframe.html?id=components-button-info--docs&viewMode=docs');
  await page.getByText(/^Сохранение отчёта\./).scrollIntoViewIfNeeded();
  const pane = page.locator('.preview-container').filter({ hasText: 'Сменный отчёт' });
  const save = pane.getByRole('button');
  const status = pane.getByRole('status');
  await expect(status).toHaveText('Черновик');
  await expect(save).toHaveAccessibleName('Сохранить отчёт');
  const before = (await save.boundingBox())!;
  await save.click();
  await expect(save).toBeDisabled();
  await expect(save).toHaveAttribute('aria-busy', 'true');
  await expect(save.locator('[data-ui-spinner-loader]')).toBeVisible();
  await expect(status).toHaveText('Сохраняем отчёт…');
  expect(await save.boundingBox()).toMatchObject({ width: before.width, height: before.height });
  await expect(status).toHaveText('Отчёт сохранён');
  await expect(save).toBeEnabled();
  await expect(save.locator('[data-ui-spinner]')).toHaveCount(0);
  await expect(save).toHaveAccessibleName('Сохранить ещё раз');
  expect(await pane.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await save.click();
  await expect(save).toBeDisabled();
});
