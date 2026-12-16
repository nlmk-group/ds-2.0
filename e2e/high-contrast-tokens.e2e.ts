import { expect, test } from '@playwright/test';

import { tokenColor } from './contrast';

for (const theme of ['light', 'dark']) {
  test(`${theme}: CSS палитра работает без inline-переменных Storybook`, async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-button-stories--button-default&viewMode=story&globals=colorPalette:low&args=variant:primary;color:error'
    );
    const button = page.getByRole('button', { name: 'Сохранить' });
    await expect(button).toBeVisible();
    // Сравниваем итоговые цвета, а не промежуточные кадры перехода темы.
    await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; }' });
    await page.evaluate(async () => {
      for (const weight of [400, 500, 700]) {
        const faces = await document.fonts.load(`${weight} 16px "PT Root UI"`, 'Сохранить');
        if (!faces.length || faces.some(face => face.status !== 'loaded')) throw new Error('PT Root UI missing');
      }
    });
    await expect(button).toHaveCSS('font-family', /PT Root UI/);
    await page.evaluate(selected => {
      window.dispatchEvent(new CustomEvent('nlmk-theme-preference', { detail: selected }));
    }, theme);
    await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    const before = await button.evaluate(element => getComputedStyle(element).backgroundColor);
    await page.locator('html').evaluate(element => element.classList.add('high-contrast-palette'));
    const background = theme === 'dark' ? '--spectrum-red-50' : '--button-error-primary-background';
    await expect(button).toHaveCSS('background-color', await tokenColor(button, background));
    const text = theme === 'dark' ? '--unique-white' : '--unique-black';
    await expect(button).toHaveCSS('color', await tokenColor(button, text));
    // Цветовой токен доступен и порталам вне корня React.
    expect(
      await page
        .locator('body')
        .evaluate(element => getComputedStyle(element).getPropertyValue('--snackbar-sky-text').trim())
    ).toBe('#001729');
    await page.locator('html').evaluate(element => element.classList.remove('high-contrast-palette'));
    await expect(button).toHaveCSS('background-color', before);
  });
}

test('useThemeSwitcher переключает CSS на корне приложения и в его контейнере', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/iframe.html?id=introduction-theme--settings&viewMode=story');
  const toggle = page.getByRole('switch', { name: 'Тёмная тема' });
  await expect(toggle).toBeVisible();
  const root = page.locator('html');
  const app = page.locator('#storybook-root');
  const readColors = () =>
    app.evaluate(element => {
      const css = getComputedStyle(element);
      return ['--spectrum-red-10', '--button-brand-secondary-background'].map(name =>
        css.getPropertyValue(name).trim()
      );
    });
  for (const scope of [root, app]) {
    await scope.evaluate(element => element.classList.add('high-contrast-palette'));
    await expect.poll(readColors).toEqual(['#FFDAD5', '#AAC6F6']);
    await toggle.press('Space');
    await expect(root).toHaveAttribute('data-theme', 'dark-theme');
    await expect.poll(readColors).toEqual(['#532622', '#283D61']);
    await toggle.press('Space');
    await expect.poll(readColors).toEqual(['#FFDAD5', '#AAC6F6']);
    await scope.evaluate(element => element.classList.remove('high-contrast-palette'));
    await expect.poll(async () => (await readColors())[1]).toBe('');
  }
});

for (const theme of ['light', 'dark'] as const) {
  for (const palette of ['low', 'high']) {
    const high = palette === 'high';
    const story = (id: string) =>
      `/iframe.html?id=components-${id}&viewMode=story${high ? '&globals=colorPalette:high' : ''}`;

    test(`Checkbox и FilterInput · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('checkbox-stories--checkbox-default'));
      const input = page.getByRole('checkbox');
      await expect(input).not.toBeChecked();
      await expect(input).toHaveCSS('border-top-color', await tokenColor(input, high ? '--steel-70' : '--steel-60'));
      await page.goto(story('filter-stories--filter-default'));
      const icon = page.locator('[data-ui-filter-input] [data-ui-input-custom-icon]');
      await expect(icon).toBeVisible();
      await expect(icon).toHaveCSS('color', await tokenColor(icon, high ? '--steel-80' : '--steel-60'));
    });

    test(`Бейдж warning-primary · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('button-stories--button-default') + '&args=color:warning;variant:primary;startBadge:12');
      const button = page.locator('[data-ui-button]');
      const badge = button.locator('[data-ui-badge]');
      await expect(badge).toBeVisible();
      for (const state of ['normal', 'hover', 'active']) {
        if (state === 'hover') await button.hover();
        if (state === 'active') await page.mouse.down();
        try {
          const step = high ? 20 : state === 'hover' ? 50 : 40;
          await expect(badge).toHaveCSS('background-color', await tokenColor(button, `--spectrum-yellow-${step}`));
          await expect(badge.locator('[data-ui-badge-content]')).toHaveCSS(
            'color',
            await tokenColor(button, high ? '--steel-90' : '--unique-white')
          );
        } finally {
          if (state === 'active') await page.mouse.up();
        }
      }
    });

    test(`Выбранная кнопка и бейдж ToggleButtonGroup · ${theme} · ${palette}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('togglebuttongroup-stories--btn-group-icon-badge'));
      const button = page.locator('[data-ui-toggle-button][aria-pressed="true"]');
      const badge = button.locator('[data-ui-badge]');
      await expect(badge).toBeVisible();
      for (const state of ['normal', 'hover', 'active']) {
        if (state === 'hover') await button.hover();
        if (state === 'active') await page.mouse.down();
        try {
          const role = state === 'normal' ? '--button-brand-secondary' : `--button-brand-secondary-${state}`;
          await expect(button).toHaveCSS(
            'color',
            await tokenColor(button, high ? `${role}-color` : '--brand-sapphire-60')
          );
          await expect(button).toHaveCSS(
            'background-color',
            await tokenColor(button, high ? `${role}-background` : '--brand-sapphire-20')
          );
          await expect(badge).toHaveCSS(
            'background-color',
            await tokenColor(button, high ? '--toggle-button-badge-background' : '--brand-sapphire-30')
          );
          await expect(badge.locator('[data-ui-badge-content]')).toHaveCSS(
            'color',
            await tokenColor(button, high ? '--toggle-button-badge-color' : '--steel-90')
          );
        } finally {
          if (state === 'active') await page.mouse.up();
        }
      }
    });
  }
}
