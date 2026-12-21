import { readFileSync } from 'node:fs';

import { composite, contrastRatio } from '../../_storybook/ColorPalette/contrast';
import { getPreviewPaletteTokens } from './accentPalette';

const pairs = [
  ...['background', 'header', 'hover', 'selected', 'selected-hover'].map(state => [
    '--unique-white',
    `--ds-accent-sidebar-${state}`
  ]),
  ['--ds-accent-sidebar-disabled', '--ds-accent-sidebar-disabled-background'],
  ['--foreground-accent', '--steel-10'],
  ['--foreground-accent', '--unique-background'],
  ['--unique-white', '--calendar-selected-hover'],
  ['--steel-90', '--segment-active-bg'],
  ['--steel-90', '--segment-hover-bg'],
  ['--table-warning-text', '--spectrum-yellow-20'],
  ...['error', 'warning', 'success'].flatMap(state => [
    [`--ds-accent-status-${state}-text`, '--steel-10'],
    [`--ds-accent-status-${state}-text`, '--unique-background']
  ]),
  ['--ds-accent-button-success-primary-color', '--ds-accent-button-success-primary-background'],
  ['--ds-accent-button-success-primary-color', '--ds-accent-button-success-primary-hover-background'],
  ['--ds-accent-button-success-primary-color', '--ds-accent-button-success-primary-active-background'],
  ['--ds-accent-button-brand-secondary-color', '--ds-accent-button-brand-secondary-background'],
  ['--ds-accent-button-brand-secondary-hover-color', '--ds-accent-button-brand-secondary-hover-background'],
  ['--ds-accent-button-brand-secondary-active-color', '--ds-accent-button-brand-secondary-active-background'],
  ['--ds-accent-button-brand-secondary-badge-color', '--ds-accent-button-brand-secondary-badge-background'],
  ['--ds-accent-button-grey-primary-hover-color', '--ds-accent-button-grey-primary-background'],
  ['--ds-accent-button-grey-primary-hover-color', '--ds-accent-button-grey-primary-hover-background'],
  ['--ds-accent-button-warning-primary-color', '--spectrum-yellow-50'],
  ['--ds-accent-button-warning-primary-badge-color', '--ds-accent-button-warning-primary-badge-background'],
  ['--ds-accent-button-warning-secondary-color', '--spectrum-yellow-20'],
  ['--ds-accent-button-warning-secondary-color', '--spectrum-yellow-10'],
  ['--ds-accent-button-warning-secondary-color', '--ds-accent-button-warning-secondary-active-background'],
  ['--ds-accent-button-warning-secondary-badge-color', '--ds-accent-button-warning-secondary-badge-background'],
  ['--ds-accent-toggle-button-badge-color', '--ds-accent-toggle-button-badge-background'],
  ['--ds-accent-pagination-selected-color', '--steel-50'],
  ['--ds-accent-pagination-selected-color', '--steel-30'],
  ['--ds-accent-filter-tip-active-icon-color', '--spectrum-sky-20'],
  ['--ds-accent-filter-tip-active-icon-color', '--spectrum-sky-10'],
  ['--avatar-placeholder-color', '--steel-50'],
  ['--avatar-placeholder-color', '--steel-40'],
  ['--ds-accent-status-success-solid-text', '--ds-accent-status-success-solid-background'],
  ['--ds-accent-status-error-solid-text', '--spectrum-red-50'],
  ['--ds-accent-status-warning-solid-text', '--spectrum-yellow-50'],
  ['--ds-accent-snackbar-sky-text', '--spectrum-sky-50'],
  ['--snackbar-success-text', '--snackbar-success-bg'],
  ['--ds-accent-badge-grey-text', '--steel-50'],
  ['--ds-accent-badge-warning-text', '--spectrum-yellow-40'],
  ['--ds-accent-tree-drop-color', '--brand-sapphire-20'],
  ['--ds-accent-tree-drop-color', '--brand-sapphire-30']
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

  it('сохраняет контраст границы Input на фоне поля', () => {
    expect(contrastRatio(color('--ds-accent-input-border-color'), color('--steel-10'))).toBeGreaterThanOrEqual(3);
  });

  it('сохраняет контраст номеров и стрелок Pagination при наведении', () => {
    const hover = tokens['--ds-accent-pagination-hover-background']
      ? '--ds-accent-pagination-hover-background'
      : '--steel-30';
    const selected = tokens['--ds-accent-pagination-selected-hover-background']
      ? '--ds-accent-pagination-selected-hover-background'
      : '--steel-30';
    expect(contrastRatio(color('--steel-90'), color(hover))).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color('--steel-80'), color(hover))).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(color('--ds-accent-pagination-selected-color'), color(selected))).toBeGreaterThanOrEqual(4.5);
    if (theme === 'light') {
      expect(color(hover)).not.toBe(color(selected));
      expect(color(selected)).not.toBe(color('--steel-50'));
    }
  });

  it('сохраняет контраст счётчика Success Primary', () => {
    const text = tokens['--ds-accent-button-success-primary-badge-color']
      ? '--ds-accent-button-success-primary-badge-color'
      : '--ds-accent-button-success-primary-color';
    expect(
      contrastRatio(color(text), color('--ds-accent-button-success-primary-badge-background'))
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['10', '20', '30'])('иконка Success Secondary на зелёном фоне %s', step => {
    expect(
      contrastRatio(color('--ds-accent-button-success-secondary-icon-color'), color(`--spectrum-green-${step}`))
    ).toBeGreaterThanOrEqual(3);
  });

  it('отделяет шапку и меню Sidebar от фона страницы и поверхности карточки', () => {
    const colors = [
      '--unique-background',
      '--steel-10',
      '--ds-accent-sidebar-header',
      '--ds-accent-sidebar-background'
    ];
    expect(new Set(colors.map(color)).size).toBe(colors.length);
  });

  it('учитывает прозрачность названия компании в мобильном меню', () => {
    const alpha = Math.round(Number(tokens['--ds-accent-sidebar-company-opacity']) * 255)
      .toString(16)
      .padStart(2, '0');
    expect(contrastRatio(color('--unique-white') + alpha, color('--ds-accent-sidebar-header'))).toBeGreaterThanOrEqual(
      4.5
    );
  });

  it('учитывает прозрачность оверлея Avatar и контраст иконки на нём', () => {
    const match = tokens['--ds-accent-avatar-overlay-background'].match(
      /^color-mix\(in srgb,\s*var\((--[\w-]+)\)\s+(\d+)%,\s*transparent\)$/
    );
    expect(match).not.toBeNull();
    const [, baseToken, percent] = match!;
    const alpha = Math.round((Number(percent) / 100) * 255)
      .toString(16)
      .padStart(2, '0');
    // Белая фотография даёт минимальный контраст белой камеры.
    const overlay = composite(color(baseToken) + alpha, color('--unique-white'));
    expect(contrastRatio(color('--ds-accent-avatar-overlay-color'), overlay)).toBeGreaterThanOrEqual(3);
  });

  it('сохраняет разделение бейджа ToggleButtonGroup на активном и групповом фоне', () => {
    const badgeBackground = color('--ds-accent-toggle-button-badge-background');
    expect(
      contrastRatio(badgeBackground, color('--ds-accent-button-brand-secondary-background'))
    ).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(badgeBackground, color('--steel-10'))).toBeGreaterThanOrEqual(3);
  });
});
