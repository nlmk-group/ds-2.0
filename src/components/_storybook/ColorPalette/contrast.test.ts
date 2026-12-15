import { readFileSync } from 'fs';

import { accessibleColor, composite, contrastRatio, highContrastColor } from './contrast';

describe('WCAG palette contrast', () => {
  it.each([
    ['light', '#FFFFFF'],
    ['dark', '#1C2633']
  ])('all displayed %s theme colors meet AAA with a safety margin', (theme, background) => {
    const css = readFileSync(`public/css/tokens/${theme}-tokens.css`, 'utf8');
    const tokens = Object.fromEntries(
      Array.from(css.matchAll(/--([\w-]+):\s*(#[\da-f]{6}(?:[\da-f]{2})?)\s*;/gi), match => [match[1], match[2]])
    );
    const page = readFileSync('src/components/_storybook/ColorPalette/index.tsx', 'utf8');
    const names = Array.from(
      page.matchAll(/var\(--((?:spectrum|steel|brand|unique|mnemo)-[\w-]+)\)/g),
      match => match[1]
    );
    expect(names.length).toBe(105);
    const groups = new Map<string, string[]>();
    names.forEach(name => {
      const group = name.replace(/-[^-]+$/, '');
      groups.set(group, [...(groups.get(group) ?? []), name]);
    });
    groups.forEach(group => {
      let previous = 0;
      group.forEach((name, index) => {
        expect(tokens[name]).toBeDefined();
        const color = highContrastColor(tokens[name], background, index, group.length);
        const ratio = contrastRatio(color, background);
        expect(color).toMatch(/^#[\dA-F]{6}$/);
        expect(ratio).toBeGreaterThanOrEqual(7.3);
        expect(ratio).toBeGreaterThan(previous);
        previous = ratio;
      });
    });
  });

  it('matches the reference black/white contrast and identical colors', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBe(21);
    expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBe(1);
  });

  it('composites transparent colors against their actual background', () => {
    expect(composite('#00000000', '#FFFFFF')).toBe('#FFFFFF');
    expect(composite('#00000080', '#FFFFFF')).toBe('#7F7F7F');
  });

  it('preserves colors that already pass', () => {
    expect(accessibleColor('#123456', '#FFFFFF')).toBe('#123456');
  });

  it('checks rounded HEX values without rounding up a failing ratio', () => {
    expect(contrastRatio('#777777', '#FFFFFF')).toBeLessThan(4.5);
    expect(contrastRatio(accessibleColor('#777777', '#FFFFFF'), '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['#FFFFFF', '#1C2633'])('adapts colors to AA on %s', background => {
    for (const source of ['#FFD3D8', '#FFFF00', '#000000', '#FFFFFF', '#00FF00', '#34567880']) {
      expect(contrastRatio(accessibleColor(source, background), background)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
