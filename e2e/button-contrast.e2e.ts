import { expect, test } from '@playwright/test';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
type ContrastResult = { violations: { nodes: unknown[] }[]; incomplete: { nodes: unknown[] }[] };
declare global {
  interface Window {
    axe?: { run: (options: object) => Promise<ContrastResult> };
  }
}

for (const theme of ['light', 'dark'] as const) {
  for (const variant of ['primary', 'secondary']) {
    for (const color of ['brand', 'grey', 'ghost', 'error', 'warning', 'success']) {
      test(`${theme} ${variant} ${color}: text and badge contrast`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(
          `/iframe.html?id=components-button-stories--button-default&viewMode=story&globals=colorPalette:accent&args=variant:${variant};color:${color};startBadge:12`
        );
        const button = page.getByRole('button', { name: /Сохранить/ });
        await expect(button).toBeVisible();
        await page.evaluate(async () => {
          for (const weight of [400, 500, 700]) {
            const faces = await document.fonts.load(`${weight} 16px "PT Root UI"`, 'Сохранить');
            if (!faces.length || faces.some(face => face.status !== 'loaded')) throw new Error('PT Root UI missing');
          }
        });
        await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });

        for (const state of ['default', 'hover', 'focus', 'active']) {
          await page.mouse.move(0, 0);
          await button.blur();
          if (state === 'hover' || state === 'active') await button.hover();
          if (state === 'focus') {
            await page.locator('body').evaluate(element => {
              element.tabIndex = -1;
              element.focus();
            });
            await page.keyboard.press('Tab');
            await expect(button).toBeFocused();
          }
          if (state === 'active') await page.mouse.down();
          try {
            // Ждём применения темы, переменных палитры и 100ms переходов цвета.
            await page.waitForTimeout(300);
            const result = await page.evaluate(() => {
              if (!window.axe) throw new Error('axe-core was not loaded');
              return window.axe.run({ runOnly: { type: 'rule', values: ['color-contrast'] } });
            });
            expect(result.violations, state).toEqual([]);
            expect(result.incomplete, state).toEqual([]);
          } finally {
            if (state === 'active') await page.mouse.up();
          }
        }
      });
    }
  }

  test(`${theme}: workshop palette retains original button colors`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(
      '/iframe.html?id=components-button-stories--button-default&viewMode=story&globals=colorPalette:default'
    );
    const button = page.getByRole('button', { name: 'Сохранить' });
    await expect(button).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme', `${theme}-theme`);
    await page.waitForTimeout(300);
    for (const state of ['default', 'hover', 'active']) {
      await page.mouse.move(0, 0);
      if (state !== 'default') await button.hover();
      if (state === 'active') await page.mouse.down();
      try {
        await page.waitForTimeout(200);
        const result = await button.evaluate((element, currentState) => {
          const root = getComputedStyle(document.documentElement);
          const tokens: Record<string, string> = {
            default: '--brand-sapphire-50',
            hover: '--brand-sapphire-40',
            active: '--brand-sapphire-60'
          };
          const token = tokens[currentState];
          const probe = document.createElement('span');
          probe.style.color = root.getPropertyValue(token);
          document.body.append(probe);
          const expected = getComputedStyle(probe).color;
          probe.remove();
          return {
            actual: getComputedStyle(element).backgroundColor,
            expected,
            accentOverride: root.getPropertyValue('--ds-accent-button-brand-primary-hover-background')
          };
        }, state);
        expect(result.actual).toBe(result.expected);
        expect(result.accentOverride).toBe('');
      } finally {
        if (state === 'active') await page.mouse.up();
      }
    }
  });
}
