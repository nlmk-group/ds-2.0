import { expect, type Page, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

interface Entry {
  id: string;
  title: string;
  type: string;
}

const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, Entry>;
};
const groups = new Map<string, Entry[]>();
for (const entry of Object.values(entries)) {
  if (entry.type !== 'story') continue;
  const stories = groups.get(entry.title) ?? [];
  stories.push(entry);
  groups.set(entry.title, stories);
}

// Отслеживаем запросы с начала навигации, включая предзагрузку зависимостей Vite.
function observeIcons(page: Page) {
  const files = new Set<string>();
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (/\/(icons|glyph)-[^/]+\.js$/.test(path)) files.add(path);
  });
  return files;
}

function checkIcons(files: Set<string>, id: string) {
  expect(
    [...files].filter(file => file.includes('/icons-')),
    id
  ).toEqual([]);
  // В каталоге 18 плиток на страницу. Оставляем запас для элементов управления и составных примеров.
  expect(files.size, id).toBeLessThan(64);
}

for (const [group, stories] of groups) {
  test(group, async ({ page, baseURL }) => {
    test.setTimeout(15_000 + 10_000 * stories.length);
    const exceptions: string[] = [];
    const icons = observeIcons(page);
    page.on('pageerror', error => exceptions.push(error.message));
    // Все ресурсы примеров должны быть доступны локально.
    await page.route(/^https?:/, route => {
      return new URL(route.request().url()).origin === baseURL ? route.continue() : route.abort();
    });
    for (const { id } of stories) {
      await test.step(id, async () => {
        icons.clear();
        await page.goto('/iframe.html?viewMode=story&id=' + id, { waitUntil: 'domcontentloaded' });
        await expect(page.locator('body')).toHaveClass(/sb-show-main/);
        await expect(page.locator('#storybook-root > *').first()).toBeAttached();
        await expect(page.locator('#storybook-root [data-sb-skeleton]')).toHaveCount(0);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth))
          .toBeLessThanOrEqual(0);
        checkIcons(icons, id);
        expect(exceptions).toEqual([]);
      });
    }
  });
}

// Проверяем также MDX и автодокументацию, которые не входят в список историй.
const docs = Object.values(entries).filter(entry => entry.type === 'docs');
for (let start = 0; start < docs.length; start += 10) {
  const pages = docs.slice(start, start + 10);
  test(`Документация не загружает весь каталог иконок · ${pages[0].title}`, async ({ page }) => {
    test.setTimeout(15_000 + 10_000 * pages.length);
    const icons = observeIcons(page);
    for (const { id } of pages) {
      await test.step(id, async () => {
        icons.clear();
        await page.goto('/iframe.html?viewMode=docs&id=' + id, { waitUntil: 'domcontentloaded' });
        await expect(page.locator('#storybook-docs .sbdocs-wrapper').first()).toBeVisible();
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        checkIcons(icons, id);
      });
    }
  });
}
