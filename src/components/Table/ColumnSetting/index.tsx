import React, { FC } from 'react';

import Button from '@components/Button';
import { ELocaleMapping } from '@components/declaration';
import IconChevronArrowRightOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/24';
import IconDragIndicatorDotsFilled24 from '@components/Icon/IconsDirectory/System/DragIndicatorDotsFilled/24';
import IconEyeFilled24 from '@components/Icon/IconsDirectory/System/EyeFilled/24';
import IconEyeOffFilled24 from '@components/Icon/IconsDirectory/System/EyeOffFilled/24';
import IconPushPinFilled24 from '@components/Icon/IconsDirectory/System/PushPinFilled/24';
import IconPushPinOutlined24 from '@components/Icon/IconsDirectory/System/PushPinOutlined/24';
import IconRightColumnArrowFilled24 from '@components/Icon/IconsDirectory/System/RightColumnArrowFilled/24';
import IconRightColumnArrowOutlined24 from '@components/Icon/IconsDirectory/System/RightColumnArrowOutlined/24';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { IColumnSettingProps } from './types';

import styles from './ColumnSetting.module.scss';

import { COLUMN_SETTING_TEXTS } from './constants';

/**
 * Компонент элемента настроек колонки таблицы.
 * Используется для отображения одной колонки в панели настроек таблицы.
 * Поддерживает функции изменения видимости, закрепления и перетаскивания.
 */
const ColumnSetting: FC<IColumnSettingProps> = ({
  id,
  title,
  visible,
  pinned,
  hasChildren = false,
  expanded = false,
  draggable = true,
  disabled = false,
  highlighted = false,
  onVisibilityChange,
  onPinChange,
  onExpandChange,
  dragHandleProps,
  preventEventBubbling = true,
  className,
  locale = ELocaleMapping.ru
}) => {
  const isPinnedLeft = pinned === 'left';
  const isPinnedRight = pinned === 'right';
  const texts = COLUMN_SETTING_TEXTS[locale];

  const handleToggleVisibility = (e: React.MouseEvent) => {
    if (preventEventBubbling) {
      e.stopPropagation();
    }
    if (!disabled) {
      onVisibilityChange(!visible);
    }
  };

  const handleTogglePinLeft = (e: React.MouseEvent) => {
    if (preventEventBubbling) {
      e.stopPropagation();
    }
    if (!disabled && onPinChange) {
      onPinChange(isPinnedLeft ? false : 'left');
    }
  };

  const handleTogglePinRight = (e: React.MouseEvent) => {
    if (preventEventBubbling) {
      e.stopPropagation();
    }
    if (!disabled && onPinChange) {
      onPinChange(isPinnedRight ? false : 'right');
    }
  };

  const handleExpandToggle = (e: React.MouseEvent) => {
    if (preventEventBubbling) {
      e.stopPropagation();
    }
    if (hasChildren && onExpandChange) {
      onExpandChange();
    }
  };

  return (
    <div
      className={clsx(styles.columnItem, disabled && styles.disabled, highlighted && styles.highlighted, className)}
      data-testid={`column-item-${id}`}
    >
      {draggable && (
        <div className={styles.dragHandle} {...(!disabled ? dragHandleProps : {})}>
          <Button
            type="button"
            color="ghost"
            variant="secondary"
            size="s"
            iconButton={<IconDragIndicatorDotsFilled24 htmlColor="var(--steel-70)" />}
          />
        </div>
      )}

      {hasChildren && (
        <button
          type="button"
          className={styles.expandIcon}
          aria-label={title}
          aria-expanded={expanded}
          disabled={disabled}
          onClick={handleExpandToggle}
        >
          <IconChevronArrowRightOutlined24 htmlColor="currentColor" aria-hidden="true" />
        </button>
      )}

      <Typography
        variant="Body1-Medium"
        color="var(--steel-90)"
        className={styles.columnTitle}
        onClick={hasChildren && !disabled ? handleExpandToggle : undefined}
        title={title}
      >
        {title}
      </Typography>

      <div className={styles.controlButtons}>
        <Button
          variant="secondary"
          color="ghost"
          size="s"
          disabled={disabled}
          title={visible ? texts.hide : texts.show}
          onClick={handleToggleVisibility}
          iconButton={
            visible ? (
              <IconEyeFilled24 htmlColor="var(--steel-70)" />
            ) : (
              <IconEyeOffFilled24 htmlColor="var(--steel-70)" />
            )
          }
        />

        {!hasChildren && onPinChange && (
          <>
            <Button
              variant="secondary"
              color="ghost"
              size="s"
              disabled={disabled || isPinnedRight}
              title={isPinnedLeft ? texts.unpinLeft : texts.pinLeft}
              onClick={handleTogglePinLeft}
              iconButton={
                isPinnedLeft ? (
                  <IconPushPinFilled24 htmlColor="var(--steel-70)" />
                ) : (
                  <IconPushPinOutlined24 htmlColor="var(--steel-70)" />
                )
              }
            />

            <Button
              variant="secondary"
              color="ghost"
              size="s"
              disabled={disabled || isPinnedLeft}
              title={isPinnedRight ? texts.unpinRight : texts.pinRight}
              onClick={handleTogglePinRight}
              iconButton={
                isPinnedRight ? (
                  <IconRightColumnArrowFilled24 htmlColor="var(--steel-70)" />
                ) : (
                  <IconRightColumnArrowOutlined24 htmlColor="var(--steel-70)" />
                )
              }
            />
          </>
        )}
      </div>
    </div>
  );
};

export default ColumnSetting;
