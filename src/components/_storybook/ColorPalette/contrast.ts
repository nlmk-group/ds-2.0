/** Контраст WCAG для sRGB с учётом прозрачности на заданном фоне. */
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
