import { readFileSync } from 'fs';

import { contrastRatio } from './contrast';
import { highContrastVariables, tokenContrastTarget } from './highContrastPalette';

describe('every high-contrast shade by its WCAG role', () => {
  it.each([false, true])('checks all shades in dark=%s', dark => {
    const css = readFileSync(`public/css/tokens/${dark ? 'dark' : 'light'}-tokens.css`, 'utf8');
    const background = dark ? '#1C2633' : '#FFFFFF';
    const variables = highContrastVariables(css, dark);
    expect(Object.keys(variables).length).toBeGreaterThan(100);
    Object.entries(variables).forEach(([token, value]) => {
      const minimum = tokenContrastTarget(token);
      if (minimum !== null) expect(contrastRatio(value, background)).toBeGreaterThanOrEqual(minimum);
    });
  });

  it('keeps all 48 original light spectrum fill shades', () => {
    const css = readFileSync('public/css/tokens/light-tokens.css', 'utf8');
    const variables = highContrastVariables(css, false);
    const fills = Array.from(css.matchAll(/--(spectrum-[\w-]+-(?:10|20|30|40)):\s*(#[\da-f]{8})/gi));
    expect(fills).toHaveLength(48);
    for (const match of fills) {
      expect(variables[`--${match[1]}`]).toBe(match[2]);
    }
  });
});
