import React, {
  Children,
  cloneElement,
  FC,
  isValidElement,
  ReactElement,
  ReactNode,
  useContext,
  useEffect,
  useState
} from 'react';
import { CSSTransition } from 'react-transition-group';

import Button from '@components/Button';
import { EButtonSize } from '@components/Button/enums';
import IconChevronArrowDownOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/24';
import IconStarFilled32 from '@components/Icon/IconsDirectory/System/StarFilled/32';
import IconStarOutlined32 from '@components/Icon/IconsDirectory/System/StarOutlined/32';
import StaticIcon from '@components/Icon/StaticIcon';
import ImagePicture from '@components/ImagePicture';
import { SidebarProperties, SubmenuProperties } from '@components/Sidebar/context';
import { ESidebarOrientationMapping } from '@components/Sidebar/enums';
import { useInertRef } from '@components/Sidebar/hooks/useInertRef';
import { ISidebarProperties, ISubmenuItemProps, ISubmenuProperties } from '@components/Sidebar/types';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './SubmenuItem.module.scss';

const SubmenuItem: FC<ISubmenuItemProps> = ({
  id,
  label,
  content,
  path,
  image,
  children,
  depth = 1,
  onClick,
  disabled
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHoveredIcon, setIsHoveredIcon] = useState(false);
  const [isSubmenuVisible, setIsSubmenuVisible] = useState(false);
  const [isHorizontalCollapsed, setIsHorizontalCollapsed] = useState(false);
  const {
    allowFavorites,
    currentPath,
    orientation,
    collapseSidebar,
    closeSubmenu,
    manualExpansion,
    keyboardNavigation
  } = useContext<ISidebarProperties>(SidebarProperties);
  const {
    showFavorites,
    activeItem,
    checkChildIsFavorite,
    handleFavorites,
    checkIsFavorite,
    setActiveItem,
    setSubmenuItems
  } = useContext<ISubmenuProperties>(SubmenuProperties);

  const submenu = Children.map(
    children as ReactElement<ISubmenuItemProps>,
    (child: ReactElement<ISubmenuItemProps>, index) => {
      if (isValidElement(child)) {
        return cloneElement(child, {
          id: `${String(id)}-${index}`,
          depth: depth + 1
        });
      }
      return child;
    }
  );

  const favoritesChildren = Children.toArray(submenu).filter(
    child => isValidElement(child) && checkIsFavorite((child.props as any).id)
  );

  const isActive = label === activeItem;
  const isVertical = orientation === ESidebarOrientationMapping.vertical;
  const hasChildren = Children.count(children) > 0;
  const isChildrenExpanded = isVertical ? isSubmenuVisible : !(keyboardNavigation && isHorizontalCollapsed);
  const { nodeRef, ref } = useInertRef(keyboardNavigation && !isChildrenExpanded);

  const childrenIds = Children.toArray(submenu)
    .filter(
      (child): child is ReactElement<ISubmenuItemProps> => isValidElement(child) && !(child.props as any).disabled
    )
    .map(child => (child.props as any).id)
    .filter((id): id is string => id !== undefined);

  const isFavorite = checkIsFavorite(id!);
  const isChildFavorite = checkChildIsFavorite(id!);

  const hasActiveSubMenuItem = (item: ReactNode): boolean => {
    if (!isValidElement<ISubmenuItemProps>(item)) return false;

    if (item.props.path === currentPath) return true;

    const { children } = item.props;
    if (children) {
      return Children.toArray(children).some(hasActiveSubMenuItem);
    }

    return false;
  };

  const isActivePath = path === currentPath || Children.toArray(children).some(hasActiveSubMenuItem);

  const handleClick = () => {
    if (disabled) {
      return;
    }
    if (submenu && isVertical) {
      setSubmenuItems(submenu);
      setIsSubmenuVisible(prev => !prev);
      return;
    }
    if (hasChildren) {
      if (keyboardNavigation) setIsHorizontalCollapsed(prev => !prev);
      setActiveItem(isActive ? null : label);
      return;
    }

    closeSubmenu();
    setIsSubmenuVisible(false);

    if (onClick && typeof onClick === 'function') {
      onClick();
    }

    if (!manualExpansion) {
      collapseSidebar();
    }
  };

  /**
   * Этот useEffect для раскрытия автоматически
   * внутренних элементов subMenuItem если его path активен
   */
  useEffect(() => {
    if (isActivePath) {
      setIsSubmenuVisible(isActivePath);
    }
  }, [isActivePath]);

  return (
    <div className={styles['submenu-item']} data-ui-sidebar-submenu-item-group>
      <div
        className={clsx(styles.wrapper, {
          [styles['wrapper-active']]: isActivePath,
          [styles['wrapper-disabled']]: disabled
        })}
      >
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={clsx(styles.head, styles[`head-offset-${depth}`])}
        >
          {allowFavorites && id && (
            <Button
              onMouseEnter={() => {
                setIsHoveredIcon(true);
              }}
              onMouseLeave={() => {
                setIsHoveredIcon(false);
              }}
              className={clsx(styles['favorite-button'], {
                [styles['favorite-button--visible']]: (isHovered || (isFavorite && isChildFavorite)) && !disabled
              })}
              type="button"
              color="ghost"
              variant="secondary"
              size={EButtonSize.s}
              aria-label={`Избранное · ${label}`}
              aria-pressed={isFavorite}
              onClick={() => handleFavorites(id, childrenIds)}
              disabled={disabled}
              iconButton={
                isHoveredIcon || (isFavorite && isChildFavorite) ? (
                  <IconStarFilled32 htmlColor="var(--spectrum-yellow-60)" />
                ) : (
                  <IconStarOutlined32 htmlColor="var(--brand-sapphire-60)" />
                )
              }
            />
          )}
          <div
            className={styles.title}
            onClick={handleClick}
            data-ui-sidebar-submenu-item
            aria-current={path === currentPath ? 'page' : undefined}
            tabIndex={keyboardNavigation && !disabled ? 0 : undefined}
            role={keyboardNavigation ? 'button' : undefined}
            aria-disabled={keyboardNavigation ? Boolean(disabled) : undefined}
            aria-expanded={keyboardNavigation && hasChildren ? isChildrenExpanded : undefined}
          >
            <Typography
              variant="Body1-Medium"
              color={isActivePath && !disabled ? 'var(--unique-bluewhite)' : 'var(--steel-90)'}
              className={styles.text}
              title={label}
            >
              {content || label}
            </Typography>
            {submenu && isVertical && (
              <div className={clsx(styles.icon, { [styles[`icon-rotated`]]: isSubmenuVisible })}>
                <StaticIcon
                  htmlColor={'var(--brand-sapphire-60)'}
                  containerSize={24}
                  glyph={IconChevronArrowDownOutlined24}
                />
              </div>
            )}
          </div>
        </div>
        {image && !isVertical && depth === 1 && (
          <div className={styles.image}>
            <ImagePicture src={image} aspectRatio="ratio-4x3" zoom={false} />
          </div>
        )}
      </div>
      <CSSTransition
        in={isChildrenExpanded}
        nodeRef={nodeRef}
        timeout={300}
        classNames={{
          enter: styles['submenu-enter'],
          enterActive: styles['submenu-enter-active'],
          exit: styles['submenu-exit'],
          exitActive: styles['submenu-exit-active']
        }}
        unmountOnExit
      >
        <div
          className={clsx(styles.submenu, { [styles['submenu-hidden']]: isVertical })}
          ref={ref}
          aria-hidden={keyboardNavigation && !isChildrenExpanded ? true : undefined}
        >
          {showFavorites ? favoritesChildren : submenu}
        </div>
      </CSSTransition>
    </div>
  );
};
export default SubmenuItem;
