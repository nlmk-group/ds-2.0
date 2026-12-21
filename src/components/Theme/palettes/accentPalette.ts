/** Цвета страницы «Цвета» — общий источник для CSS-токенов и Storybook.
 * https://www.figma.com/design/DF69j7qbTNVYr6sD2QlVWY/NLMK-Colors?node-id=12304-2
 * Шкалы упорядочены от 10; значения образцов не изменяются ради контраста.
 */
const lightScales: Record<string, string> = {
  'spectrum-red': 'FFDAD5 FEBDB5 FAA096 F58277 EE6157 E53935',
  'spectrum-green': 'D5EFD4 B9DFB8 9DD09C 81C080 63B064 43A047',
  'spectrum-yellow': 'FFF0A3 FFEB92 FEE77F FEE26B FDDD54 FDD835',
  'spectrum-violet': 'EFDAFA DCB8EB C996DB B674CB A250BB 8E24AA',
  'spectrum-salad': 'EDF2CB E4EAB2 DAE297 D1DA7C C9D25C C0CA33',
  'spectrum-tiffany': 'D0F2EF B4E7E3 96DCD8 77D1CC 51C5C0 0ABAB5',
  'spectrum-coffee': 'EFE2DE DDCBC6 CBB5AE BA9F97 A88981 97746B',
  'spectrum-blueberry': 'DCE5FC B8C6ED 95A6DE 7488CD 5569BD 3949AB',
  'spectrum-rose': 'FFD9E2 FBB9C7 F599AC EE7792 E45179 D81B60',
  'spectrum-khaki': 'E3EAD5 CCD6B9 B6C29E A1AE83 8B9B69 77884E',
  'spectrum-sky': 'D1EBFF B2DBFB 92CCF6 71BCF1 4AACEB 039BE5',
  'spectrum-orange': 'FFE3CB FFD3AE FFC290 FFB06F FD9F49 FB8C00',
  'steel': 'FFFFFF F5F6F7 E8EBEE CCD3D9 9BA8B3 738391 4F6272 304454 001729',
  'brand-jeans': '184F8B 0B3461 112542',
  'brand-sapphire': 'E7EFFD AAC6F6 84A9E8 608BD5 3D6FC8 1952B6',
  'mnemo': 'F2F6FB D1DBEC AEBFD9 8EA3C4 6F87AE 546C94 3C5379 273B5B 10223B'
};

const darkScales: Record<string, string> = {
  'spectrum-red': '532622 6E2C27 8A312B A8342F C63732 E53935',
  'spectrum-green': '253C25 2C4F2C 326233 38763A 3E8B40 43A047',
  'spectrum-yellow': '483B00 695700 8C7500 B1950E D6B623 FDD835',
  'spectrum-violet': '341B3B 451E50 562165 68237B 7B2492 8E24AA',
  'spectrum-salad': '353816 4E531D 696F24 858C29 A2AA2E C0CA33',
  'spectrum-tiffany': '1B3C3A 1E5351 206B68 1F8581 199F9B 0ABAB5',
  'spectrum-coffee': '3D3330 4E3F3B 5F4C47 715953 84665F 97746B',
  'spectrum-blueberry': '151B35 1C244A 222D61 2A3679 314092 3949AB',
  'spectrum-rose': '53242F 6C2738 862842 A0274C BC2356 D81B60',
  'spectrum-khaki': '333828 404730 4D5637 5B673F 697746 77884E',
  'spectrum-sky': '1C394C 1F4B68 1F5E86 1D72A4 1686C4 039BE5',
  'spectrum-orange': '4B2E15 6B3F18 8D5219 B06417 D57811 FB8C00',
  'steel': '202833 29333F 343F4D 414E5D 637284 8999AA BBC4CA DDE1E4 F2F3F4',
  'brand-jeans': '62738C 4C586A 3B4756',
  'brand-sapphire': '25334B 283D61 2D4B80 345B9E 396BBF 619EFF',
  'mnemo': '2A394D 3A4D65 4C627F 5E7899 728EB3 8BA5C7 A9BCD6 C7D4E5 EFF4F9'
};

const makeTokens = (scales: Record<string, string>, dark: boolean): Record<string, string> => ({
  ...Object.fromEntries(
    Object.entries(scales).flatMap(([family, colors]) =>
      colors.split(' ').map((hex, index) => [`--${family}-${(index + 1) * 10}`, `#${hex}`])
    )
  ),
  '--unique-background': dark ? '#18202A' : '#F0F2F4',
  '--unique-black': '#111111',
  '--unique-white': '#FFFFFF',
  '--unique-bluewhite': dark ? '#FFFFFF' : '#1952B6',
  '--unique-section': dark ? '#29333F' : '#E5E8EB',
  '--unique-divider': dark ? '#F2F3F43D' : '#00172929',
  '--ds-accent-snackbar-sky-text': '#001729',
  // Роли кнопок применяются только в области высококонтрастной палитры.
  '--ds-accent-button-brand-primary-hover-background': dark
    ? 'var(--brand-sapphire-40)'
    : 'color-mix(in srgb, var(--brand-sapphire-60) 55%, var(--brand-sapphire-50))',
  '--ds-accent-button-brand-primary-active-background': dark ? 'var(--brand-sapphire-30)' : 'var(--brand-sapphire-60)',
  '--ds-accent-button-brand-primary-badge-background': 'var(--brand-sapphire-30)',
  '--ds-accent-button-brand-primary-badge-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-button-brand-secondary-background': dark ? '#283D61' : '#AAC6F6',
  '--ds-accent-button-brand-secondary-hover-background': dark ? '#2D4B80' : '#84A9E8',
  '--ds-accent-button-brand-secondary-active-background': dark ? '#25334B' : '#608BD5',
  '--ds-accent-button-brand-secondary-color': dark ? '#F2F3F4' : '#0B3461',
  '--ds-accent-button-brand-secondary-hover-color': dark ? '#F2F3F4' : '#0B3461',
  '--ds-accent-button-brand-secondary-active-color': dark ? '#F2F3F4' : '#001729',
  '--ds-accent-button-brand-secondary-active-icon-color': dark ? '#619EFF' : '#0B3461',
  '--ds-accent-button-brand-secondary-badge-background': dark ? '#F2F3F4' : '#1952B6',
  '--ds-accent-button-brand-secondary-badge-color': dark ? '#001729' : '#FFFFFF',
  '--ds-accent-button-brand-secondary-active-badge-background': dark ? '#F2F3F4' : '#0B3461',
  '--ds-accent-button-brand-secondary-active-badge-color': dark ? '#001729' : '#FFFFFF',
  '--ds-accent-toggle-button-badge-background': 'var(--brand-sapphire-60)',
  '--ds-accent-toggle-button-badge-color': dark ? 'var(--steel-20)' : 'var(--unique-white)',
  '--ds-accent-button-brand-secondary-icon-color': dark ? '#619EFF' : '#0B3461',
  '--ds-accent-button-ghost-primary-active-color': 'var(--steel-90)',
  '--ds-accent-button-grey-primary-background': 'var(--steel-70)',
  '--ds-accent-button-grey-primary-hover-background': 'var(--steel-80)',
  '--ds-accent-button-grey-primary-hover-color': dark ? 'var(--steel-10)' : 'var(--unique-white)',
  '--ds-accent-button-grey-primary-badge-background': 'var(--steel-80)',
  '--ds-accent-button-grey-primary-hover-badge-background': 'var(--steel-70)',
  '--ds-accent-checkbox-error-border': dark ? 'var(--spectrum-red-60)' : 'var(--foreground-error)',
  '--ds-accent-checkbox-warning-border': 'color-mix(in srgb, var(--foreground-warning) 65%, var(--spectrum-yellow-60))',
  '--ds-accent-checkbox-success-border': 'var(--foreground-success)',
  '--ds-accent-checkbox-brand-mark': dark ? 'var(--steel-10)' : 'var(--unique-white)',
  '--ds-accent-checkbox-warning-mark': dark ? 'var(--steel-10)' : 'var(--steel-90)',
  '--ds-accent-checkbox-success-mark': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-button-grey-secondary-badge-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-button-grey-secondary-active-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-button-warning-secondary-badge-background': dark
    ? 'var(--spectrum-yellow-20)'
    : 'var(--spectrum-yellow-40)',
  '--ds-accent-button-warning-secondary-active-background': dark
    ? 'var(--spectrum-yellow-20)'
    : 'var(--spectrum-yellow-30)',
  '--ds-accent-button-error-primary-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-button-error-primary-active-background': dark ? 'var(--spectrum-red-50)' : 'var(--spectrum-red-30)',
  '--ds-accent-button-warning-primary-color': dark ? 'var(--unique-black)' : 'var(--steel-90)',
  '--ds-accent-button-success-primary-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-button-success-primary-background': dark ? 'var(--spectrum-green-40)' : 'var(--spectrum-green-50)',
  '--ds-accent-button-success-primary-active-background': dark
    ? 'var(--spectrum-green-30)'
    : 'var(--spectrum-green-60)',
  '--ds-accent-button-success-primary-badge-background': dark ? 'var(--spectrum-green-30)' : 'var(--spectrum-green-40)'
});

const lightTokens = makeTokens(lightScales, false);
const darkTokens = makeTokens(darkScales, true);

export const getFigmaPaletteTokens = (dark: boolean): Record<string, string> => (dark ? darkTokens : lightTokens);

/** Роли компонентов; значения шкал образцов Figma выше остаются неизменными. */
export const getPreviewPaletteTokens = (dark: boolean): Record<string, string> => ({
  ...getFigmaPaletteTokens(dark),
  // Подписи и статусы должны сохранять контраст на светлых и тёмных поверхностях.
  '--foreground-accent': dark ? lightTokens['--brand-sapphire-20'] : 'var(--brand-sapphire-60)',
  '--foreground-error': dark ? lightTokens['--spectrum-red-20'] : darkTokens['--spectrum-red-30'],
  '--foreground-success': dark ? lightTokens['--spectrum-green-20'] : darkTokens['--spectrum-green-20'],
  '--foreground-warning': dark ? lightTokens['--spectrum-yellow-20'] : darkTokens['--spectrum-yellow-20'],
  '--calendar-selected-hover': dark ? 'var(--brand-sapphire-40)' : 'var(--brand-sapphire-60)',
  '--segment-active-bg': dark ? 'var(--brand-sapphire-30)' : 'var(--brand-sapphire-20)',
  '--segment-hover-bg': 'var(--steel-30)',
  '--snackbar-success-bg': dark ? 'var(--spectrum-green-60)' : 'var(--spectrum-green-50)',
  '--snackbar-success-text': dark ? 'var(--unique-black)' : 'var(--steel-90)',
  '--snackbar-error-bg': dark
    ? 'var(--spectrum-red-50)'
    : 'color-mix(in srgb, var(--spectrum-red-60) 82%, var(--unique-black))',
  '--ds-accent-status-error-text': 'var(--foreground-error)',
  '--ds-accent-status-success-text': 'var(--foreground-success)',
  '--ds-accent-status-warning-text': 'var(--foreground-warning)',
  '--ds-accent-status-default-solid-icon': dark ? 'var(--brand-sapphire-60)' : 'var(--brand-jeans-20)',
  '--ds-accent-status-error-solid-icon': 'var(--foreground-error)',
  '--ds-accent-status-success-solid-icon': 'var(--foreground-success)',
  '--ds-accent-status-warning-solid-icon': dark ? 'var(--spectrum-yellow-60)' : 'var(--foreground-warning)',
  '--ds-accent-status-success-solid-background': dark ? 'var(--spectrum-green-40)' : 'var(--spectrum-green-50)',
  '--ds-accent-status-success-solid-text': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-status-error-solid-text': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-status-warning-solid-text': 'var(--unique-black)',
  '--ds-accent-input-border-color': 'var(--steel-60)',
  '--avatar-placeholder-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  // Общие роли для вертикальной, горизонтальной и мобильной навигации.
  '--ds-accent-sidebar-background': dark ? 'var(--steel-30)' : 'var(--brand-sapphire-60)',
  '--ds-accent-sidebar-header': dark ? 'var(--steel-20)' : 'var(--mnemo-90)',
  '--ds-accent-sidebar-hover': dark ? 'var(--steel-40)' : 'var(--brand-sapphire-50)',
  '--ds-accent-sidebar-selected': dark ? 'var(--brand-sapphire-50)' : 'var(--brand-jeans-20)',
  '--ds-accent-sidebar-selected-hover': dark ? 'var(--brand-sapphire-40)' : 'var(--brand-jeans-10)',
  '--ds-accent-sidebar-disabled': dark ? 'var(--steel-60)' : 'var(--steel-50)',
  '--ds-accent-sidebar-disabled-background': dark ? 'var(--steel-10)' : 'var(--mnemo-80)',
  '--ds-accent-sidebar-focus': 'var(--unique-white)',
  '--ds-accent-sidebar-company-opacity': '0.75',
  '--ds-accent-avatar-overlay-background': 'color-mix(in srgb, var(--unique-black) 52%, transparent)',
  '--ds-accent-avatar-overlay-color': 'var(--unique-white)',
  '--ds-accent-badge-grey-text': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  '--ds-accent-badge-warning-text': dark ? 'var(--unique-black)' : 'var(--steel-90)',
  '--ds-accent-tree-drop-color': 'var(--steel-90)',
  '--table-warning-text': 'var(--steel-90)',
  '--ds-accent-table-warning-selected-background': dark
    ? 'color-mix(in srgb, var(--spectrum-yellow-30) 50%, var(--unique-black))'
    : 'var(--spectrum-yellow-60)',
  '--table-warning-selected-hover-bg': dark
    ? 'color-mix(in srgb, var(--spectrum-yellow-20) 33%, var(--unique-black))'
    : 'var(--spectrum-yellow-40)',
  '--ds-accent-table-warning-cell-active-outline': dark ? 'var(--steel-90)' : 'var(--brand-sapphire-60)',
  '--ds-accent-table-editable-delete-icon': 'var(--foreground-error)',
  '--ds-accent-checkbox-brand-border': 'var(--steel-70)',
  '--ds-accent-option-selected-background': 'var(--brand-sapphire-30)',
  '--ds-accent-pagination-selected-color': dark ? 'var(--unique-white)' : 'var(--steel-90)',
  ...(dark && {
    '--ds-accent-pagination-page-size-outline': '1px solid var(--steel-60)',
    '--ds-accent-pagination-page-size-outline-offset': '-1px'
  }),
  '--ds-accent-filter-tip-active-icon-color': 'var(--unique-bluewhite)',
  '--ds-accent-filter-icon-color': 'var(--steel-80)',
  '--ds-accent-button-error-secondary-icon-color': 'var(--steel-90)',
  '--ds-accent-button-warning-primary-badge-background': 'var(--spectrum-yellow-20)',
  '--ds-accent-button-warning-primary-badge-color': 'var(--steel-90)',
  '--ds-accent-alert-success-background': dark
    ? 'color-mix(in srgb, var(--spectrum-green-40) 80%, var(--spectrum-green-50))'
    : 'var(--spectrum-green-10)',
  '--ds-accent-alert-success-content-color': dark
    ? 'color-mix(in srgb, var(--foreground-success) 30%, var(--unique-white))'
    : 'var(--foreground-success)',
  '--ds-accent-alert-success-close-icon-color': dark
    ? 'color-mix(in srgb, var(--foreground-success) 30%, var(--unique-white))'
    : 'var(--foreground-success)',
  '--ds-accent-alert-success-icon-color': dark
    ? 'color-mix(in srgb, var(--foreground-success) 30%, var(--unique-white))'
    : 'var(--foreground-success)',
  '--ds-accent-alert-error-background': dark ? 'var(--spectrum-red-50)' : 'var(--spectrum-red-10)',
  '--ds-accent-alert-error-content-color': dark
    ? 'color-mix(in srgb, var(--foreground-error) 30%, var(--unique-white))'
    : 'var(--foreground-error)',
  '--ds-accent-alert-error-close-icon-color': dark
    ? 'color-mix(in srgb, var(--foreground-error) 30%, var(--unique-white))'
    : 'var(--foreground-error)',
  '--ds-accent-alert-error-icon-color': dark
    ? 'color-mix(in srgb, var(--foreground-error) 30%, var(--unique-white))'
    : 'var(--foreground-error)',
  '--ds-accent-alert-warning-background': dark ? 'var(--spectrum-yellow-20)' : 'var(--spectrum-yellow-10)',
  '--ds-accent-alert-warning-content-color': 'var(--foreground-warning)',
  '--ds-accent-alert-warning-close-icon-color': 'var(--foreground-warning)',
  '--ds-accent-alert-warning-icon-color': 'var(--foreground-warning)',
  '--ds-accent-alert-info-background': dark ? 'var(--spectrum-sky-20)' : 'var(--spectrum-sky-10)',
  '--ds-accent-alert-info-content-color': dark
    ? 'color-mix(in srgb, var(--brand-sapphire-60) 30%, var(--unique-white))'
    : 'var(--brand-sapphire-60)',
  '--ds-accent-alert-info-close-icon-color': dark
    ? 'color-mix(in srgb, var(--brand-sapphire-60) 30%, var(--unique-white))'
    : 'var(--brand-sapphire-60)',
  '--ds-accent-alert-info-icon-color': dark
    ? 'color-mix(in srgb, var(--brand-sapphire-60) 30%, var(--unique-white))'
    : 'var(--brand-sapphire-60)',
  '--ds-accent-button-warning-secondary-badge-background': 'var(--spectrum-yellow-60)',
  '--ds-accent-button-warning-secondary-badge-color': dark ? lightTokens['--steel-90'] : 'var(--steel-90)',
  '--ds-accent-button-success-secondary-icon-color': dark
    ? lightTokens['--spectrum-green-10']
    : 'var(--foreground-success)',
  '--ds-accent-button-warning-secondary-color': dark
    ? lightTokens['--spectrum-orange-20']
    : 'var(--foreground-warning)',
  '--ds-accent-button-warning-secondary-icon-color': dark
    ? lightTokens['--spectrum-orange-20']
    : 'var(--foreground-warning)',
  '--ds-accent-button-success-primary-hover-background': dark ? 'var(--spectrum-green-20)' : 'var(--spectrum-green-50)',
  ...(!dark && {
    '--ds-accent-pagination-hover-background': 'var(--brand-sapphire-20)',
    '--ds-accent-pagination-selected-hover-background': 'var(--brand-sapphire-30)',
    '--ds-accent-pagination-page-size-trigger-border': 'var(--steel-60)',
    '--ds-accent-button-grey-secondary-hover-background': 'color-mix(in srgb, var(--steel-50) 55%, var(--steel-60))',
    '--ds-accent-button-success-primary-background': 'var(--spectrum-green-60)',
    '--ds-accent-button-success-primary-color': 'var(--unique-black)',
    '--ds-accent-button-success-primary-badge-background': 'var(--spectrum-green-40)',
    '--ds-accent-button-success-primary-badge-color': 'var(--unique-black)',
    '--ds-accent-button-error-primary-background':
      'color-mix(in srgb, var(--spectrum-red-60) 82%, var(--unique-black))',
    '--ds-accent-button-error-primary-hover-background':
      'color-mix(in srgb, var(--spectrum-red-60) 92%, var(--unique-black))',
    '--ds-accent-button-error-primary-active-background': 'var(--foreground-error)',
    '--ds-accent-button-error-primary-color': 'var(--unique-white)',
    '--ds-accent-button-error-primary-active-color': 'var(--unique-white)',
    '--ds-accent-button-error-primary-badge-background': 'var(--spectrum-red-10)',
    '--ds-accent-button-error-primary-badge-color': 'var(--steel-90)'
  })
});
