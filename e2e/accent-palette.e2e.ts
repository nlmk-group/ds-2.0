import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

const story = (id: string, accent = false, args?: string) =>
  `/iframe.html?id=${id}&viewMode=story${accent ? '&globals=colorPalette:accent' : ''}${args ? `&args=${args}` : ''}`;

for (const theme of ['light', 'dark'] as const) {
  test(`CSS-палитра работает без inline-переменных и data-ds-theme не затирает data-theme · ${theme}`, async ({
    page
  }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(story('components-button-stories--button-default', false, 'color:brand;variant:secondary'));
    const button = page.locator('[data-ui-button]');
    await expect(button).toBeVisible();

    await page.evaluate(() => {
      document.documentElement.classList.add('accent-palette');
    });
    const probe = await button.evaluate(element => ({
      inlineToken: document.documentElement.style.getPropertyValue('--brand-sapphire-60'),
      computedToken: getComputedStyle(element).getPropertyValue('--brand-sapphire-60').trim()
    }));
    expect(probe.inlineToken).toBe('');
    expect(probe.computedToken).toBe(theme === 'dark' ? '#619EFF' : '#1952B6');
    await expect(button).toHaveCSS('background-color', theme === 'dark' ? 'rgb(40, 61, 97)' : 'rgb(170, 198, 246)');

    if (theme === 'light') {
      await page.evaluate(() => {
        document.documentElement.dataset.theme = 'mes-theme-light';
        document.documentElement.dataset.dsTheme = 'dark';
      });
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'mes-theme-light');
      await expect(button).toHaveCSS('background-color', 'rgb(40, 61, 97)');
    }
  });

  test(`Обычная палитра сохраняет исходные цвета Button, Alert и Checkbox · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });

    await page.goto(story('components-button-stories--button-default'));
    const button = page.getByRole('button', { name: 'Сохранить' });
    await expect(button).toBeVisible();
    await expect(button).toHaveCSS('background-color', await tokenColor(button, '--brand-sapphire-50'));
    expect(
      await button.evaluate(el => getComputedStyle(el).getPropertyValue('--ds-accent-button-brand-primary-hover-background'))
    ).toBe('');

    await page.goto(story('components-alert-stories--alert-default', false, 'severity:error;showCloseButton:true'));
    const alert = page.locator('[data-ui-alert-container]');
    await expect(alert.getByText('Alert по умолчанию')).toHaveCSS('color', await tokenColor(alert, '--spectrum-red-60'));

    await page.goto(story('components-checkbox-stories--checkbox-default'));
    const checkbox = page.getByRole('checkbox');
    await expect(checkbox).toHaveCSS('border-top-color', await tokenColor(checkbox, '--steel-60'));
  });

  test(`Акцентная палитра обеспечивает контраст Alert, Status и Table · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });

    for (const severity of ['success', 'error', 'warning', 'info'] as const) {
      await page.goto(
        story('components-alert-stories--alert-default', true, `severity:${severity};showCloseButton:true`)
      );
      const alert = page.locator('[data-ui-alert-container]');
      await expect(alert).toBeVisible();
      const bg = await luminance(alert, 'backgroundColor');
      expect(contrast(await luminance(alert.getByText('Alert по умолчанию'), 'color'), bg), `Alert ${severity} text`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(await luminance(alert.locator('[data-ui-alert-title] svg path').first(), 'fill'), bg), `Alert ${severity} icon`).toBeGreaterThanOrEqual(3);
      expect(contrast(await luminance(alert.locator('[data-ui-alert-close-button] svg path').first(), 'fill'), bg), `Alert ${severity} close`).toBeGreaterThanOrEqual(3);
    }

    await page.goto(story('components-status-stories--status-colors', true));
    for (const label of ['In progress', 'Published', 'Pinned', 'Cancelled']) {
      const status = page.locator('[data-ui-status]').filter({ has: page.getByText(label, { exact: true }) }).first();
      await expect(status.locator('svg')).toHaveCount(1);
      const icon = status.locator('svg path').first();
      expect(contrast(await luminance(icon, 'fill'), await luminance(status, 'backgroundColor')), `Status ${label}`).toBeGreaterThanOrEqual(3);
    }

    await page.goto(story('table-stories--cell-states', true));
    const table = page.getByRole('table', { name: 'Состояния ячеек' });
    for (const state of ['Обычная', 'Выбрана', 'Активна']) {
      const row = table.getByRole('row').filter({ has: page.getByText(state, { exact: true }) });
      const warningCell = row.getByRole('cell').nth(3);
      const text = warningCell.getByText('128', { exact: true });
      await expect(text).toBeVisible();
      expect(
        contrast(await luminance(text, 'color'), await luminance(warningCell, 'backgroundColor')),
        `Table warning ${state}`
      ).toBeGreaterThanOrEqual(4.5);
    }

    await page.goto(story('table-stories--sortable-table', true));
    const staticHeader = page.getByRole('columnheader', { name: 'Статус', exact: true });
    await expect(staticHeader).toHaveAttribute('data-ui-table-static-heading', 'true');
    const staticLabel = staticHeader.getByText('Статус', { exact: true });
    expect(
      contrast(await luminance(staticLabel, 'color'), await luminance(staticHeader, 'backgroundColor')),
      'Static table header'
    ).toBeGreaterThanOrEqual(4.5);

    await page.goto(story('table-stories--filterable-table', true));
    const ordered = page
      .getByRole('table', { name: 'Остатки на складе' })
      .locator('[data-ui-status]')
      .filter({ hasText: 'Под заказ' });
    await expect(ordered.locator('svg')).toHaveCount(1);
    expect(
      contrast(
        await luminance(ordered.locator('svg path').first(), 'fill'),
        await luminance(ordered, 'backgroundColor')
      ),
      'Table status icon'
    ).toBeGreaterThanOrEqual(3);

    await page.goto(story('components-avatar-stories--default-avatars-with-sizes', true));
    const avatar = page.locator('[data-ui-avatar]').first();
    const overlay = avatar.locator('[data-ui-avatar-xxxl-overlay]');
    await avatar.hover();
    await expect(overlay).toHaveCSS('opacity', '1');
    const overlayAlpha = await overlay.evaluate(element => {
      const value = getComputedStyle(element).backgroundColor;
      const match = value.match(/rgba\([^)]*,\s*([0-9.]+)\)|\/\s*([0-9.]+)\)/);
      return match ? Number(match[1] ?? match[2]) : 1;
    });
    expect(overlayAlpha, 'Avatar hover overlay stays translucent').toBeLessThan(0.95);
    expect(overlayAlpha, 'Avatar hover overlay remains visible').toBeGreaterThan(0.5);
  });
}
