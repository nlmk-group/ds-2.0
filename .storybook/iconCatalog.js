import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('../src/components/Icon/IconsDirectory/', import.meta.url));
const entry = path.join(directory, 'index.ts');
const names = path.join(directory, 'unionType.ts');

// Live-редактору нужны все имена для пользовательского кода, но не все SVG.
// Только в Storybook заменяем статические реэкспорты обёртками над штатным загрузчиком Icon.
export const iconCatalog = {
  name: 'storybook-icon-catalog',
  enforce: 'pre',
  load(id) {
    if (id !== entry) return;
    this.addWatchFile(names);
    const exports = Array.from(readFileSync(names, 'utf8').matchAll(/'(Icon\w+\d{2})'/g), ([, name]) =>
      `export const ${name} = props => renderIcon('${name}', props);`
    );
    return `
      import { createElement, Suspense } from 'react';
      import { getIcon } from '../getIcon';
      const renderIcon = (name, props) => {
        const size = Number(name.slice(-2));
        const fallback = createElement('span', {
          'aria-hidden': true,
          style: { display: 'inline-block', width: size, height: size }
        });
        return createElement(Suspense, { fallback }, createElement(getIcon(name), props));
      };
      ${exports.join('\n')}
    `;
  }
};

// Динамические иконки загружаются по одной, а не общим файлом всего каталога.
export function iconChunk(id, { getModuleInfo }) {
  if (!id.startsWith(directory) || !id.endsWith('.tsx') || getModuleInfo(id).importers.length) return;
  // На файловых системах без учёта регистра Vite preview читает каталог для каждого
  // запроса. Не добавляем тысячи файлов в общую папку assets.
  const name = path.basename(path.dirname(id)) + path.basename(id, '.tsx');
  return `glyphs/${name[0].toLowerCase()}/glyph-${name}`;
}

// В режиме разработки Vite обходит все реэкспорты @components/index без tree shaking.
// Перенаправляем только прямые импорты SVG из компонентов на те же ленивые обёртки.
// Импорты самого loaders.ts должны остаться динамическими.
export const devIcons = {
  name: 'storybook-dev-icons',
  apply: 'serve',
  enforce: 'pre',
  transform(source, id) {
    if (!id.endsWith('.tsx') || !source.includes('@components/Icon/IconsDirectory/')) return;
    const direct = /^import (\w+) from ['"]@components\/Icon\/IconsDirectory\/\w+\/(\w+)\/(\d+)['"];?$/gm;
    const code = source.replace(direct, (_, local, name, size) =>
      `import { Icon${name}${size} as ${local} } from '@components/Icon/IconsDirectory';`
    );
    if (code !== source) return { code, map: null };
  }
};
