import { expect, type Locator, test } from '@playwright/test';
import { readFileSync } from 'fs';

import { contrastRatio } from '../src/components/_storybook/ColorPalette/contrast';
import { contrast, luminance, tokenColor } from './contrast';

function paletteButton(group: Locator, value: string) {
  return group.getByRole('button', { name: value === 'high' ? 'Акцентная палитра' : 'Палитра для цехов', exact: true });
}

test('вкладки страницы «Цвета» и переключатель палитры синхронизированы в обе стороны', async ({ page }) => {
  await page.goto('/?path=/docs/introduction-colors--docs&globals=colorPalette:high');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  // При смене темы проверяем конечные цвета кнопок.
  await page.addStyleTag({ content: '[aria-label="Цветовая палитра"] button { transition: none !important }' });
  const highTab = preview.getByRole('tab', { name: 'Акцентная палитра', exact: true });
  const lowTab = preview.getByRole('tab', { name: 'Палитра для цехов', exact: true });
  await expect(highTab).toHaveAttribute('aria-selected', 'true');
  await expect(paletteButton(palette, 'high')).toHaveAttribute('aria-pressed', 'true');
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(palette).toHaveCSS('color-scheme', theme);
    const checkOptions = async (unselectedValue: string) => {
      for (const value of ['low', 'high']) {
        const option = paletteButton(palette, value);
        await expect(option).toHaveAttribute('aria-pressed', String(value !== unselectedValue));
        await expect(option.locator('svg')).toBeVisible();
        expect(
          contrast(await luminance(option, 'color'), await luminance(option, 'backgroundColor'))
        ).toBeGreaterThanOrEqual(4.5);
      }
    };
    await checkOptions('low');
    await paletteButton(palette, 'low').click();
    await expect(lowTab).toHaveAttribute('aria-selected', 'true');
    await checkOptions('high');
    await highTab.click();
    await expect(paletteButton(palette, 'high')).toHaveAttribute('aria-pressed', 'true');
    await expect(highTab).toHaveAttribute('aria-selected', 'true');
    await lowTab.click();
    await expect(paletteButton(palette, 'low')).toHaveAttribute('aria-pressed', 'true');
    await paletteButton(palette, 'high').click();
    await expect(highTab).toHaveAttribute('aria-selected', 'true');
  }
  await page.reload();
  await expect(paletteButton(palette, 'high')).toHaveAttribute('aria-pressed', 'true');
  await expect(highTab).toHaveAttribute('aria-selected', 'true');
});

test('brand secondary accent fills and badges meet contrast in both themes', async ({ page }) => {
  await page.goto(
    '/iframe.html?id=components-button-stories--button-default&viewMode=story&args=color:brand;variant:secondary;startBadge:1;endBadge:1;startIcon:IconArticleOutlined24;endIcon:IconArticleOutlined24&globals=colorPalette:high'
  );
  const button = page.locator('[data-ui-button="true"]');
  await expect(button).toBeVisible();
  // Контраст конечных состояний проверяем без промежуточных цветов перехода.
  await button.evaluate(element => {
    const style = element.ownerDocument.createElement('style');
    style.textContent = '*, *::before, *::after { transition: none !important; animation: none !important; }';
    element.ownerDocument.head.appendChild(style);
  });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    for (const state of ['normal', 'hover', 'active', 'focus'] as const) {
      await page.mouse.move(0, 0);
      await button.evaluate(element => element.blur());
      if (state === 'hover' || state === 'active') await button.hover();
      if (state === 'active') await page.mouse.down();
      if (state === 'focus') {
        // Начинаем с начала документа, чтобы Tab дошёл до кнопки при любой ширине.
        await page.locator('body').evaluate(body => {
          body.tabIndex = -1;
          body.focus();
        });
        await page.keyboard.press('Tab');
        await expect(button).toBeFocused();
        await expect(page.locator('[data-ui-button]:focus-visible')).toHaveCount(1);
      }
      try {
        const colors = await button.evaluate(element => {
          const toHex = (color: string) =>
            `#${color
              .match(/\d+/g)!
              .slice(0, 3)
              .map(channel => Number(channel).toString(16).padStart(2, '0'))
              .join('')}`;
          const style = getComputedStyle(element);
          const badge = element.querySelector('[data-ui-badge]')!;
          const badgeStyle = getComputedStyle(badge);
          const badgeText = getComputedStyle(badge.querySelector('[data-ui-badge-content]')!);
          const surface = getComputedStyle(element.parentElement!).backgroundColor;
          return {
            text: toHex(style.color),
            background: toHex(style.backgroundColor),
            icon: toHex(getComputedStyle(element.querySelector('path')!).fill),
            badge: toHex(badgeStyle.backgroundColor),
            badgeText: toHex(badgeText.color),
            surface: toHex(surface),
            focus: element.matches(':focus-visible'),
            outline: style.outlineStyle === 'none' ? null : toHex(style.outlineColor)
          };
        });
        expect(contrastRatio(colors.text, colors.background), `${theme}/${state} text`).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(colors.icon, colors.background), `${theme}/${state} icon`).toBeGreaterThanOrEqual(3);
        const primarySurfaceContrast = contrastRatio(theme === 'light' ? '#3D6FC8' : '#396BBF', colors.surface);
        expect(
          contrastRatio(colors.background, colors.surface),
          `${theme}/${state} secondary fill below primary`
        ).toBeLessThan(primarySurfaceContrast);
        expect(contrastRatio(colors.badgeText, colors.badge), `${theme}/${state} badge text`).toBeGreaterThanOrEqual(
          4.5
        );
        expect(
          contrastRatio(colors.badge, colors.background),
          `${theme}/${state} badge separation`
        ).toBeGreaterThanOrEqual(3);
        if (state === 'normal' && theme === 'light') {
          expect(colors.background, 'Figma secondary fill').toBe('#aac6f6');
          expect(colors.text, 'Figma button text').toBe('#0b3461');
          expect(colors.icon, 'Figma blue icon').toBe('#0b3461');
          expect(colors.badge, 'High-contrast badge fill').toBe('#1952b6');
          expect(colors.badgeText, 'High-contrast badge text').toBe('#ffffff');
        }
        if (state === 'focus') {
          expect(colors.focus, `${theme} keyboard focus-visible`).toBe(true);
          expect(contrastRatio(colors.outline!, colors.surface), `${theme} focus indicator`).toBeGreaterThanOrEqual(3);
        }
      } finally {
        if (state === 'active') await page.mouse.up();
      }
    }
  }
});

test('light accent Error Primary has accessible red states without a border', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(
    '/iframe.html?id=components-button-stories--button-default&viewMode=story&args=color:error;startBadge:1;endBadge:1;startIcon:IconArticleOutlined24;endIcon:IconArticleOutlined24&globals=colorPalette:high'
  );
  const button = page.locator('[data-ui-button="true"]');
  await expect(button).toBeVisible();
  const expectedFills = {
    normal: '#e53935',
    hover: '#ea4f48',
    active: '#a42136',
    focus: '#e53935'
  };
  const originalBox = (await button.boundingBox())!;
  for (const state of ['normal', 'hover', 'active', 'focus'] as const) {
    await page.mouse.move(0, 0);
    await button.evaluate(element => element.blur());
    if (state === 'hover' || state === 'active') await button.hover();
    if (state === 'active') await page.mouse.down();
    if (state === 'focus') {
      // Начинаем с начала документа, чтобы Tab дошёл до кнопки при любой ширине.
      await page.locator('body').evaluate(body => {
        body.tabIndex = -1;
        body.focus();
      });
      await page.keyboard.press('Tab');
      await expect(button).toBeFocused();
      await expect(page.locator('[data-ui-button]:focus-visible')).toHaveCount(1);
    }
    try {
      const expectedText = state === 'active' ? '#ffffff' : '#000000';
      await expect(button).toHaveCSS('box-shadow', 'none');
      await expect(button).toHaveCSS('border-top-width', '0px');
      const { width, height } = (await button.boundingBox())!;
      expect({ width, height }).toEqual({ width: originalBox.width, height: originalBox.height });
      if (state === 'focus') {
        await expect(button).toHaveCSS('outline-width', '2px');
        await expect(button).toHaveCSS('outline-offset', '2px');
        await expect(button).toHaveCSS('outline-color', 'rgb(25, 82, 182)');
      }
      await expect
        .poll(
          async () => {
            const colors = await button.evaluate(element => {
              const context = document.createElement('canvas').getContext('2d')!;
              const hex = (color: string) => {
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = color;
                context.fillRect(0, 0, 1, 1);
                return `#${Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3))
                  .map(channel => channel.toString(16).padStart(2, '0'))
                  .join('')}`;
              };
              const style = getComputedStyle(element);
              const badge = element.querySelector('[class*="Button-module__badge"]')!;
              const badgeStyle = getComputedStyle(badge);
              const token = (name: string) => style.getPropertyValue(name).trim().toLowerCase();
              return {
                text: hex(style.color),
                background: hex(style.backgroundColor),
                icon: hex(getComputedStyle(element.querySelector('path')!).fill),
                badge: hex(badgeStyle.color),
                badgeBackground: hex(badgeStyle.backgroundColor),
                focus: hex(style.outlineColor),
                surfaces: ['--unique-background', '--steel-10', '--mnemo-10'].map(token)
              };
            });
            return {
              background: colors.background,
              text: colors.text,
              icon: colors.icon,
              accessible:
                contrastRatio(colors.text, colors.background) >= 4.5 &&
                contrastRatio(colors.icon, colors.background) >= 3 &&
                contrastRatio(colors.badge, colors.badgeBackground) >= 4.5 &&
                colors.surfaces.every(surface => contrastRatio(colors.background, surface) >= 3) &&
                (state !== 'focus' || colors.surfaces.every(surface => contrastRatio(colors.focus, surface) >= 3))
            };
          },
          { message: `${state}: text, icon, badges and button boundary` }
        )
        .toEqual({ background: expectedFills[state], text: expectedText, icon: expectedText, accessible: true });
    } finally {
      if (state === 'active') await page.mouse.up();
    }
  }
});

test('only the light accent Error Primary color scheme example uses the white label style', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(
    '/?path=/docs/components-button-info--docs&globals=backgrounds.value:steel10;backgrounds.grid:!false;colorPalette:high;density:touch'
  );
  const preview = page.frameLocator('#storybook-preview-iframe');
  await preview.getByText('Цветовые схемы и варианты отображения кнопки.', { exact: true }).scrollIntoViewIfNeeded();
  const button = preview.getByRole('button', { name: 'Ошибка · сплошная', exact: true });
  const neighbor = preview.getByRole('button', { name: 'Ошибка · вторичная', exact: true });
  await expect(button).toHaveAttribute('data-button-info-error-primary', '');
  await expect(preview.locator('[data-button-info-error-primary]')).toHaveCount(1);
  await expect(neighbor).not.toHaveAttribute('data-button-info-error-primary');
  await expect(neighbor).toHaveCSS('background-color', 'rgb(254, 189, 181)');
  await expect(neighbor).toHaveCSS('color', 'rgb(0, 23, 41)');
  const readColors = () =>
    button.evaluate(element => {
      const context = document.createElement('canvas').getContext('2d')!;
      const style = getComputedStyle(element);
      context.fillStyle = style.backgroundColor;
      context.fillRect(0, 0, 1, 1);
      return {
        fill: `#${Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3))
          .map(channel => channel.toString(16).padStart(2, '0'))
          .join('')}`,
        surfaces: ['--unique-background', '--steel-10', '--mnemo-10'].map(name => style.getPropertyValue(name).trim())
      };
    });
  for (const [mode, expectedFill] of [
    ['normal', '#bf322f'],
    ['hover', '#d43632'],
    ['active', '#a42136'],
    ['focus', '#bf322f']
  ]) {
    await page.mouse.move(0, 0);
    if (mode === 'hover' || mode === 'active') await button.hover();
    if (mode === 'active') await page.mouse.down();
    if (mode === 'focus') {
      await neighbor.focus();
      await page.keyboard.press('Shift+Tab');
      await expect(button).toBeFocused();
      await expect(button).toHaveCSS('outline-color', 'rgb(25, 82, 182)');
    }
    try {
      await expect.poll(async () => (await readColors()).fill).toBe(expectedFill);
      await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(button).toHaveCSS('box-shadow', 'none');
      await expect(button).toHaveCSS('border-top-width', '0px');
      const { fill, surfaces } = await readColors();
      expect(contrastRatio('#ffffff', fill)).toBeGreaterThanOrEqual(4.5);
      for (const surface of surfaces) expect(contrastRatio(fill, surface)).toBeGreaterThanOrEqual(3);
    } finally {
      if (mode === 'active') await page.mouse.up();
    }
  }
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark-theme');
  await expect(button).toHaveCSS('background-color', 'rgb(198, 55, 50)');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.getByRole('button', { name: 'Палитра для цехов', exact: true }).click();
  await expect(button).toHaveCSS('background-color', 'rgb(237, 69, 88)');

  await page.goto(
    '/iframe.html?id=components-button-stories--button-default&args=color:error;variant:primary&globals=colorPalette:high'
  );
  const canvasButton = page.getByRole('button', { name: 'Сохранить', exact: true });
  await expect(canvasButton).not.toHaveAttribute('data-button-info-error-primary');
  await expect(canvasButton).toHaveCSS('background-color', 'rgb(229, 57, 53)');
  await expect(canvasButton).toHaveCSS('color', 'rgb(0, 0, 0)');
});

test('Grey Secondary has distinct hover in the light accent palette without replacing other themes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(
    '/?path=/docs/components-button-info--docs&globals=backgrounds.value:steel10;backgrounds.grid:!false;colorPalette:high;density:touch'
  );
  const preview = page.frameLocator('#storybook-preview-iframe');
  await preview.getByText('Цветовые схемы и варианты отображения кнопки.', { exact: true }).scrollIntoViewIfNeeded();
  const button = preview.getByRole('button', { name: 'Нейтральная · вторичная', exact: true });
  const neighbor = preview.getByRole('button', { name: 'Нейтральная · сплошная', exact: true });
  await expect(button).toHaveCSS('background-color', 'rgb(204, 211, 217)');
  await expect(neighbor).toHaveCSS('background-color', 'rgb(79, 98, 114)');
  const fill = () =>
    button.evaluate(element => {
      const context = document.createElement('canvas').getContext('2d')!;
      context.fillStyle = getComputedStyle(element).backgroundColor;
      context.fillRect(0, 0, 1, 1);
      return `#${Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3))
        .map(channel => channel.toString(16).padStart(2, '0'))
        .join('')}`;
    });
  await button.hover();
  await expect.poll(fill).toBe('#8997a4');
  await expect(button).toHaveCSS('color', 'rgb(0, 23, 41)');
  expect(contrastRatio('#001729', '#8997a4')).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio('#304454', '#8997a4')).toBeGreaterThanOrEqual(3);
  await page.mouse.down();
  try {
    await expect(button).toHaveCSS('background-color', 'rgb(155, 168, 179)');
  } finally {
    await page.mouse.up();
  }
  await page.mouse.move(0, 0);
  await neighbor.focus();
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-color', 'rgb(25, 82, 182)');

  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark-theme');
  await button.hover();
  await expect(button).toHaveCSS('background-color', 'rgb(52, 63, 77)');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.getByRole('button', { name: 'Палитра для цехов', exact: true }).click();
  await button.hover();
  await expect(button).toHaveCSS('background-color', await tokenColor(button, '--steel-30'));
});

test('light accent Brand Primary has distinct hover and pressed fills', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(
    '/iframe.html?id=components-button-stories--button-default&viewMode=story&args=color:brand;variant:primary;startIcon:IconArticleOutlined24&globals=colorPalette:high'
  );
  const button = page.locator('[data-ui-button="true"]');
  await expect(button).toBeVisible();
  await page.addStyleTag({ content: '* { transition: none !important }' });
  const readColors = () =>
    button.evaluate(element => {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d')!;
      const resolve = (color: string) => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        return `#${Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3))
          .map(channel => channel.toString(16).padStart(2, '0'))
          .join('')}`;
      };
      const style = getComputedStyle(element);
      return {
        fill: resolve(style.backgroundColor),
        text: resolve(style.color),
        icon: resolve(getComputedStyle(element.querySelector('path')!).fill)
      };
    });
  const normal = await readColors();
  await button.hover();
  const hover = await readColors();
  await page.mouse.down();
  try {
    const active = await readColors();
    expect([normal.fill, hover.fill, active.fill]).toEqual(['#3d6fc8', '#295fbe', '#1952b6']);
    for (const { fill, text, icon } of [normal, hover, active]) {
      expect(contrastRatio(text, fill)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(icon, fill)).toBeGreaterThanOrEqual(3);
    }
  } finally {
    await page.mouse.up();
  }
});

test('error secondary сохраняет красную иконку в обычной палитре и контраст 3:1 в акцентной', async ({ page }) => {
  await page.goto('/?path=/docs/components-button-info--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  await preview
    .getByText('Режим iconButton для компактных действий.', { exact: true })
    .evaluate(element => element.scrollIntoView({ block: 'center' }));
  const button = preview.getByRole('button', { name: 'Удалить', exact: true });
  await expect(button).toBeVisible();
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(preview.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    for (const value of ['low', 'high']) {
      await paletteButton(palette, value).click();
      await expect.poll(() => button.evaluate(el => !!el.closest('.high-contrast-palette'))).toBe(value === 'high');
      for (const state of ['normal', 'hover', 'active', 'focus']) {
        await page.mouse.move(0, 0);
        await button.evaluate(element => element.blur());
        if (state === 'hover' || state === 'active') await button.hover();
        if (state === 'active') await page.mouse.down();
        if (state === 'focus') await button.focus();
        try {
          const icon = button.locator('path').first();
          if (value === 'low') {
            await expect(icon).toHaveCSS('fill', await tokenColor(button, '--spectrum-red-60'));
          } else {
            await expect(icon).toHaveCSS('fill', await tokenColor(button, '--steel-90'));
            await expect
              .poll(async () => contrast(await luminance(icon, 'fill'), await luminance(button, 'backgroundColor')), {
                message: `${theme}/${value}/${state}: icon contrast`
              })
              .toBeGreaterThanOrEqual(3);
          }
        } finally {
          if (state === 'active') await page.mouse.up();
        }
      }
    }
  }
});

test('live editor previews follow the palette without recoloring code or documentation', async ({ page }) => {
  await page.goto('/?path=/docs/components-box-info--docs&globals=colorPalette:high');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const pane = preview.locator('.preview-container').first();
  await pane.scrollIntoViewIfNeeded();
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(preview.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    const code = preview.locator('[class*="Stories-module__editor-pane"]').first();
    await expect(code).toHaveCSS('background-color', theme === 'dark' ? 'rgb(30, 30, 30)' : 'rgb(246, 248, 250)');
    const codeBackground = await code.evaluate(element => getComputedStyle(element).backgroundColor);
    const docsBackground = await preview
      .locator('.sbdocs-wrapper')
      .evaluate(element => getComputedStyle(element).backgroundColor);
    await paletteButton(palette, 'high').click();
    await expect(pane).toHaveCSS('background-color', theme === 'dark' ? 'rgb(24, 32, 42)' : 'rgb(240, 242, 244)');
    await expect
      .poll(() => pane.evaluate(element => getComputedStyle(element).getPropertyValue('--spectrum-red-10').trim()))
      .toBe(theme === 'dark' ? '#532622' : '#FFDAD5');
    await expect(code).toHaveCSS('background-color', codeBackground);
    await expect(preview.locator('.sbdocs-wrapper')).toHaveCSS('background-color', docsBackground);
    await paletteButton(palette, 'low').click();
    await expect(pane).not.toHaveClass(/high-contrast-palette/);
    const original = readFileSync(`public/css/tokens/${theme}-tokens.css`, 'utf8')
      .match(/--spectrum-red-10:\s*([^;]+)/)![1]
      .trim();
    await expect
      .poll(() => pane.evaluate(el => getComputedStyle(el).getPropertyValue('--spectrum-red-10').trim()))
      .toBe(original);
  }
});

test('canvas background fills the viewport without stretching the component', async ({ page }) => {
  await page.goto('/?path=/story/components-accordion-stories--accordion-sizes&globals=backgrounds.grid:!true');
  const preview = page.frameLocator('#storybook-preview-iframe');
  await expect(preview.locator('[data-ui-accordion]').first()).toBeVisible();
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  for (const width of [768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: theme });
      await expect(preview.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
      for (const value of ['high', 'low']) {
        await paletteButton(palette, value).click();
        await expect
          .poll(() =>
            preview.locator('body').evaluate(element => {
              const rect = element.getBoundingClientRect();
              return rect.width >= innerWidth - 1 && rect.height >= innerHeight - 1;
            })
          )
          .toBe(true);
        await expect
          .poll(() =>
            preview
              .locator('body')
              .evaluate(
                element =>
                  getComputedStyle(element).backgroundColor ===
                  getComputedStyle(document.documentElement).backgroundColor
              )
          )
          .toBe(true);
      }
    }
  }
});

test('global palette affects examples only; theme icons are on the right', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/?path=/docs/components-accordion-stories--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const example = preview.locator('#anchor--primary--components-accordion-stories--accordion-default');
  const surface = example.locator('.docs-story');
  await expect(surface).toBeVisible();
  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  const docs = preview.locator('.sbdocs-wrapper');
  const originalDocsBackground = await docs.evaluate(element => getComputedStyle(element).backgroundColor);
  const originalManagerBackground = await page
    .locator('body')
    .evaluate(element => getComputedStyle(element).backgroundColor);
  await paletteButton(palette, 'high').click();
  await expect(surface).toHaveCSS('background-color', 'rgb(240, 242, 244)');
  await expect(docs).toHaveCSS('background-color', originalDocsBackground);
  await expect(page.locator('body')).toHaveCSS('background-color', originalManagerBackground);
  await expect(example.getByRole('combobox', { name: 'Цветовая палитра примера' })).toHaveCount(0);
  const darkTheme = page.getByRole('button', { name: 'Тёмная тема', exact: true });
  const paletteBox = await palette.boundingBox();
  const themeBox = await darkTheme.boundingBox();
  expect(themeBox!.x).toBeGreaterThan(paletteBox!.x + paletteBox!.width);
  await darkTheme.click();
  await expect(page.getByRole('button', { name: 'Светлая тема', exact: true })).toBeVisible();
  await expect(surface).toHaveCSS('background-color', 'rgb(24, 32, 42)');
  await page.getByRole('button', { name: 'Светлая тема', exact: true }).click();
  await expect(surface).toHaveCSS('background-color', 'rgb(240, 242, 244)');
});

test('standalone story background follows the palette in both themes', async ({ page }) => {
  await page.goto('/?path=/story/components-alert-stories--alert-default&args=colorPalette:high;severity:error');
  const preview = page.frameLocator('#storybook-preview-iframe');
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await expect(preview.locator('body')).toHaveCSS(
      'background-color',
      theme === 'dark' ? 'rgb(24, 32, 42)' : 'rgb(240, 242, 244)'
    );
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`shared toolbar switches the Docs example palette · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    // Аналитика не участвует в сценарии и не должна задерживать готовность iframe.
    await page.route(/https:\/\/([^/]+\.)?yandex\.(ru|net)\//, route => route.abort());
    await page.goto('/?path=/docs/components-accordion-stories--docs');
    const preview = page.frameLocator('#storybook-preview-iframe');
    const example = preview.locator('#anchor--primary--components-accordion-stories--accordion-default');
    const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
    const accordion = example.locator('[data-ui-accordion]').first();
    await expect(preview.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    await expect(paletteButton(palette, 'low')).toHaveAttribute('aria-pressed', 'true');
    await expect(preview.locator('.docs-story [role="status"]')).toHaveCount(0);
    const original = readFileSync(`public/css/tokens/${theme}-tokens.css`, 'utf8')
      .match(/--brand-sapphire-60:\s*([^;]+)/)![1]
      .trim();
    await expect
      .poll(() =>
        accordion.evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-60').trim())
      )
      .toBe(original);
    await expect(preview.locator('.docs-story [role="status"]')).toHaveCount(0);
    await paletteButton(palette, 'high').click();
    await expect(paletteButton(palette, 'high')).toHaveAttribute('aria-pressed', 'true');
    await expect(preview.locator('.docs-story [role="status"]')).toHaveCount(0);
    await expect(example.locator('.docs-story')).toHaveCSS(
      'background-color',
      theme === 'dark' ? 'rgb(24, 32, 42)' : 'rgb(240, 242, 244)'
    );
    await expect(example.locator('[class*="Accordion-module__wrapper"]').first()).toHaveCSS(
      'background-color',
      theme === 'dark' ? 'rgb(24, 32, 42)' : 'rgb(240, 242, 244)'
    );
    await expect
      .poll(() =>
        accordion.evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-60').trim())
      )
      .toBe(theme === 'dark' ? '#619EFF' : '#1952B6');
    await paletteButton(palette, 'low').click();
    await expect(paletteButton(palette, 'low')).toHaveAttribute('aria-pressed', 'true');
    await expect
      .poll(() =>
        accordion.evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-60').trim())
      )
      .toBe(original);
  });
}

test('system theme, persistent manual override, reset and unchanged low-contrast tokens', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/?path=/story/components-button-stories--button-default');
  const preview = page.frameLocator('#storybook-preview-iframe');
  await expect(page.locator('html')).toHaveAttribute('data-theme-preference', 'system');
  await expect(preview.locator('[data-ui-button="true"]')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');

  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark-theme');
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark-theme');
  const original = readFileSync('public/css/tokens/dark-tokens.css', 'utf8')
    .match(/--brand-sapphire-50:\s*([^;]+)/)?.[1]
    .trim();
  await expect
    .poll(() =>
      preview
        .locator('html')
        .evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-50').trim())
    )
    .toBe(original);

  await page.getByRole('button', { name: 'Светлая тема', exact: true }).click();
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  const next = await page.context().newPage();
  await next.emulateMedia({ colorScheme: 'dark' });
  await next.goto('/?path=/story/components-button-stories--button-default');
  await expect(next.locator('html')).toHaveAttribute('data-theme-preference', 'light');
  await expect(next.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await next.close();
  await page.reload();
  // После перезагрузки панель доступна раньше, чем история принимает изменения globals.
  await expect(preview.locator('[data-ui-button="true"]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Тёмная тема', exact: true })).toBeVisible();
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('nlmk-theme-preference', { detail: 'system' })));
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'dark-theme');

  const palette = page.getByRole('group', { name: 'Цветовая палитра', exact: true });
  await paletteButton(palette, 'high').click();
  await expect(preview.locator('html')).toHaveClass(/high-contrast-palette/);
  await expect
    .poll(() =>
      preview
        .locator('html')
        .evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-60').trim())
    )
    .toBe('#619EFF');
  expect(await preview.locator('html').evaluate(element => element.style.getPropertyValue('--brand-sapphire-60'))).toBe(
    ''
  );
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(preview.locator('html')).toHaveAttribute('data-theme', 'light-theme');
  await paletteButton(palette, 'low').click();
  await expect(preview.locator('html')).not.toHaveClass(/high-contrast-palette/);
  await expect
    .poll(() =>
      preview
        .locator('html')
        .evaluate(element => (element as HTMLElement).style.getPropertyValue('--brand-sapphire-60'))
    )
    .toBe('');
  await expect
    .poll(() =>
      preview
        .locator('[data-ui-button="true"]')
        .evaluate(element => (element as HTMLElement).style.getPropertyValue('color'))
    )
    .toBe('');
  const lightOriginal = readFileSync('public/css/tokens/light-tokens.css', 'utf8')
    .match(/--brand-sapphire-50:\s*([^;]+)/)?.[1]
    .trim();
  await expect
    .poll(() =>
      preview
        .locator('html')
        .evaluate(element => getComputedStyle(element).getPropertyValue('--brand-sapphire-50').trim())
    )
    .toBe(lightOriginal);
});

test('high contrast keeps the same palette families and variable-only labels without disclosure blocks', async ({
  page
}) => {
  await page.goto('/?path=/docs/introduction-colors--docs');
  const preview = page.frameLocator('#storybook-preview-iframe');
  const panel = preview.locator('#palette-panel');
  const families = [
    'Spectrum Red',
    'Spectrum Green',
    'Spectrum Yellow',
    'Spectrum Violet',
    'Spectrum Salad',
    'Spectrum Tiffany',
    'Spectrum Coffee',
    'Spectrum Blueberry',
    'Spectrum Rose',
    'Spectrum Khaki',
    'Spectrum Sky',
    'Spectrum Orange',
    'Steel',
    'Brand Jeans',
    'Brand Sapphire',
    'Unique',
    'Mnemo'
  ];
  await expect(preview.getByRole('tab', { name: 'Палитра для цехов', exact: true })).toHaveAttribute(
    'aria-selected',
    'true'
  );
  for (const family of families) await expect(panel.getByText(family, { exact: true })).toBeVisible();
  await expect(panel.locator('details')).toHaveCount(0);
  await preview.getByRole('tab', { name: 'Акцентная палитра', exact: true }).click();
  const colorScope = preview.locator('.high-contrast-palette').filter({ has: panel });
  await expect(colorScope).toBeVisible();
  expect(
    await colorScope.evaluate(element => (element as HTMLElement).style.getPropertyValue('--spectrum-red-10'))
  ).toBe('');
  for (const family of families) await expect(panel.getByText(family, { exact: true })).toBeVisible();
  await expect(panel.locator('details')).toHaveCount(0);
  await expect(panel.getByText('var(--spectrum-red-10)', { exact: true })).toBeVisible();
  await expect(panel).not.toContainText('заливка / акцент');
  await expect(panel).not.toContainText(/\d+\.\d+:1/);
  await preview.getByRole('tab', { name: 'Палитра для цехов', exact: true }).click();
  await expect(panel.locator('details')).toHaveCount(0);
});
