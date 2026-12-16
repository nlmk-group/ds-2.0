import { EStatusColor } from './enums';

export const iconColors: Record<EStatusColor, string> = {
  [EStatusColor.default]: 'var(--brand-sapphire-60)',
  [EStatusColor.error]: 'var(--spectrum-red-60)',
  [EStatusColor.success]: 'var(--spectrum-green-60)',
  [EStatusColor.warning]: 'var(--spectrum-yellow-60)',
  [EStatusColor.grey]: 'var(--steel-70)'
};
