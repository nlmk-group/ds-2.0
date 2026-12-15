import { readFileSync } from 'fs';
import { resolve } from 'path';

import { getFigmaPaletteTokens, getPreviewPaletteTokens } from './highContrastPalette';

describe('CSS высококонтрастной палитры', () => {
  const css = readFileSync(resolve(process.cwd(), 'public/css/tokens/high-contrast-tokens.css'), 'utf8');
  const blocks = Array.from(css.matchAll(/\{([^}]+)\}/g)).map(match =>
    Object.fromEntries(Array.from(match[1].matchAll(/(--[\w-]+):\s*([^;]+);/g), item => [item[1], item[2]]))
  );

  it.each([false, true])('совпадает с источником страницы «Цвета», dark=%s', dark => {
    const resets = Object.fromEntries(Object.keys(getPreviewPaletteTokens(!dark)).map(name => [name, 'initial']));
    expect(blocks[dark ? 1 : 0]).toEqual({ ...resets, ...getPreviewPaletteTokens(dark) });
  });

  it('изолирована от обычной палитры и поддерживает переключение тёмной темы', () => {
    expect(css).not.toContain(':root');
    expect(css).toContain('.dark-theme-wrapper.high-contrast-palette');
    expect(css).toContain('[data-theme="dark-theme"].high-contrast-palette');
  });

  it.each([false, true])('содержит базовые цвета и роли компонентов, dark=%s', dark => {
    const tokens = getPreviewPaletteTokens(dark);
    expect(tokens['--spectrum-red-10']).toBe(getFigmaPaletteTokens(dark)['--spectrum-red-10']);
    [
      '--alert-error-content-color',
      '--button-error-primary-color',
      '--button-error-secondary-icon-color',
      '--button-warning-primary-badge-background',
      '--button-warning-primary-badge-color',
      '--checkbox-brand-border',
      '--filter-icon-color',
      '--option-selected-background',
      '--checkbox-brand-mark',
      '--snackbar-sky-text',
      '--toggle-button-badge-color'
    ].forEach(name => {
      expect(tokens[name]).toBeDefined();
    });
  });
});
