import React, { cloneElement, FC, isValidElement, MouseEvent, useEffect, useRef } from 'react';

import { ListItem } from '@components/index';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { IOptionItemProps, sizesMappingOptionItem } from './types';

import styles from './OptionItem.module.scss';

const OptionItem: FC<IOptionItemProps> = ({
  id,
  label,
  children,
  disabled = false,
  className,
  style,
  isFocused,
  isSelected = false,
  onSelect,
  size = sizesMappingOptionItem.m
}) => {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFocused && itemRef.current) {
      itemRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isFocused]);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (disabled) return;

    if (onSelect) {
      onSelect();
    }
  };

  const heightMap: Record<(typeof sizesMappingOptionItem)[keyof typeof sizesMappingOptionItem], number> = {
    [sizesMappingOptionItem.m]: 40,
    [sizesMappingOptionItem.s]: 32,
    [sizesMappingOptionItem.xs]: 28
  };

  const itemStyles = {
    cursor: disabled ? 'default' : 'pointer',
    minHeight: `${heightMap[size]}px`,
    ...style
  };

  const enhancedChildren =
    isValidElement<{ isSelected?: boolean }>(children) &&
    typeof children.type !== 'string' &&
    children.type !== Typography
      ? cloneElement(children, { isSelected })
      : children;

  return (
    <ListItem
      id={id}
      ref={itemRef}
      title=""
      aria-disabled={disabled || undefined}
      role="option"
      aria-selected={isSelected}
      className={clsx(
        styles.item,
        {
          [styles.selected]: isSelected,
          [styles.focused]: isFocused,
          [styles.disabled]: disabled,
          [styles['item-size-s']]: size === sizesMappingOptionItem.s,
          [styles['item-size-xs']]: size === sizesMappingOptionItem.xs
        },
        className
      )}
      onClick={handleClick}
      style={itemStyles}
      data-size={size}
      data-ui-option-item
    >
      {enhancedChildren ?? label}
    </ListItem>
  );
};

export default OptionItem;
