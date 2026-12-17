import { EStatusColor } from './enums';

export const iconColors: Record<EStatusColor, string> = {
  [EStatusColor.default]: 'var(--brand-sapphire-60)',
  [EStatusColor.error]: 'var(--spectrum-red-60)',
  [EStatusColor.success]: 'var(--spectrum-green-60)',
  [EStatusColor.warning]: 'var(--spectrum-yellow-60)',
  [EStatusColor.grey]: 'var(--steel-70)'
};

export const solidIconColors: Record<EStatusColor, string> = {
  ...iconColors,
  [EStatusColor.default]: `var(--ds-accent-status-default-solid-icon, ${iconColors.default})`,
  [EStatusColor.error]: `var(--ds-accent-status-error-solid-icon, ${iconColors.error})`,
  [EStatusColor.success]: `var(--ds-accent-status-success-solid-icon, ${iconColors.success})`,
  [EStatusColor.warning]: `var(--ds-accent-status-warning-solid-icon, ${iconColors.warning})`
};
