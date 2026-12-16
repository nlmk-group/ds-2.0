import { readFileSync } from 'node:fs';

import { contrastRatio } from '../../_storybook/ColorPalette/contrast';
import { getPreviewPaletteTokens } from './highContrastPalette';

const pairs = [
  ...['error', 'warning', 'success'].flatMap(state => [
    [`--status-${state}-text`, '--steel-10'],
    [`--status-${state}-text`, '--unique-background']
  ]),
  ['--button-success-primary-color', '--button-success-primary-background'],
  ['--button-success-primary-color', '--button-success-primary-hover-background'],
  ['--button-success-primary-color', '--button-success-primary-active-background'],
  ['--button-warning-secondary-color', '--spectrum-yellow-20'],
  ['--button-warning-secondary-color', '--spectrum-yellow-10'],
  ['--button-warning-secondary-color', '--button-warning-secondary-active-background'],
  ['--button-warning-secondary-badge-color', '--button-warning-secondary-badge-background'],
  ['--pagination-selected-color', '--steel-50'],
  ['--pagination-selected-color', '--steel-30'],
  ['--filter-tip-active-icon-color', '--spectrum-sky-20'],
  ['--filter-tip-active-icon-color', '--spectrum-sky-10'],
  ['--avatar-placeholder-color', '--steel-50'],
  ['--avatar-placeholder-color', '--steel-40'],
  ['--avatar-overlay-color', '--avatar-overlay-background'],
  ['--status-success-solid-text', '--status-success-solid-background'],
  ['--status-error-solid-text', '--spectrum-red-50'],
  ['--status-warning-solid-text', '--spectrum-yellow-50'],
  ['--snackbar-sky-text', '--spectrum-sky-50'],
  ['--badge-grey-text', '--steel-50'],
  ['--badge-warning-text', '--spectrum-yellow-40'],
  ['--tree-drop-color', '--brand-sapphire-20'],
  ['--tree-drop-color', '--brand-sapphire-30']
];

describe.each(['light', 'dark'])('Контраст акцентной палитры · %s', theme => {
  const css = readFileSync(`public/css/tokens/${theme}-tokens.css`, 'utf8');
  const tokens: Record<string, string> = {
    ...Object.fromEntries(Array.from(css.matchAll(/(--[\w-]+):\s*([^;]+);/g), match => [match[1], match[2]])),
    ...getPreviewPaletteTokens(theme === 'dark')
  };

  function color(role: string): string {
    const value = tokens[role];
    const ref = value.match(/^var\((--[\w-]+)\)$/);
    return ref ? color(ref[1]) : value;
  }

  it.each(pairs)('%s на %s', (text, background) => {
    expect(contrastRatio(color(text), color(background))).toBeGreaterThanOrEqual(4.5);
  });

  it('сохраняет контраст номеров и стрелок Pagination при наведении', () => {
    const hover = tokens['--pagination-hover-background'] ? '--pagination-hover-background' : '--steel-30';
    const selected = tokens['--pagination-selected-hover-background']
      ? '--pagination-selected-hover-background'
      : '--steel-30';
    expect(contrastRatio(color('--steel-90'), color(hover))).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color('--steel-80'), color(hover))).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(color('--pagination-selected-color'), color(selected))).toBeGreaterThanOrEqual(4.5);
    if (theme === 'light') {
      expect(color(hover)).not.toBe(color(selected));
      expect(color(selected)).not.toBe(color('--steel-50'));
    }
  });

  it('сохраняет контраст счётчика Success Primary', () => {
    const text = tokens['--button-success-primary-badge-color']
      ? '--button-success-primary-badge-color'
      : '--button-success-primary-color';
    expect(contrastRatio(color(text), color('--button-success-primary-badge-background'))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['10', '20', '30'])('иконка Success Secondary на зелёном фоне %s', step => {
    expect(
      contrastRatio(color('--button-success-secondary-icon-color'), color(`--spectrum-green-${step}`))
    ).toBeGreaterThanOrEqual(3);
  });

  it('учитывает прозрачность названия компании в мобильном меню', () => {
    const alpha = Math.round(Number(tokens['--sidebar-company-opacity']) * 255)
      .toString(16)
      .padStart(2, '0');
    expect(contrastRatio(color('--unique-white') + alpha, color('--brand-jeans-30'))).toBeGreaterThanOrEqual(4.5);
  });
});
