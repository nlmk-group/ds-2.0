import React, {
  Children,
  cloneElement,
  FC,
  isValidElement,
  MouseEvent,
  ReactElement,
  ReactNode,
  useContext,
  useRef
} from 'react';

import Icon from '@components/Icon';
import IconChevronArrowRightOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/24';
import { TIconName } from '@components/Icon/IconsDirectory/unionType';
import StaticIcon from '@components/Icon/StaticIcon';
import { SidebarProperties } from '@components/Sidebar/context';
import { ESidebarOrientationMapping } from '@components/Sidebar/enums';
import { IMenuItemProps, ISidebarProperties, ISubmenuItemProps } from '@components/Sidebar/types';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './MenuItem.module.scss';

interface IMenuItemComponent extends FC<IMenuItemProps> {
  componentType?: string;
}

const MenuItem: IMenuItemComponent = ({ label, content, children, path, icon, onClick, disabled = false }) => {
  const {
    isExpanded,
    currentPath,
    orientation,
    activeItem,
    setSubmenuItems,
    setActiveItem,
    setIsScrollingDueToClick,
    collapseSidebar,
    manualExpansion,
    keyboardNavigation
  } = useContext<ISidebarProperties>(SidebarProperties);
  const targetRef = useRef<HTMLDivElement>(null);
  const color = disabled ? 'var(--ds-accent-sidebar-disabled, var(--steel-60))' : 'var(--unique-white)';
  const isActive = activeItem === label;
  const hasChildren = Children.count(children) > 0;

  const submenu = Children.map(
    children as ReactElement<ISubmenuItemProps>,
    (child: ReactElement<ISubmenuItemProps>, index) => {
      if (isValidElement(child)) {
        return cloneElement(child, {
          id: `${label}:${index}`,
          depth: 1
        });
      }
      return child;
    }
  );

  const hasActiveChild = (item: ReactNode): boolean => {
    if (!isValidElement(item)) return false;

    const itemProps = item.props as any;
    if (itemProps.path === currentPath) return true;

    if (itemProps.children) {
      return Children.toArray(itemProps.children).some(hasActiveChild);
    }

    return false;
  };

  const hasActiveDescendant = Children.toArray(children).some(hasActiveChild);

  const isActivePath = hasChildren
    ? isActive || (!activeItem && hasActiveDescendant)
    : !activeItem && path === currentPath;

  const handleClick = (event: MouseEvent) => {
    event.preventDefault();
    if (disabled) {
      return;
    }
    if (orientation === ESidebarOrientationMapping.horizontal) {
      setIsScrollingDueToClick(true);
      targetRef.current?.scrollIntoView();
      setTimeout(() => setIsScrollingDueToClick(false), 300);
    }
    setActiveItem(isActive ? null : label);

    if (submenu) {
      setSubmenuItems(submenu);
    } else {
      setActiveItem(null);
      if (!manualExpansion) {
        collapseSidebar();
      }
    }
    if (!hasChildren && onClick && typeof onClick === 'function') {
      onClick();
    }
  };

  return (
    <div
      className={clsx(styles.menu, { [styles['menu-active']]: isActivePath, [styles['menu-disabled']]: disabled })}
      onClick={handleClick}
      ref={targetRef}
      title={label}
      data-ui-sidebar-menu-item
      aria-current={path === currentPath ? 'page' : undefined}
      tabIndex={keyboardNavigation && !disabled ? 0 : undefined}
      role={keyboardNavigation ? 'button' : undefined}
      aria-disabled={disabled || undefined}
      aria-expanded={keyboardNavigation && hasChildren ? isActive : undefined}
      data-sidebar-current={path === currentPath || hasActiveDescendant ? true : undefined}
    >
      {typeof icon === 'string' && <Icon name={icon as TIconName} containerSize={32} htmlColor={color} />}
      {isValidElement(icon) && icon}
      {isExpanded && (
        <div className={styles.expanded}>
          <Typography
            variant="Body1-Medium"
            color={color}
            className={clsx(
              orientation === ESidebarOrientationMapping.horizontal && styles['text-horizontal'],
              styles.text
            )}
          >
            {content || label}
          </Typography>
          {submenu && (
            <div
              className={clsx(styles.icon, styles[`icon-${orientation}`], {
                [styles[`icon-${orientation}-rotated`]]: isActive
              })}
            >
              <StaticIcon glyph={IconChevronArrowRightOutlined24} containerSize={24} htmlColor={color} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

MenuItem.componentType = 'MenuItem';

export default MenuItem;
