import { expect, test } from '@playwright/test';

const components = [
  'Accordion',
  'Autocomplete',
  'Button',
  'ComboBox',
  'DatePicker',
  'Drawer',
  'Header',
  'Input',
  'InputRange',
  'InputSlider',
  'Modal',
  'MultiSelect',
  'OptionItem',
  'SimpleSelect',
  'Tabs',
  'TimePicker'
];

for (const component of components) {
  test(`${component}: render, theme and overflow`, async ({ page, request }, info) => {
    const response = await request.get('/index.json');
    const { entries } = await response.json();
    const stories = Object.values(entries) as { type: string; title: string; id: string }[];
    // OptionItem is documented through its consumers, not a standalone story.
    const storyComponent = component === 'OptionItem' ? 'SimpleSelect' : component;
    const entry = stories.find(entry => entry.type === 'story' && entry.title.split('/')[1] === storyComponent);
    expect(entry, `Story for ${component}`).toBeTruthy();
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`/iframe.html?id=${entry!.id}&viewMode=story`);
    await expect(page.locator('#storybook-root > *').first()).toBeVisible({ timeout: 60000 });
    if (component === 'OptionItem') {
      await page.getByRole('button', { name: 'Открыть список', exact: true }).click();
      await expect(page.getByRole('option').first()).toBeVisible();
    }
    await page.evaluate(() => {
      document.documentElement.setAttribute(
        'data-theme',
        matchMedia('(prefers-color-scheme: dark)').matches ? 'dark-theme' : 'light-theme'
      );
      return document.fonts.ready.then(() => undefined);
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
    await info.attach(`${component}-${info.project.name}`, { body: await page.screenshot(), contentType: 'image/png' });
  });
}
