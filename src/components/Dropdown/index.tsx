import React, { FC, MouseEventHandler, useId, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

import Button from '@components/Button';
import { EButtonSize, EButtonVariant } from '@components/Button/enums';
import { resolvePortalDensity, useDensityContext } from '@components/Density';
import IconChevronArrowDownOutlined16 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/16';
import IconChevronArrowDownOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/24';
import clsx from 'clsx';

import { IDropdownProps } from './types';

import styles from './Dropdown.module.scss';

import { DropdownContext } from './context';
import { DropdownMenu } from './subcomponents';

/**
 * Компонент Dropdown предоставляет интерактивное выпадающее меню с настраиваемыми кнопками и элементами меню.
 * @component
 * @param {IDropdownProps} props - Пропсы компонента.
 * @param {ReactNode} props.children - Элементы, которые будут отображаться в меню.
 * @param {boolean} [props.disabled=false] - Отключает кнопку и возможность открытия меню.
 * @param {ReactNode} [props.buttonChildren] - Содержимое кнопки.
 * @param {string} [props.className] - Дополнительный класс для кнопки.
 * @param {EButtonSize} [props.size=EButtonSize.m] - Размер кнопки и меню.
 * @param {EButtonVariant} [props.variant=EButtonVariant.secondary] - Вариант стиля кнопки.
 * @param {string} [props.color] - Цвет кнопки.
 * @param {ReactNode} [props.startIcon] - Иконка в начале кнопки.
 * @param {ReactNode} [props.iconButton] - Иконка для кнопки-иконки (переопределяет стандартный шеврон).
 * @param {string|number} [props.startBadge] - Бейдж в начале кнопки.
 * @param {string|number} [props.endBadge] - Бейдж в конце кнопки.
 * @param {CSSProperties} [props.menuStyle] - Кастомные стили меню.
 * @param {CSSProperties} [props.buttonStyle] - Кастомные стили кнопки.
 * @param {boolean} [props.withPortal=false] - Открытие выпадающего списка в портале.
 * @param {string} [props.portalContainerId='root'] - Контейнер для портала.
 * @returns {ReactElement | null} Компонент Dropdown.
 */

const Dropdown: FC<IDropdownProps> = ({
  children,
  disabled = false,
  buttonChildren,
  className,
  menuStyle,
  withPortal = false,
  portalContainerId = 'root',
  variant = EButtonVariant.secondary,
  size = EButtonSize.m,
  color,
  startIcon,
  startBadge,
  endBadge,
  iconButton,
  buttonStyle,
  ...buttonProps
}) => {
  const contextDensity = useDensityContext();
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen || event.defaultPrevented) return;
    const { key, target } = event;
    const menu = document.getElementById(menuId);
    const items = Array.from(
      menu?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []
    );
    const index = items.findIndex(item => item === target);
    // Внутри произвольного содержимого оставляем переход между полями браузеру.
    if (key === 'Tab' && index === -1) {
      if (target !== buttonRef.current) return;
      if (!event.shiftKey && menu) {
        const controls = menu.querySelectorAll<HTMLElement>(
          'input, select, textarea, button, a[href], [tabindex], [contenteditable="true"]'
        );
        for (const control of Array.from(controls)) {
          if (control.tabIndex < 0 || control.matches(':disabled')) continue;
          control.focus();
          if (document.activeElement === control) {
            event.preventDefault();
            return;
          }
        }
      }
    }
    if (key === 'Escape' || key === 'Tab') {
      if (key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
      }
      if (index !== -1 || key === 'Escape') buttonRef.current?.focus();
      setIsOpen(false);
      return;
    }
    if (!items.length || (index === -1 && target !== buttonRef.current)) return;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      const previous = index <= 0 ? items.length - 1 : index - 1;
      const next = key === 'ArrowDown' ? (index + 1) % items.length : previous;
      items[next].focus();
    } else if (index !== -1 && (key === 'Enter' || key === ' ')) {
      event.preventDefault();
      buttonRef.current?.focus();
      items[index].click();
    }
  };
  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (!isOpen || !(next instanceof Node)) return;
    if (event.currentTarget.contains(next) || document.getElementById(menuId)?.contains(next)) return;
    setIsOpen(false);
  };
  const portalContainer = document.getElementById(portalContainerId) as HTMLElement;

  /**
   * Переключает состояние открытия/закрытия выпадающего меню.
   * @param {React.MouseEvent<HTMLButtonElement>} e - Событие клика мыши.
   */
  const toggleDropdown: MouseEventHandler<HTMLButtonElement> = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsOpen(prev => !prev);
    }
  };

  const ChevronIcon = size === EButtonSize.xs ? IconChevronArrowDownOutlined16 : IconChevronArrowDownOutlined24;
  const Chevron = (
    <div
      className={clsx(styles.icon, styles['icon-rotate'], { [styles['icon-rotate-open']]: isOpen })}
      data-ui-dropdown-chevron-icon
    >
      <ChevronIcon />
    </div>
  );

  const getDropdownMenu = () => {
    const portalDensity = withPortal ? resolvePortalDensity(contextDensity, buttonRef.current) : undefined;
    const menu = withPortal ? (
      ReactDOM.createPortal(
        <DropdownMenu id={menuId} data-density={portalDensity} data-ui-dropdown-menu-portal>
          {children}
        </DropdownMenu>,
        portalContainer ?? document.body
      )
    ) : (
      <DropdownMenu id={menuId} data-ui-dropdown-menu>
        {children}
      </DropdownMenu>
    );

    return isOpen ? menu : null;
  };

  const resolvedIconButton = iconButton || (!buttonChildren ? Chevron : undefined);
  const resolvedEndIcon = buttonChildren && !iconButton ? Chevron : undefined;

  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen, disabled, buttonChildren, buttonRef, size, menuStyle }}>
      <div className={styles.wrapper} onKeyDown={handleKeyDown} onBlur={handleBlur}>
        <Button
          type="button"
          ref={buttonRef}
          className={clsx(styles.button, { [styles['button--open']]: isOpen }, className)}
          variant={variant}
          color={color}
          onClick={toggleDropdown}
          disabled={disabled}
          size={size}
          startIcon={startIcon}
          startBadge={startBadge}
          endBadge={endBadge}
          iconButton={resolvedIconButton}
          endIcon={resolvedEndIcon}
          aria-label={buttonChildren ? undefined : 'Меню'}
          aria-expanded={isOpen}
          aria-controls={isOpen ? menuId : undefined}
          aria-haspopup="menu"
          data-ui-dropdown-button
          {...buttonProps}
          style={buttonStyle}
        >
          <div data-ui-dropdown-button-children>{buttonChildren}</div>
        </Button>
        {getDropdownMenu()}
      </div>
    </DropdownContext.Provider>
  );
};

export { Dropdown };
export default Dropdown;
