import { expect, type Locator, test } from '@playwright/test';
import { readFileSync } from 'fs';

import { contrast, luminance } from './contrast';

function paletteButton(group: Locator, value: string) {
  return group.getByRole('button', {
    name: value === 'accent' ? 'Акцентная палитра' : 'Палитра для цехов',
    exact: true
  });
}

test('Акцентная палитра включена по умолчанию на всех вводных страницах', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  const preview = page.frameLocator('#storybook-preview-iframe');
  const palette = page.getByRole('group', { name: 'Цветовая палитра' });
  const expectPanels = async (background: string) => {
    await expect(page.locator('body')).toHaveCSS('background-color', background);
    await expect(palette).toHaveCSS('background-color', background);
    await expect(preview.locator('.sbdocs-wrapper')).toHaveCSS('background-color', background);
    if (await page.locator('.sidebar-container').isVisible()) {
      await expect(page.locator('.sidebar-container')).toHaveCSS('background-color', background);
      await expect(page.locator('.sb-bar').first()).toHaveCSS('background-color', background);
    }
  };
  for (const id of ['welcome', 'changelog', 'contributing']) {
    await page.goto('/?path=/docs/introduction-' + id + '--docs');
    await expect(preview.locator('.sbdocs-wrapper')).toBeVisible();
    await expect(paletteButton(palette, 'accent')).toHaveAttribute('aria-pressed', 'true');
    await expect(preview.locator('html')).toHaveClass(/accent-palette/);
    await expectPanels('rgb(32, 40, 51)');
    if (id === 'welcome') {
      const card = preview.locator('[data-ui-card]').first();
      await expect(card).toHaveCSS('background-color', 'rgb(32, 40, 51)');
      await paletteButton(palette, 'default').click();
      await expect(card).toHaveCSS('background-color', 'rgb(69, 81, 97)');
      await expectPanels('rgb(69, 81, 97)');
      await expect(page).toHaveURL(/colorPalette(:|%3A)default/);
      await page.reload();
      await expect(paletteButton(palette, 'default')).toHaveAttribute('aria-pressed', 'true');
      await expect(card).toHaveCSS('background-color', 'rgb(69, 81, 97)');
      await expectPanels('rgb(69, 81, 97)');
      await preview.getByRole('link', { name: /Сравнить цвета/ }).click();
      await expect(preview.getByRole('tab', { name: 'Палитра для цехов' })).toHaveAttribute('aria-selected', 'true');
      await expectPanels('rgb(69, 81, 97)');
    }
  }
});

test('В Changelog текст контрастен, а кнопка NPM открывает ссылку без подчёркивания', async ({ page }) => {
  await page.goto('/iframe.html?id=introduction-changelog--docs&viewMode=docs');
  const npm = page.getByRole('link', { name: 'NPM', exact: true }).first();
  await expect(npm).toHaveAttribute('href', /npmjs\.com\/package\/@nlmk\/ds-2\.0/);
  await expect(npm.locator('button')).toHaveCount(0);
  await expect(npm).toHaveCSS('text-decoration-line', 'none');
  const detail = page.locator('li ul li').first();
  await expect(detail).toHaveCSS('opacity', '1');
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    const surface = page.locator('.sbdocs-wrapper');
    expect(contrast(await luminance(detail, 'color'), await luminance(surface, 'backgroundColor'))).toBeGreaterThanOrEqual(
      4.5
    );
  }
});

test('вкладки страницы «Цвета» и переключатель палитры синхронизированы в обе стороны', async ({ page }) => {
  await page.goto('/?path=/docs/introduction-colors--docs&globals=colorPalette:accent');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  // При смене темы проверяем конечные цвета кнопок.
  await page.addStyleTag({ content: '[aria-label="Цветовая палитра"] button { transition: none !important }' });
  const accentTab = preview.getByRole('tab', { name: 'Акцентная палитра', exact: true });
  const defaultTab = preview.getByRole('tab', { name: 'Палитра для цехов', exact: true });
  await expect(accentTab).toHaveAttribute('aria-selected', 'true');
  await expect(paletteButton(palette, 'accent')).toHaveAttribute('aria-pressed', 'true');

  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(palette).toHaveCSS('color-scheme', theme);
    for (const value of ['default', 'accent']) {
      const option = paletteButton(palette, value);
      await expect(option.locator('svg')).toBeVisible();
      expect(contrast(await luminance(option, 'color'), await luminance(option, 'backgroundColor'))).toBeGreaterThanOrEqual(
        4.5
      );
    }
    await paletteButton(palette, 'default').click();
    await expect(defaultTab).toHaveAttribute('aria-selected', 'true');
    await accentTab.click();
    await expect(paletteButton(palette, 'accent')).toHaveAttribute('aria-pressed', 'true');
  }

  await page.reload();
  await expect(paletteButton(palette, 'accent')).toHaveAttribute('aria-pressed', 'true');
  await expect(accentTab).toHaveAttribute('aria-selected', 'true');
});

test('Палитра меняет фон примера и документации в live-редакторе', async ({ page }) => {
  await page.goto('/?path=/docs/components-box-info--docs&globals=colorPalette:accent');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const pane = preview.locator('.preview-container').first();
  await pane.scrollIntoViewIfNeeded();
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });

  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(preview.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    const docs = preview.locator('body');
    await paletteButton(palette, 'accent').click();
    await expect(pane).toHaveCSS('background-color', theme === 'dark' ? 'rgb(24, 32, 42)' : 'rgb(240, 242, 244)');
    const accentBackground = await docs.evaluate(element => getComputedStyle(element).backgroundColor);
    await paletteButton(palette, 'default').click();
    await expect(preview.locator('html')).not.toHaveClass(/accent-palette/);
    await expect(pane).toHaveCSS('background-color', theme === 'dark' ? 'rgb(60, 72, 84)' : 'rgb(237, 238, 239)');
    await expect(docs).not.toHaveCSS('background-color', accentBackground);
  }
});

test('Палитра в Docs меняет всю страницу и сохраняется при переключении темы', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/?path=/docs/components-accordion-stories--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const example = preview.locator('#anchor--primary--components-accordion-stories--accordion-default');
  const surface = example.locator('.docs-story');
  await expect(example.locator('[data-ui-accordion]').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Preview background/ })).toHaveCount(0);
  await expect(page.getByRole('switch', { name: 'Grid visibility', exact: true })).toHaveCount(0);

  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  const docs = preview.locator('body');
  await paletteButton(palette, 'default').click();
  await expect(preview.locator('html')).not.toHaveClass(/accent-palette/);
  // При смене палитры iframe может перезагрузиться. Дожидаемся готовности примера и фона документа.
  await expect(surface).toHaveCSS('background-color', 'rgb(237, 238, 239)');
  await expect(docs).toHaveCSS('background-color', 'rgb(237, 238, 239)');
  await paletteButton(palette, 'accent').click();
  await expect(surface).toHaveCSS('background-color', 'rgb(240, 242, 244)');
  await expect(docs).toHaveCSS('background-color', 'rgb(240, 242, 244)');

  const darkTheme = page.getByRole('button', { name: 'Тёмная тема', exact: true });
  const paletteBox = await palette.boundingBox();
  const themeBox = await darkTheme.boundingBox();
  expect(themeBox!.x).toBeGreaterThan(paletteBox!.x + paletteBox!.width);

  await darkTheme.click();
  await expect(page.getByRole('button', { name: 'Светлая тема', exact: true })).toBeVisible();
  await expect(surface).toHaveCSS('background-color', 'rgb(24, 32, 42)');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(32, 40, 51)');
  await page.getByRole('button', { name: 'Светлая тема', exact: true }).click();
  await expect(surface).toHaveCSS('background-color', 'rgb(240, 242, 244)');
});

test('системная тема, ручное переключение, сохранение после перезагрузки и сброс', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/?path=/story/components-button-stories--button-default');
  const preview = page.frameLocator('#storybook-preview-iframe');
  expect(await page.evaluate(() => localStorage.getItem('nlmk-storybook-theme'))).toBeNull();
  await expect(preview.locator('[data-ui-button="true"]')).toBeVisible();
  await expect(page.getByRole('button', { name: /Preview background/ })).toBeVisible();
  await expect(page.getByRole('switch', { name: 'Grid visibility', exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');

  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark-theme');
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark-theme');

  await page.getByRole('button', { name: 'Светлая тема', exact: true }).click();
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');

  await page.reload();
  await expect(preview.locator('[data-ui-button="true"]')).toBeVisible();
  await expect(page.getByRole('button', { name: /Preview background/ })).toBeVisible();
  await expect(page.getByRole('switch', { name: 'Grid visibility', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Тёмная тема', exact: true })).toBeVisible();
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');

  await page.evaluate(() => {
    localStorage.removeItem('nlmk-storybook-theme');
    localStorage.removeItem('nlmk-storybook-theme-class');
    window.dispatchEvent(new StorageEvent('storage', { key: 'nlmk-storybook-theme', newValue: null }));
  });
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark-theme');

  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  await paletteButton(palette, 'accent').click();
  await expect(preview.locator('html')).toHaveClass(/accent-palette/);
  await paletteButton(palette, 'default').click();
  await expect(preview.locator('html')).not.toHaveClass(/accent-palette/);

  const darkOriginal = readFileSync('public/css/tokens/dark-tokens.css', 'utf8')
    .match(/--brand-sapphire-50:\s*([^;]+)/)?.[1]
    .trim();
  await expect
    .poll(() =>
      preview
        .locator('html')
        .evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-50').trim())
    )
    .toBe(darkOriginal);
});

test('страница «Цвета» в акцентной палитре сохраняет те же семейства токенов', async ({ page }) => {
  await page.goto('/?path=/docs/introduction-colors--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const panel = preview.locator('#palette-panel');
  await expect(preview.getByRole('tab', { name: 'Акцентная палитра', exact: true })).toHaveAttribute(
    'aria-selected',
    'true'
  );
  const colorScope = preview.locator('html.accent-palette').filter({ has: panel });
  await expect(colorScope).toBeVisible();
  for (const family of ['Spectrum Red', 'Steel', 'Brand Sapphire', 'Unique', 'Mnemo']) {
    await expect(panel.getByText(family, { exact: true })).toBeVisible();
  }
  await expect(panel.getByText('var(--spectrum-red-10)', { exact: true })).toBeVisible();
});

test('история «Тема рабочего места» не зависит от тёмной темы Storybook в акцентной палитре', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.addInitScript(() => {
    window.localStorage.setItem('theme', 'light');
  });
  await page.goto('/?path=/story/introduction-theme--settings&globals=colorPalette:accent');

  const preview = page.frameLocator('#storybook-preview-iframe');
  const heading = preview.getByText('Тема рабочего места', { exact: true });
  const panel = heading.locator('..');
  const toggle = preview.getByRole('switch', { name: 'Тёмная тема', exact: true });

  await expect(heading).toBeVisible();
  await expect(toggle).not.toBeChecked();
  await expect(preview.locator('html')).not.toHaveAttribute('data-theme', /.+/);

  const lightBackground = await panel.evaluate(element => getComputedStyle(element).backgroundColor);
  expect(contrast(await luminance(heading, 'color'), await luminance(panel, 'backgroundColor'))).toBeGreaterThanOrEqual(
    4.5
  );

  await toggle.press('Space');
  await expect(toggle).toBeChecked();
  await expect(panel).not.toHaveCSS('background-color', lightBackground);
  expect(contrast(await luminance(heading, 'color'), await luminance(panel, 'backgroundColor'))).toBeGreaterThanOrEqual(
    4.5
  );

  await page.getByRole('button', { name: 'Светлая тема', exact: true }).click();
  await expect(preview.locator('html')).not.toHaveAttribute('data-theme', /.+/);

  const welcomeLink = page.locator('#introduction-welcome');
  if (await welcomeLink.isVisible()) {
    await welcomeLink.click();
    await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  }
});

test('подложка примера подстраивается под выбранный фон холста в обеих палитрах', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  for (const palette of ['default', 'accent'] as const) {
    await page.goto(
      `/iframe.html?id=components-accordion-stories--accordion-default&viewMode=story&globals=backgrounds.value:mnemo10;colorPalette:${palette}`
    );
    const wrapper = page.locator('#storybook-root > div > div').first();
    await expect(wrapper).toBeVisible();
    const canvasColor = await page.locator('body').evaluate(element => getComputedStyle(element).backgroundColor);
    await expect(wrapper).toHaveCSS('background-color', canvasColor);
  }
});
