import { expect, test } from '@playwright/test';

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
    await expect(button).toHaveCSS('background-color', theme === 'dark' ? 'rgb(198, 55, 50)' : 'rgb(184, 43, 40)');
    await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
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
