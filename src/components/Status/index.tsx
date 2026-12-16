import React, { FC } from 'react';

import { TContainerSize } from '@components/Icon/types';
import { Icon, Typography } from '@components/index';
import { ETypographyVariants } from '@components/Typography/enums';
import clsx from 'clsx';

import { IStatusProps } from './types';

import styles from './Status.module.scss';

import { EStatusColor, EStatusFill, EStatusSize } from './enums';
import { iconColors, solidIconColors } from './iconColors';
import ProcessStatusIcon from './ProcessStatusIcon';

const childrenVariants: Record<EStatusSize, ETypographyVariants> = {
  [EStatusSize.l]: ETypographyVariants['Subheading3-Medium'],
  [EStatusSize.m]: ETypographyVariants['Body1-Medium'],
  [EStatusSize.s]: ETypographyVariants['Body2-Medium']
};

const iconContainerSizes: Record<EStatusFill, Record<EStatusSize, TContainerSize>> = {
  [EStatusFill.clear]: { [EStatusSize.l]: 24, [EStatusSize.m]: 16, [EStatusSize.s]: 16 },
  [EStatusFill.solid]: { [EStatusSize.l]: 24, [EStatusSize.m]: 24, [EStatusSize.s]: 16 }
};

const processGlyphSizes: Partial<Record<Extract<IStatusProps['icon'], string>, 16 | 24>> = {
  IconInProcessOutlined16: 16,
  IconInProcessOutlined24: 24
};

/**
 * Компонент Status для отображения статуса.
 * @component
 * @param {Object} props - Свойства компонента Status.
 * @param {EStatusColor} [props.color=EStatusColors.primary] - Цвет статуса.
 * @param {EStatusSize} [props.size=EStatusSize.m] - Размер статуса.
 * @param {EStatusFill} [props.fill=EStatusFill.solid] - Заливка фона статуса.
 * @param {TIconName | JSX.Element} props.icon - Иконка статуса. Если передана строкой - будет использован компонент Icon с цветом статуса.
 * Если передан JSX.Element - цвет иконки не будет изменен.
 * @param {string} props.children - Основной контент статуса.
 * @param {string} [props.className] - Дополнительный CSS класс.
 * @returns {JSX.Element} Компонент Status.
 */
export const Status: FC<IStatusProps> = ({
  color = EStatusColor.default,
  size = EStatusSize.m,
  fill = EStatusFill.solid,
  icon,
  children,
  className
}): React.JSX.Element => {
  const classes = clsx(
    styles.status,
    className,
    styles[`fill-${fill}`],
    styles[`color-${color}`],
    styles[`size-${size}`]
  );
  let renderedIcon = icon;
  if (typeof icon === 'string') {
    const processGlyphSize =
      color === EStatusColor.default && fill === EStatusFill.solid ? processGlyphSizes[icon] : undefined;
    if (processGlyphSize) {
      renderedIcon = <ProcessStatusIcon glyphSize={processGlyphSize} containerSize={iconContainerSizes[fill][size]} />;
    } else {
      renderedIcon = (
        <Icon
          name={icon}
          containerSize={iconContainerSizes[fill][size]}
          htmlColor={(fill === EStatusFill.solid ? solidIconColors : iconColors)[color]}
          data-ui-status-icon
        />
      );
    }
  }

  return (
    <div className={classes} data-ui-status data-ui-status-solid-color={fill === EStatusFill.solid ? color : undefined}>
      {renderedIcon}
      {children && (
        <Typography variant={childrenVariants[size]} className={styles.content} data-ui-status-content>
          {children}
        </Typography>
      )}
    </div>
  );
};

export default Status;
