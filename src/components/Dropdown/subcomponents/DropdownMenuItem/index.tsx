import React, { FC, MouseEvent, useContext } from 'react';

import { EButtonSize } from '@components/Button/enums';
import { DropdownContext } from '@components/Dropdown/context';
import ListItem from '@components/ListItem';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { IDropdownMenuItemProps } from './types';

import styles from './DropdownMenuItem.module.scss';

/**
 * Компонент DropdownMenuItem представляет собой элемент списка меню, который может содержать иконку и текст.
 *
 * @component
 * @param {object} props - Пропсы компонента.
 * @param {ReactNode} props.children - Содержимое элемента меню.
 * @param {function} [props.onClick] - Обработчик клика, вызываемый при выборе элемента.
 * @param {string} props.value - Значение, связанное с элементом меню.
 * @param {boolean} [props.disabled=false] - Отключает возможность выбора элемента меню.
 * @returns {ReactNode} Возвращает JSX элемент.
 */

const DropdownMenuItem: FC<IDropdownMenuItemProps> = ({
  children,
  onClick,
  value,
  disabled = false,
  hint,
  className
}) => {
  const { setIsOpen, size } = useContext(DropdownContext);
  /**
   * Обработчик клика на элемент меню, закрывающий меню и вызывающий обработчик клика.
   *
   * @param {MouseEvent<HTMLDivElement>} event - Событие клика мыши.
   */
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (!disabled) {
      onClick && onClick(value);
      setIsOpen(false);
    }
  };

  return (
    <ListItem
      role="menuitem"
      tabIndex={-1}
      title={hint ?? (typeof children === 'string' ? children : undefined)}
      aria-disabled={disabled || undefined}
      data-ui-dropdown-menu-item-container
      className={clsx(styles.item, className, { [styles.disabled]: disabled })}
      onClick={handleClick}
    >
      <Typography data-ui-dropdown-menu-item variant={size === EButtonSize.xs ? 'Body2-Medium' : 'Body1-Medium'}>
        <div>{children}</div>
      </Typography>
    </ListItem>
  );
};

export default DropdownMenuItem;
