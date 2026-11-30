import { ILegendColor } from '../../types';
import { isUnsupportedColor } from '../../utils';

/**
 * Получить цвет элемента, в зависимости от состояния, и проверить валидность color.default
 */
export const getBackgroundColor = (
  color: ILegendColor,
  { isActive, isHover }: { isActive: boolean; isHover: boolean }
) => {
  const defaultColorVal = 'var(--steel-80)';

  // Проверяем валидность color.default
  if (isUnsupportedColor(color.default)) {
    return defaultColorVal;
  }

  const conditions = [
    { check: isHover, result: color.hover },
    { check: isActive, result: color.active }
  ];

  return conditions.find(cond => cond.check)?.result ?? color.default;
};
