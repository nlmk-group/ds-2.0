import darkCss from '../../../../public/css/tokens/dark-tokens.css?raw';
import lightCss from '../../../../public/css/tokens/light-tokens.css?raw';
import { highContrastVariables } from './highContrastPalette';

const cache = new Map<boolean, Readonly<Record<string, string>>>();

/** Shared by the swatches and preview, so a full palette is calculated once per theme. */
export const getHighContrastTokens = (dark: boolean): Readonly<Record<string, string>> => {
  const cached = cache.get(dark);
  if (cached) return cached;
  const tokens = Object.freeze(highContrastVariables(dark ? darkCss : lightCss, dark));
  cache.set(dark, tokens);
  return tokens;
};
