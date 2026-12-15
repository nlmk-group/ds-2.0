import { composite, contrastRatio } from './contrast';

describe('WCAG palette contrast', () => {
  it('matches the reference black/white contrast and identical colors', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBe(21);
    expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBe(1);
  });

  it('composites transparent colors against their actual background', () => {
    expect(composite('#00000000', '#FFFFFF')).toBe('#FFFFFF');
    expect(composite('#00000080', '#FFFFFF')).toBe('#7F7F7F');
  });

  it('не округляет недостаточный контраст до 4,5', () => {
    expect(contrastRatio('#777777', '#FFFFFF')).toBeLessThan(4.5);
  });
});
