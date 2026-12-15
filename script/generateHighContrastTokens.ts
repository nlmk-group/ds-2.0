import { writeFileSync } from 'node:fs';

import { getPreviewPaletteTokens } from '../src/components/Theme/palettes/highContrastPalette';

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
  '/* Создано командой yarn token:high-contrast. Не редактировать вручную. */',
  block(['.high-contrast-palette', '.high-contrast-palette .light-theme-wrapper'], false),
  block(
    [
      '.dark-theme-wrapper .high-contrast-palette',
      '.dark-theme-wrapper.high-contrast-palette',
      '.high-contrast-palette .dark-theme-wrapper',
      '[data-theme="dark-theme"] .high-contrast-palette',
      '[data-theme="dark-theme"].high-contrast-palette'
    ],
    true
  )
].join('\n\n');

writeFileSync(new URL('../public/css/tokens/high-contrast-tokens.css', import.meta.url), `${css}\n`);
