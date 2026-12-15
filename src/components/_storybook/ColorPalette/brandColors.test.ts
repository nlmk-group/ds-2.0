import { brandColors, brandPairs, brandVariables, mixBrandColor } from './brandColors';
import { contrastRatio } from './contrast';

describe('brand-book anchors', () => {
  it('keeps all seven reference HEX values unchanged', () => {
    expect(Object.values(brandColors).map(color => color.hex)).toEqual([
      '#2C2855',
      '#003399',
      '#90A2B7',
      '#FF6600',
      '#039CFD',
      '#FFFFFF',
      '#000000'
    ]);
  });

  it.each([false, true])('anchors high-contrast theme dark=%s to Sapphire and Royal Blue', dark => {
    const variables = brandVariables(true, dark);
    expect(variables['--brand-sapphire-50']).toBe('#003399');
    expect(variables['--brand-jeans-10']).toBe('#2C2855');
    expect(Object.keys(variables).some(key => key.startsWith('--spectrum-'))).toBe(false);
  });

  it('only mixes the source with the specified endpoint', () => {
    expect(mixBrandColor('#003399', '#FFFFFF', 0)).toBe('#003399');
    expect(mixBrandColor('#003399', '#FFFFFF', 1)).toBe('#FFFFFF');
    expect(mixBrandColor('#003399', '#000000', 1)).toBe('#000000');
  });

  it.each(brandPairs)('$role pair passes normal-text AA', pair => {
    expect(contrastRatio(pair.foreground, pair.background)).toBeGreaterThanOrEqual(4.5);
  });
});
