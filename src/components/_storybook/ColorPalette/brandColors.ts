/** Brand-book source: the user's «Цветовая палитра» reference image. Never change these anchors. */
export const brandColors = {
  royalBlue: { name: 'Royal Blue', hex: '#2C2855', role: 'Навигация, заголовки, тёмный текст' },
  sapphireBlue: { name: 'Sapphire Blue', hex: '#003399', role: 'Основные действия, ссылки, выбранное состояние' },
  blueSteel: { name: 'Blue Steel', hex: '#90A2B7', role: 'Нейтральные элементы, границы, вспомогательные поверхности' },
  brightAmber: {
    name: 'Bright Amber',
    hex: '#FF6600',
    role: 'Акцент, привлечение внимания; не основной текст на белом'
  },
  skyBlue: { name: 'Sky Blue', hex: '#039CFD', role: 'Акцент, фокус, информационное выделение' },
  white: { name: 'Белый', hex: '#FFFFFF', role: 'Светлая поверхность, текст на тёмной заливке' },
  black: { name: 'Чёрный', hex: '#000000', role: 'Максимально контрастный текст на светлой заливке' }
} as const;

/** Only a linear mixture with brand white/black: no hue or saturation adjustments. */
export const mixBrandColor = (source: string, target: string, amount: number): string =>
  `#${[1, 3, 5]
    .map(start => {
      const from = parseInt(source.slice(start, start + 2), 16);
      const to = parseInt(target.slice(start, start + 2), 16);
      return Math.round(from + (to - from) * amount)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')
    .toUpperCase()}`;

export const brandVariables = (high: boolean, dark: boolean): Record<string, string> => {
  const { royalBlue, sapphireBlue, blueSteel, brightAmber, skyBlue, white, black } = brandColors;
  const tint = (source: string, amount: number) => mixBrandColor(source, white.hex, amount);
  const shade = (source: string, amount: number) => mixBrandColor(source, black.hex, amount);
  const variables: Record<string, string> = {
    '--brand-royal-blue': royalBlue.hex,
    '--brand-sapphire-blue': sapphireBlue.hex,
    '--brand-blue-steel': blueSteel.hex,
    '--brand-bright-amber': brightAmber.hex,
    '--brand-sky-blue': skyBlue.hex,
    '--brand-jeans-10': royalBlue.hex,
    '--brand-jeans-20': shade(royalBlue.hex, 0.18),
    '--brand-jeans-30': shade(royalBlue.hex, 0.36),
    '--brand-sapphire-10': dark ? shade(sapphireBlue.hex, 0.58) : tint(sapphireBlue.hex, 0.94),
    '--brand-sapphire-20': dark ? shade(sapphireBlue.hex, 0.36) : tint(sapphireBlue.hex, 0.84),
    '--brand-sapphire-30': dark ? shade(sapphireBlue.hex, 0.18) : tint(sapphireBlue.hex, 0.64),
    '--brand-sapphire-40': high ? sapphireBlue.hex : tint(sapphireBlue.hex, 0.2),
    '--brand-sapphire-50': sapphireBlue.hex,
    '--brand-sapphire-60': shade(sapphireBlue.hex, 0.18),
    '--foreground-accent': dark ? skyBlue.hex : sapphireBlue.hex,
    '--unique-bluewhite': dark ? white.hex : sapphireBlue.hex
  };
  if (high) variables['--unique-divider'] = dark ? blueSteel.hex : royalBlue.hex;
  return variables;
};

export const brandPairs = [
  { role: 'Основное действие', background: brandColors.sapphireBlue.hex, foreground: brandColors.white.hex },
  { role: 'Навигация', background: brandColors.royalBlue.hex, foreground: brandColors.white.hex },
  { role: 'Нейтральная заливка', background: brandColors.blueSteel.hex, foreground: brandColors.black.hex },
  { role: 'Янтарный акцент', background: brandColors.brightAmber.hex, foreground: brandColors.black.hex },
  { role: 'Голубой акцент', background: brandColors.skyBlue.hex, foreground: brandColors.black.hex },
  { role: 'Ссылка на светлом фоне', background: brandColors.white.hex, foreground: brandColors.sapphireBlue.hex }
] as const;
