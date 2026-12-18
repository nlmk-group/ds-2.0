import { getFigmaPaletteTokens } from '../src/components/Theme/palettes/accentPalette';
import { storybookDarkTheme, storybookLightTheme } from './storybookTheme';

const accentTheme = (dark: boolean) => {
  const tokens = getFigmaPaletteTokens(dark);
  const base = dark ? storybookDarkTheme : storybookLightTheme;
  const surface = tokens['--steel-10'];
  const text = tokens['--steel-90'];
  const brand = tokens['--brand-sapphire-60'];

  return {
    ...base,
    appBg: surface,
    appContentBg: tokens['--unique-background'],
    appPreviewBg: surface,
    appBorderColor: tokens['--steel-40'],
    barBg: surface,
    barTextColor: tokens['--steel-80'],
    barSelectedColor: brand,
    colorPrimary: brand,
    colorSecondary: dark ? tokens['--brand-sapphire-50'] : brand,
    inputBg: surface,
    inputBorder: tokens['--steel-50'],
    inputTextColor: text,
    textColor: text
  };
};

// Панель Storybook и страницы Docs используют одинаковые цвета в обеих темах.
export const accentThemes = [
  { id: 'light', class: 'light-theme', title: 'Светлая', storybookTheme: accentTheme(false) },
  { id: 'dark', class: 'dark-theme', title: 'Тёмная', storybookTheme: accentTheme(true) }
];

export function managerTheme(dark: boolean, accent: boolean) {
  if (accent) return accentThemes[dark ? 1 : 0].storybookTheme;
  return dark ? storybookDarkTheme : storybookLightTheme;
}
