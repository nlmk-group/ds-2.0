import { expect, Page, test } from '@playwright/test';

const story = (name: string) => {
  const ids: Record<string, string> = {
    'default': 'components-simpleselect-stories--select-default',
    'with-search': 'components-simpleselect-stories--select-with-search',
    'empty-state': 'components-simpleselect-stories--select-empty',
    'loading': 'components-simpleselect-stories--select-loading',
    'multiple': 'components-multiselect-stories--multi-select-default',
    'long-list': 'components-simpleselect-stories--select-long-list',
    'disabled': 'components-simpleselect-stories--select-disabled',
    'read-only': 'components-simpleselect-stories--select-read-only'
  };
  return `/iframe.html?id=${ids[name]}&viewMode=story`;
};

async function open(page: Page, name = 'default') {
  await page.goto(story(name));
  const input = page.getByRole('combobox');
  await expect(input).toBeVisible({ timeout: 60000 });
  await page.getByRole('button', { name: 'Открыть список', exact: true }).click();
  return input;
}

test('selection, reopen, Escape, focus restoration and responsive presentation', async ({ page }, info) => {
  const input = await open(page);
  const mobile = info.project.name === 'mobile';
  if (mobile) {
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
    const box = await page.getByRole('dialog').boundingBox();
    expect(box?.width).toBe(375);
  } else {
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.locator('[data-ui-select-options]')).toBeVisible();
  }
  const option = page.getByRole('option', { name: 'Aluminum', exact: true });
  if (info.project.name !== 'desktop') expect((await option.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  await option.click();
  await expect(input).toHaveValue('Aluminum');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await input.click();
  await expect(page.getByRole('option', { name: 'Aluminum', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toHaveCount(0);
  if (mobile) await expect(input).toBeFocused();
});

test('search, no results, empty and loading', async ({ page }) => {
  await open(page, 'with-search');
  const search = (await page.getByRole('dialog').count())
    ? page.getByRole('combobox', { name: 'Поиск' })
    : page.getByRole('combobox');
  await search.fill('несуществующий материал');
  await expect(page.getByText('Ничего не найдено', { exact: true })).toBeVisible();
  await search.fill('Nickel');
  await expect(page.getByRole('option')).toHaveCount(1);
  await page.getByRole('option').click();
  await open(page, 'empty-state');
  await expect(page.getByText('Ничего не найдено', { exact: true })).toBeVisible();
  await open(page, 'loading');
  await expect(page.getByRole('status', { name: 'Загрузка' })).toBeVisible();
});

test('multi: mobile draft is cancelled or applied, desktop selection is immediate', async ({ page }, info) => {
  const input = await open(page, 'multiple');
  await page.getByRole('option', { name: /Aluminum$/ }).click();
  if (info.project.name === 'mobile') {
    await expect(page.getByText('Выбрано: 1')).toBeVisible();
    await page.getByRole('button', { name: 'Закрыть окно' }).click();
    await expect(input).toHaveValue('');
    await page.getByRole('button', { name: 'Открыть список', exact: true }).click();
    await expect(page.getByText('Выбрано: 0')).toBeVisible();
    await page.getByRole('option', { name: /Nickel$/ }).click();
    await page.getByRole('button', { name: 'Применить' }).click();
    await expect(input).toHaveValue('Nickel');
  } else {
    await page.keyboard.press('Escape');
    await expect(input).toHaveValue('Aluminum');
  }
});

test('long list scrolls without horizontal document overflow', async ({ page }) => {
  await open(page, 'long-list');
  const list = page.getByRole('listbox');
  await expect(list).toBeVisible();
  expect(
    await list.evaluate(el =>
      [el, ...el.querySelectorAll('*')].some(
        node => node.scrollHeight > node.clientHeight && ['auto', 'scroll'].includes(getComputedStyle(node).overflowY)
      )
    )
  ).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('disabled and readonly do not open', async ({ page }) => {
  await page.goto(story('disabled'));
  await expect(page.getByRole('combobox')).toBeDisabled({ timeout: 60000 });
  await page.goto(story('read-only'));
  await page.getByRole('combobox').click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
});

test('viewport changes preserve the confirmed value', async ({ page }) => {
  const input = await open(page);
  await page.getByRole('option', { name: 'Nickel', exact: true }).click();
  for (const width of [375, 768, 1100, 700]) {
    await page.setViewportSize({ width, height: 800 });
    await input.click();
    if (width < 768) await expect(page.getByRole('dialog')).toBeVisible();
    else await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('option', { name: 'Nickel', exact: true })).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Escape');
    await expect(input).toHaveValue('Nickel');
  }
});

test('Storybook global Toolbar preserves value and Args', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Manager toolbar is exercised once on desktop');
  await page.goto('/?path=/story/components-simpleselect-stories--select-with-search');
  const frame = page.frameLocator('#storybook-preview-iframe');
  const input = frame.getByRole('combobox');
  await input.click();
  await frame.getByRole('option', { name: 'Nickel', exact: true }).click();
  for (const device of ['Mobile', 'Tablet', 'Desktop']) {
    await page
      .getByRole('group', { name: 'Preview device' })
      .getByRole('button', { name: device, exact: true })
      .click();
    await input.click();
    if (device === 'Mobile') {
      await expect(frame.getByRole('dialog')).toBeVisible();
      await expect(frame.getByRole('combobox', { name: 'Поиск' })).toBeVisible();
    } else await expect(frame.getByRole('dialog')).toHaveCount(0);
    await expect(frame.getByRole('option', { name: 'Nickel', exact: true })).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Escape');
    await expect(input).toHaveValue('Nickel');
  }
});

test('tablet landscape flip and touch targets', async ({ page }) => {
  await page.setViewportSize({ width: 960, height: 600 });
  await page.goto(story('default'));
  await page.locator('[data-ui-select]').evaluate(el => {
    (el as HTMLElement).style.marginTop = '380px';
  });
  await page.getByRole('combobox').click();
  await expect(page.locator('[data-ui-select-options]')).toHaveAttribute('data-popper-placement', 'top-start');
  expect((await page.getByRole('option').first().boundingBox())!.height).toBeGreaterThanOrEqual(48);
});

test('keyboard selection, focus trap and apply button Enter', async ({ page }, info) => {
  const input = await open(page, 'multiple');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  if (info.project.name === 'mobile') {
    const apply = page.getByRole('button', { name: 'Применить' });
    await apply.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(input).toBeFocused();
  } else await page.keyboard.press('Escape');
  await expect(input).toHaveValue('High-Strength Low-Alloy Steel');
});

test('light and dark themes: fonts, contrast, scrolling and screenshots', async ({ page }, info) => {
  for (const theme of ['light-theme', 'dark-theme']) {
    await open(page, 'long-list');
    await page.evaluate(theme => {
      document.documentElement.dataset.theme = theme;
      document.documentElement.classList.remove('light-theme', 'dark-theme');
      document.documentElement.classList.add(theme);
    }, theme);
    const result = await page.evaluate(async () => {
      const faces = await Promise.all(
        [500, 700].map(weight => document.fonts.load(`${weight} 16px "PT Root UI"`, 'Материал Выбор'))
      );
      const option = document.querySelector('[role="option"]')!;
      const surface =
        document.querySelector('[role="dialog"] > div') || document.querySelector('[data-ui-select-options]')!;
      const rgb = (text: string) => (text.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const luminance = (values: number[]) =>
        values
          .map(v => {
            const s = v / 255;
            return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
          })
          .reduce((sum, x, n) => sum + x * [0.2126, 0.7152, 0.0722][n], 0);
      const fg = luminance(rgb(getComputedStyle(option).color));
      const bg = luminance(rgb(getComputedStyle(surface).backgroundColor));
      return {
        fonts: faces.every(group => group.length > 0 && group.every(f => f.status === 'loaded')),
        contrast: (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05),
        font: getComputedStyle(option).fontFamily
      };
    });
    expect(result.fonts).toBe(true);
    expect(result.font).toContain('PT Root UI');
    expect(result.contrast).toBeGreaterThanOrEqual(4.5);
    await page.screenshot({ path: `test-results/select-${info.project.name}-${theme}.png` });
  }
});
