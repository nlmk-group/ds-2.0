import React, { forwardRef } from 'react';

import Spinner from '@components/Spinner';
import Typography from '@components/Typography';
import { ETypographyVariants } from '@components/Typography/enums';
import { clsx } from 'clsx';

import { IButtonProps } from './types';

import styles from './Button.module.scss';

import { EButtonColor, EButtonNodesPosition, EButtonSize, EButtonVariant } from './enums';
import { ButtonBadge } from './subcomponents';

/**
 * Компонент Button для создания кнопок различных стилей и размеров.
 * @component
 * @param {Object} props - Свойства компонента Button.
 * @param {ReactNode} [props.children] - Содержимое кнопки.
 * @param {EButtonVariant} [props.variant=EButtonVariant.primary] - Вариант стиля кнопки.
 * @param {EButtonColor} [props.color=EButtonColor.brand] - Цветовая схема кнопки.
 * @param {ReactNode} [props.startIcon] - Иконка в начале кнопки.
 * @param {ReactNode} [props.endIcon] - Иконка в конце кнопки.
 * @param {string|number} [props.startBadge] - Бейдж в начале кнопки.
 * @param {string|number} [props.endBadge] - Бейдж в конце кнопки.
 * @param {EButtonSize} [props.size=EButtonSize.m] - Размер кнопки.
 * @param {ReactNode} [props.iconButton] - Иконка для кнопки-иконки.
 * @param {string} [props.className] - Дополнительный CSS класс.
 * @param {CSSProperties} [props.style] - Inline стили для кастомизации компонента.
 * @returns {JSX.Element} Компонент Button.
 */

export const Button = forwardRef<HTMLButtonElement, IButtonProps>(
  (
    {
      children,
      variant = EButtonVariant.primary,
      color = EButtonColor.brand,
      loading = false,
      startIcon,
      endIcon,
      startBadge = null,
      endBadge = null,
      size = EButtonSize.m,
      iconButton,
      className,
      style,
      ...props
    },
    ref
  ): React.JSX.Element => {
    const config = {
      size: {
        [EButtonSize.m]: {
          typographyVariant: ETypographyVariants['Body1-Bold'],
          buttonClass: null,
          iconButtonClass: null
        },
        [EButtonSize.s]: {
          typographyVariant: ETypographyVariants['Body1-Bold'],
          buttonClass: styles.compact,
          iconButtonClass: styles['icon-button-compact']
        },
        [EButtonSize.xs]: {
          typographyVariant: ETypographyVariants['Body2-Bold'],
          buttonClass: styles['extra-compact'],
          iconButtonClass: styles['icon-button-extra-compact']
        }
      }
    } as const;

    const getIconClass = (position: EButtonNodesPosition) =>
      clsx(styles.icon, styles[`icon--${position}--size-${size}`]);

    const classes = clsx(
      className,
      styles.button,
      loading && styles.loading,
      styles[`${color}-${variant}`],
      iconButton && styles['icon-button'],
      config.size[size].buttonClass,
      iconButton && config.size[size].iconButtonClass
    );

    const indicator = loading && (
      <span className={styles.indicator} aria-hidden="true">
        <Spinner size="s" color="currentColor" bgColor="transparent" />
      </span>
    );
    const buttonProps = {
      ...props,
      'disabled': loading || props.disabled,
      'aria-busy': loading || props['aria-busy']
    };

    if (iconButton) {
      return (
        <button ref={ref} className={classes} style={style} {...buttonProps} data-ui-icon-button>
          {iconButton}
          {indicator}
        </button>
      );
    }

    return (
      <button
        ref={ref}
        className={classes}
        style={style}
        {...buttonProps}
        data-ui-button
        data-ui-button-variant={variant}
      >
        {indicator}
        {startBadge != null && (
          <span className={getIconClass(EButtonNodesPosition.left)} data-ui-button-badge-left>
            <ButtonBadge badge={startBadge} size={size} />
          </span>
        )}
        {startIcon && <span className={getIconClass(EButtonNodesPosition.left)}>{startIcon}</span>}
        <Typography className={styles.typography} variant={config.size[size].typographyVariant} data-ui-button-text>
          {children}
        </Typography>
        {endIcon && (
          <span className={getIconClass(EButtonNodesPosition.right)} data-ui-button-end-icon>
            {endIcon}
          </span>
        )}
        {endBadge != null && (
          <span className={getIconClass(EButtonNodesPosition.right)} data-ui-button-badge-right>
            <ButtonBadge badge={endBadge} size={size} />
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
