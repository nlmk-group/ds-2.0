import { brandVariables } from './brandColors';
import { accessibleColor, contrastRatio, highContrastColor } from './contrast';

export const tokenContrastTarget = (key: string): number | null => {
  const step = Number(key.match(/-(\d+)$/)?.[1] ?? 0);
  const chromatic = /^--(?:spectrum-|brand-sapphire-)/.test(key) && step >= 50;
  const neutral = /^--(?:steel|mnemo)-/.test(key) && step >= 70;
  const foreground = key.startsWith('--foreground-') || key === '--unique-bluewhite';
  if (key === '--unique-divider') return 3;
  if (!chromatic && !neutral && !foreground) return null;
  return step >= 60 || foreground ? 7 : 4.5;
};

/** Preserve the original ramps/fills; improve only tokens intended for foregrounds or boundaries. */
export const highContrastVariables = (css: string, dark: boolean): Record<string, string> => {
  const source = Object.fromEntries(
    Array.from(css.matchAll(/--([\w-]+):\s*(#[\da-f]{6}(?:[\da-f]{2})?)\s*;/gi), match => [`--${match[1]}`, match[2]])
  );
  Object.assign(source, brandVariables(true, dark));
  const background = dark ? '#1C2633' : '#FFFFFF';
  return Object.fromEntries(
    Object.entries(source).map(([key, value]) => {
      const minimum = tokenContrastTarget(key);
      if (minimum === null) return [key, value];
      if (contrastRatio(value, background) >= minimum) return [key, value];
      return [key, minimum > 4.5 ? highContrastColor(value, background, 0, 1) : accessibleColor(value, background)];
    })
  );
};
