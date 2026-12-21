import { writeFileSync } from 'node:fs';

import { getPreviewPaletteTokens } from '../src/components/Theme/palettes/accentPalette';

// Генерируем CSS из того же источника, что использует страница «Цвета».
const block = (selectors: string[], dark: boolean) =>
  `${selectors.join(',\n')} {\n${Object.entries({
    // Роли только другой темы не должны наследоваться: initial включает fallback компонента.
    ...Object.fromEntries(Object.keys(getPreviewPaletteTokens(!dark)).map(name => [name, 'initial'])),
    ...getPreviewPaletteTokens(dark)
  })
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')}\n}`;

const css = [
  '/* Создано командой yarn token:accent. Не редактировать вручную. */',
  block(['.accent-palette', '.accent-palette .light-theme-wrapper'], false),
  block(
    [
      '.dark-theme-wrapper .accent-palette',
      '.dark-theme-wrapper.accent-palette',
      '.accent-palette .dark-theme-wrapper',
      '[data-theme="dark-theme"] .accent-palette',
      '[data-theme="dark-theme"].accent-palette',
      // После оптимизации Vite базовая тёмная тема может оказаться ниже акцентной.
      'html[data-theme="dark-theme"].accent-palette',
      '[data-ds-theme="dark"] .accent-palette',
      '[data-ds-theme="dark"].accent-palette'
    ],
    true
  )
].join('\n\n');

writeFileSync(new URL('../public/css/tokens/accent-tokens.css', import.meta.url), `${css}\n`);
