import { readFileSync } from 'fs';
import { resolve } from 'path';

import { getFigmaPaletteTokens, getPreviewPaletteTokens } from './accentPalette';

describe('CSS акцентной палитры', () => {
  const css = readFileSync(resolve(process.cwd(), 'public/css/tokens/accent-tokens.css'), 'utf8');
  const blocks = Array.from(css.matchAll(/\{([^}]+)\}/g)).map(match =>
    Object.fromEntries(Array.from(match[1].matchAll(/(--[\w-]+):\s*([^;]+);/g), item => [item[1], item[2]]))
  );

  it.each([false, true])('совпадает с источником страницы «Цвета», dark=%s', dark => {
    const resets = Object.fromEntries(Object.keys(getPreviewPaletteTokens(!dark)).map(name => [name, 'initial']));
    expect(blocks[dark ? 1 : 0]).toEqual({ ...resets, ...getPreviewPaletteTokens(dark) });
  });

  it.each(['light', 'dark'])('определяет все цветовые роли темы %s', theme => {
    const base = readFileSync(resolve(process.cwd(), `public/css/tokens/${theme}-tokens.css`), 'utf8');
    const names = Array.from(base.matchAll(/(--[\w-]+):/g), match => match[1]);
    const tokens = getPreviewPaletteTokens(theme === 'dark');
    expect(names.filter(name => !tokens[name])).toEqual([]);
  });

  it('изолирована от обычной палитры и поддерживает переключение тёмной темы', () => {
    expect(css).not.toContain(':root');
    expect(css).toContain('.dark-theme-wrapper.accent-palette');
    expect(css).toContain('html[data-theme="dark-theme"].accent-palette');
    expect(css).toContain('[data-ds-theme="dark"].accent-palette');
  });

  it.each([false, true])('содержит базовые цвета и роли компонентов, dark=%s', dark => {
    const tokens = getPreviewPaletteTokens(dark);
    expect(tokens['--spectrum-red-10']).toBe(getFigmaPaletteTokens(dark)['--spectrum-red-10']);
    [
      '--ds-accent-alert-error-content-color',
      '--ds-accent-button-error-primary-color',
      '--ds-accent-button-error-secondary-icon-color',
      '--ds-accent-button-warning-primary-badge-background',
      '--ds-accent-button-warning-primary-badge-color',
      '--ds-accent-checkbox-brand-border',
      '--ds-accent-filter-icon-color',
      '--ds-accent-option-selected-background',
      '--ds-accent-checkbox-brand-mark',
      '--ds-accent-snackbar-sky-text',
      '--ds-accent-toggle-button-badge-color'
    ].forEach(name => {
      expect(tokens[name]).toBeDefined();
    });
  });
});
