import { expect, test } from '@playwright/test';

import { contrast, luminance, tokenColor } from './contrast';

const story = (id: string, accent = false, args?: string) =>
  `/iframe.html?id=${id}&viewMode=story&globals=colorPalette:${accent ? 'accent' : 'default'}${args ? `&args=${args}` : ''}`;

for (const theme of ['light', 'dark'] as const) {
  test(`Шапка и меню Sidebar отделены от фона «Журнала смены» · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto('/iframe.html?id=components-sidebar-info--docs&viewMode=docs&globals=colorPalette:accent');
    const preview = page.locator('.preview-container').first();
    await preview.scrollIntoViewIfNeeded();
    const menu = preview.locator('[data-ui-sidebar-menu]');
    const company = menu.getByText('Рабочее место мастера');
    await expect(company).toBeVisible();
    const surfaces = await Promise.all([
      luminance(preview, 'surface'),
      luminance(company, 'surface'),
      luminance(menu, 'surface')
    ]);
    expect(new Set(surfaces).size).toBe(3);
    await expect(menu).toHaveCSS('box-shadow', 'none');
  });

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
    const message = alert.getByText('Alert по умолчанию');
    await expect(message).toHaveCSS('color', await tokenColor(alert, '--foreground-error'));
    await expect(alert.locator('[data-ui-alert-title] svg path').first()).toHaveCSS('fill', await tokenColor(alert, '--foreground-error'));
    expect(contrast(await luminance(message, 'color'), await luminance(alert, 'backgroundColor'))).toBeGreaterThanOrEqual(4.5);

    await page.goto(story('components-checkbox-stories--checkbox-default'));
    const checkbox = page.getByRole('checkbox');
    await expect(checkbox).toHaveCSS('border-top-color', await tokenColor(checkbox, '--steel-60'));
  });

  for (const accent of [false, true]) {
    test(`Контраст Link и Badge на фоне Card · ${theme} · ${accent ? 'акцентная' : 'для цехов'}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(story('components-card-stories--card-default', accent, 'indicatorStatus:default'));
      const card = page.locator('[data-ui-card]').first();
      await expect(card).toHaveCSS('border-top-width', '0px');
      const background = await luminance(card, 'backgroundColor');
      await page.goto(story('components-link-stories--default-link', accent));
      const link = page.locator('[data-ui-link]');
      await expect(link).toHaveCSS('text-decoration-line', 'underline');
      expect(contrast(await luminance(link, 'color'), background)).toBeGreaterThanOrEqual(4.5);

      for (const color of ['warning', 'success', 'brand', 'grey']) {
        const outline = color === 'brand' || color === 'grey';
        const args = `color:${color};variant:${outline ? 'outline' : 'solid'};size:l`;
        await page.goto(story('components-badge-stories--badge-default', accent, args));
        const badge = page.locator('[data-ui-badge]');
        if (outline) {
          await expect(badge).toHaveCSS('outline-style', 'solid');
          expect(contrast(await luminance(badge, 'outlineColor'), background), color).toBeGreaterThanOrEqual(3);
        } else {
          const text = await luminance(badge.locator('[data-ui-badge-content]'), 'color');
          expect(contrast(text, await luminance(badge, 'backgroundColor')), color).toBeGreaterThanOrEqual(4.5);
        }
      }
    });
  }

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
  });

  test(`Камера Avatar доступна только для смены фото · ${theme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(story('components-avatar-stories--default-avatars-with-sizes', true));
    await expect(page.locator('[data-ui-avatar]').first()).toBeVisible();
    await expect(page.locator('[data-ui-avatar-xxxl-overlay]')).toHaveCount(0);
    await page.goto(story('components-avatar-stories--avatar-editable', true));
    const avatar = page.locator('[data-ui-avatar]').first();
    const overlay = avatar.locator('[data-ui-avatar-xxxl-overlay]');
    await expect(avatar.locator('img')).toBeVisible();
    await avatar.hover();
    await expect(overlay).toHaveCSS('opacity', '1');
    await expect(overlay.locator('path').first()).toHaveCSS('fill', await tokenColor(overlay, '--unique-white'));
    await overlay.focus();
    await page.mouse.move(0, 0);
    await expect(overlay).toHaveCSS('opacity', '1');
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), overlay.press('Enter')]);
    await chooser.setFiles('public/img/avatar_mock.png');
    await expect(avatar.locator('img')).toHaveAttribute('src', /^blob:/);
    const overlayAlpha = await overlay.evaluate(element => {
      const value = getComputedStyle(element).backgroundColor;
      const match = value.match(/rgba\([^)]*,\s*([0-9.]+)\)|\/\s*([0-9.]+)\)/);
      return match ? Number(match[1] ?? match[2]) : 1;
    });
    expect(overlayAlpha, 'Avatar hover overlay stays translucent').toBeLessThan(0.95);
    expect(overlayAlpha, 'Avatar hover overlay remains visible').toBeGreaterThan(0.5);
  });
}
