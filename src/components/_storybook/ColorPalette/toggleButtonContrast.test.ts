import { getFigmaPaletteTokens } from '../../Theme/palettes/accentPalette';
import { contrastRatio } from './contrast';

const resolveToken = (tokens: Record<string, string>, name: string): string => {
  const value = tokens[name];
  const reference = value?.match(/^var\((--[\w-]+)\)$/);

  return reference ? tokens[reference[1]] : value;
};

describe('ToggleButtonGroup badge contrast in the accent palette', () => {
  it.each([
    {
      theme: 'light',
      dark: false,
      activeSurface: '#AAC6F6',
      groupSurface: '#FFFFFF'
    },
    {
      theme: 'dark',
      dark: true,
      activeSurface: '#283D61',
      groupSurface: '#202833'
    }
  ])('keeps badge text and fills distinct in $theme theme', ({ dark, activeSurface, groupSurface }) => {
    const tokens = getFigmaPaletteTokens(dark);
    const badgeBackground = resolveToken(tokens, '--ds-accent-toggle-button-badge-background');
    const badgeColor = resolveToken(tokens, '--ds-accent-toggle-button-badge-color');

    expect(contrastRatio(badgeColor, badgeBackground)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(badgeBackground, activeSurface)).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(badgeBackground, groupSurface)).toBeGreaterThanOrEqual(3);
  });
});
