import { mixBrandColor } from './brandColors';

/** WCAG 2.2 relative luminance for sRGB. Alpha is composited against the tested background. */
const channels = (hex: string) => [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16));

export const composite = (hex: string, background: string): string => {
  const alpha = hex.length === 9 ? parseInt(hex.slice(7, 9), 16) / 255 : 1;
  const bg = channels(background);
  return toHex(channels(hex).map((channel, index) => channel * alpha + bg[index] * (1 - alpha)));
};

const toHex = (rgb: number[]) =>
  `#${rgb.map(value => Math.round(value).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

const luminance = (hex: string) => {
  const rgb = channels(hex).map(value => {
    const srgb = value / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
};

export const contrastRatio = (foreground: string, background: string): number => {
  const a = luminance(composite(foreground, background));
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

/** Mix toward black/white only as far as necessary; verify the rounded, displayed HEX. */
export const accessibleColor = (source: string, background: string): string => {
  const opaque = composite(source, background);
  if (contrastRatio(opaque, background) >= 4.5) return opaque;
  const target = contrastRatio('#000000', background) > contrastRatio('#FFFFFF', background) ? 0 : 255;
  const rgb = channels(opaque);
  for (let step = 1; step <= 1000; step++) {
    const candidate = toHex(rgb.map(value => value + ((target - value) * step) / 1000));
    if (contrastRatio(candidate, background) >= 4.5) return candidate;
  }
  return toHex([target, target, target]);
};

/** Tonal steps only along white → source → black (reversed on dark surfaces). No hue/saturation generation. */
export const highContrastColor = (source: string, background: string, index: number, count: number): string => {
  const opaque = composite(source, background);
  const targetRatio = 7.3 + (4 * index) / Math.max(1, count - 1);
  const darkBackground = contrastRatio('#FFFFFF', background) > contrastRatio('#000000', background);
  const start = darkBackground ? '#000000' : '#FFFFFF';
  const end = darkBackground ? '#FFFFFF' : '#000000';
  for (let step = 0; step <= 2000; step++) {
    const candidate =
      step <= 1000 ? mixBrandColor(start, opaque, step / 1000) : mixBrandColor(opaque, end, (step - 1000) / 1000);
    if (contrastRatio(candidate, background) >= targetRatio) return candidate;
  }
  throw new Error(`Невозможно достичь контраста ${targetRatio}:1 на ${background}`);
};
