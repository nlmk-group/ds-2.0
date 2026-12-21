import React, {
  Children,
  FC,
  isValidElement,
  ReactElement,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { CSSTransition } from 'react-transition-group';

import Avatar from '@components/Avatar';
import { IAvatarProps } from '@components/Avatar/types';
import Button from '@components/Button';
import ClickAwayListener from '@components/ClickAwayListener';
import { ELocaleMapping } from '@components/declaration';
import IconEnterOutlined24 from '@components/Icon/IconsDirectory/System/EnterOutlined/24';
import IconExitOutlined24 from '@components/Icon/IconsDirectory/System/ExitOutlined/24';
import IconMenuBurgerOutlined32 from '@components/Icon/IconsDirectory/System/MenuBurgerOutlined/32';
import { LogoSvgIcon } from '@components/Icon/IconsInternal';
import StaticIcon from '@components/Icon/StaticIcon';
import Scrollbar from '@components/Scrollbar';
import Typography from '@components/Typography';
import clsx from 'clsx';

import { IComponentWithType, IMenuItemProps, ISidebarProps, ISubmenuItemProps } from './types';

import styles from './Sidebar.module.scss';

import { AdaptiveMenu, CollapseButton, MenuItem, Submenu, SubmenuItem, UserControl } from './components';
import { COLLAPSE_TEXTS, SIDEBAR_TWO_PANEL_WIDTH } from './constants';
import { SidebarProperties } from './context';
import { ESidebarOrientationMapping, ESidebarPositionMapping, ESidebarVariantMapping } from './enums';
import { useIsAdaptive } from './hooks';
import { useInertRef } from './hooks/useInertRef';
import useKeyboardNavigation from './hooks/useKeyboardNavigation';

/**
 * Компонент Sidebar предоставляет интерфейс бокового меню с возможностью настройки элементов, ориентации и поведения.
 *
 * @param {object} props - Свойства компонента Sidebar.
 * @param {`${ESidebarVariantMapping}`} [props.variant=ESidebarVariantMapping.default] - Вариант бокового меню.
 * @param {`${ESidebarOrientationMapping}`} [props.orientation=ESidebarOrientationMapping.vertical] - Ориентация бокового меню.
 * @param {boolean} [props.allowFavorites=false] - Разрешает ли боковое меню избранное.
 * @param {boolean} [props.isLoggedIn] - Флаг, показывающий, вошел ли пользователь в систему.
 * @param {string} [props.systemName] - Системное имя для отображения в меню.
 * @param {string} [props.userName] - Имя пользователя.
 * @param {string} [props.userSurname] - Фамилия пользователя.
 * @param {ReactNode} props.children - Дочерние элементы, такие как аватар пользователя или элементы меню.
 * @param {() => void} props.onOpenUser - Функция, вызываемая при открытии профиля пользователя.
 * @param {() => void} [props.onLogout] - Функция, вызываемая при выходе из аккаунта.
 * @param {() => void} [props.onLogin] - Функция, вызываемая при входе в аккаунт.
 * @param {() => void} [props.onClickLogo] - Функция, вызываемая при клике на логотип.
 * @param {string} props.currentPath - Текущий путь (URL) для определения активного элемента.
 * @param {boolean} [props.defaultMenuOpen=false] - Флаг, указывающий, должно ли боковое меню быть развернуто по умолчанию.
 * @param {boolean} [props.overlay=false] - Флаг отображения оверлея при открытом подменю.
 * @param {ReactNode} [props.logo] - Кастомный логотип. Если не передан, используется стандартный.
 * @param {boolean} [props.isShowUserControl=true] - Флаг для отображения управления пользователем.
 * @param {boolean} [props.manualExpansion=false] - Управление по кнопке; при keyboardNavigation доступно закрытие по Esc.
 * @param {boolean} [props.keyboardNavigation=false] - Навигация стрелками, активация по Enter или пробелу и закрытие по Esc.
 * @param {string} [props.className] - Дополнительный класс для стилизации компонента.
 * @param {React.CSSProperties} [props.style] - Инлайн-стили для компонента.
 * @returns {JSX.Element} - Компонент Sidebar.
 */

const Sidebar: FC<ISidebarProps> &
  Record<'Avatar', FC<IAvatarProps>> &
  Record<'MenuItem', FC<IMenuItemProps>> &
  Record<'SubmenuItem', FC<ISubmenuItemProps>> = ({
  locale = ELocaleMapping.ru,
  variant = ESidebarVariantMapping.default,
  orientation = ESidebarOrientationMapping.vertical,
  allowFavorites = false,
  isLoggedIn,
  systemName,
  userName,
  userSurname,
  children,
  onOpenUser,
  onLogout,
  onLogin,
  onClickLogo,
  onChangeFavorites = () => {},
  currentPath,
  defaultMenuOpen = false,
  overlay = false,
  logo,
  manualExpansion = false,
  keyboardNavigation = false,
  isShowUserControl = true,
  className,
  style
}) => {
  const isBurger = variant === ESidebarVariantMapping.burger;
  const isVertical = orientation === ESidebarOrientationMapping.vertical;
  const isAdaptive = useIsAdaptive();
  const singlePanel = useIsAdaptive(SIDEBAR_TWO_PANEL_WIDTH);

  const [expanded, setExpanded] = useState(() => {
    if (defaultMenuOpen) return true;
    if (isAdaptive) return false;
    return !isVertical && !isBurger;
  });
  // У обычного горизонтального меню нет кнопки для повторного раскрытия.
  const isExpanded = expanded || (!isVertical && !isAdaptive && !isBurger && !keyboardNavigation);
  const prevIsAdaptiveRef = useRef(isAdaptive);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [submenuItems, setSubmenuItems] = useState<ReactNode | ReactNode[]>(null);
  const [isScrollingDueToClick, setIsScrollingDueToClick] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const collapseButtonRef = useRef<HTMLButtonElement>(null);
  const { nodeRef: adaptiveRootRef, ref: setAdaptiveRoot } = useInertRef(keyboardNavigation && !isExpanded);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const { keyboardRootRef, pendingFocus, submenuParentRef, handleKeyDown } = useKeyboardNavigation({
    keyboardNavigation,
    isAdaptive,
    isVertical,
    isExpanded,
    activeItem,
    getTrigger: () => burgerRef.current || collapseButtonRef.current
  });

  const withKeyboardNavigation = (content: ReactElement) => {
    if (!keyboardNavigation) return content;
    return (
      <div
        ref={keyboardRootRef}
        className={styles.keyboardNavigation}
        onKeyDown={event => handleKeyDown(event, collapseSidebar)}
      >
        {content}
      </div>
    );
  };

  // Только на смене режима, иначе эффект затрёт defaultMenuOpen при монтировании
  useEffect(() => {
    if (prevIsAdaptiveRef.current === isAdaptive) return;
    prevIsAdaptiveRef.current = isAdaptive;
    setExpanded(isAdaptive ? false : !isVertical && !isBurger);
    setActiveItem(null);
    setSubmenuItems(null);
  }, [isAdaptive, isVertical, isBurger]);

  useEffect(() => {
    if (!isAdaptive || !isExpanded) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isAdaptive, isExpanded]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (scrollRef.current) {
        event.preventDefault();
        scrollRef.current.scrollLeft += event.deltaY;
      }
    };

    if (orientation !== ESidebarOrientationMapping.vertical) {
      scrollRef.current?.addEventListener('wheel', handleWheel);
    }

    return () => {
      scrollRef.current?.removeEventListener('wheel', handleWheel);
    };
  }, [orientation]);
  useEffect(() => {
    const handleScroll = () => {
      if (orientation === ESidebarOrientationMapping.horizontal && activeItem !== null && !isScrollingDueToClick) {
        setActiveItem(null);
      }
    };

    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [activeItem, orientation, isScrollingDueToClick]);

  const filterChildrenByComponentType = (children: ReactNode, componentType: string): ReactElement[] => {
    return Children.toArray(children).filter(
      child =>
        isValidElement(child) &&
        typeof child.type !== 'undefined' &&
        'componentType' in (child.type as IComponentWithType) &&
        (child.type as IComponentWithType).componentType === componentType
    ) as ReactElement[];
  };

  const closeSubmenu = () => {
    if (
      keyboardNavigation &&
      pendingFocus.current !== 'trigger' &&
      document.activeElement?.closest('[data-ui-sidebar-submenu]') &&
      keyboardRootRef.current?.contains(document.activeElement)
    ) {
      submenuParentRef.current =
        Array.from(keyboardRootRef.current.querySelectorAll<HTMLElement>('[data-ui-sidebar-menu-item]')).find(
          item => item.title === activeItem
        ) || null;
      pendingFocus.current = 'parent';
    }
    setActiveItem(null);
  };

  const collapseSidebar = () => {
    if (keyboardNavigation && keyboardRootRef.current?.contains(document.activeElement)) {
      pendingFocus.current = 'trigger';
    }
    closeSubmenu();
    setExpanded(false);
  };

  const handleToggleExpansion = () => {
    if (keyboardNavigation && isExpanded) {
      collapseSidebar();
      return;
    }
    if (keyboardNavigation && !isExpanded) pendingFocus.current = 'expandedTrigger';
    setActiveItem(null);
    setExpanded(val => !val);
  };

  const menuItems = useMemo(() => filterChildrenByComponentType(children, 'MenuItem'), [children]);
  const avatar = useMemo(() => filterChildrenByComponentType(children, 'Avatar'), [children]);

  const { topSectionItems, bottomSectionItems } = useMemo(() => {
    const topSectionItems: ReactElement[] = [];
    const bottomSectionItems: ReactElement[] = [];
    for (const item of menuItems) {
      const { position } = item.props as IMenuItemProps;
      if (position === ESidebarPositionMapping.bottom) bottomSectionItems.push(item);
      else topSectionItems.push(item);
    }
    return { topSectionItems, bottomSectionItems };
  }, [menuItems]);

  const actionIcon = isLoggedIn ? IconExitOutlined24 : IconEnterOutlined24;
  const actionTitle = isLoggedIn ? 'Выйти' : 'Войти';
  const handleAction = isLoggedIn ? onLogout : onLogin;

  const renderUserControl = () => {
    if (!isShowUserControl) return null;

    return (
      <UserControl
        isExpanded={isExpanded}
        isVertical={isAdaptive || isVertical}
        isLoggedIn={isLoggedIn}
        userName={userName}
        userSurname={userSurname}
        onOpenUser={onOpenUser}
        onLogin={onLogin}
        onLogout={onLogout}
      >
        {avatar}
      </UserControl>
    );
  };

  const burgerTrigger = (
    <button
      type="button"
      ref={burgerRef}
      data-ui-sidebar-burger
      className={clsx(styles.burger, className)}
      style={style}
      onClick={() => {
        if (keyboardNavigation) pendingFocus.current = 'expandedTrigger';
        setExpanded(true);
      }}
      aria-expanded={false}
      aria-label={COLLAPSE_TEXTS[locale].expand}
      title={COLLAPSE_TEXTS[locale].expand}
    >
      <StaticIcon glyph={IconMenuBurgerOutlined32} containerSize={32} htmlColor="var(--unique-white)" />
    </button>
  );

  if (isAdaptive)
    return withKeyboardNavigation(
      <SidebarProperties.Provider
        value={{
          isExpanded,
          activeItem,
          allowFavorites,
          orientation: ESidebarOrientationMapping.vertical,
          setSubmenuItems,
          setActiveItem,
          isScrollingDueToClick,
          setIsScrollingDueToClick,
          currentPath,
          collapseSidebar,
          onChangeFavorites,
          closeSubmenu,
          manualExpansion,
          keyboardNavigation
        }}
      >
        {!isExpanded && burgerTrigger}
        <CSSTransition
          in={isExpanded}
          nodeRef={adaptiveRootRef}
          timeout={300}
          classNames={{
            enter: styles['adaptiveRoot-enter'],
            enterActive: styles['adaptiveRoot-enter-active'],
            exit: styles['adaptiveRoot-exit'],
            exitActive: styles['adaptiveRoot-exit-active']
          }}
          unmountOnExit
        >
          <div ref={setAdaptiveRoot} className={styles.adaptiveRoot}>
            <div className={styles.adaptiveScrim} data-ui-sidebar-adaptive-scrim />
            <ClickAwayListener
              onClickAway={collapseSidebar}
              className={clsx(styles.adaptiveContent, singlePanel && activeItem && styles['single-panel'], className)}
              style={style}
            >
              <AdaptiveMenu
                covered={singlePanel && Boolean(activeItem)}
                logo={logo}
                systemName={systemName}
                locale={locale}
                isLoggedIn={isLoggedIn}
                onLogin={onLogin}
                onLogout={onLogout}
                onClickLogo={onClickLogo}
                userControl={renderUserControl()}
                topSectionItems={topSectionItems}
                bottomSectionItems={bottomSectionItems}
              />

              {overlay && Boolean(activeItem) && (
                <div className={styles.overlay} onClick={closeSubmenu} data-ui-sidebar-overlay />
              )}

              <Submenu
                backLabel={singlePanel ? COLLAPSE_TEXTS[locale].back : undefined}
                title={activeItem ?? ''}
                isOpen={Boolean(activeItem)}
                orientation={ESidebarOrientationMapping.vertical}
              >
                {submenuItems}
              </Submenu>
            </ClickAwayListener>
          </div>
        </CSSTransition>
      </SidebarProperties.Provider>
    );

  if ((isBurger || (keyboardNavigation && !isVertical)) && !isExpanded) return withKeyboardNavigation(burgerTrigger);

  return withKeyboardNavigation(
    <SidebarProperties.Provider
      value={{
        isExpanded,
        activeItem,
        allowFavorites,
        orientation,
        setSubmenuItems,
        setActiveItem,
        isScrollingDueToClick,
        setIsScrollingDueToClick,
        currentPath,
        collapseSidebar,
        closeSubmenu,
        onChangeFavorites,
        manualExpansion,
        keyboardNavigation
      }}
    >
      <ClickAwayListener
        onClickAway={() => {
          if (manualExpansion) {
            closeSubmenu();
            return;
          }
          collapseSidebar();
        }}
        excludeRef={collapseButtonRef}
        className={clsx(
          styles.root,
          styles[`root-${orientation}`],
          {
            [styles[`root-${orientation}-expanded`]]: isExpanded
          },
          className
        )}
        style={style}
      >
        <div className={clsx(styles.menu, styles[`menu-${orientation}`])} data-ui-sidebar-menu>
          {!isVertical && (isBurger || keyboardNavigation) && (
            <button
              type="button"
              data-ui-sidebar-burger
              className={clsx(styles.burger, styles['burger-expanded'])}
              onClick={collapseSidebar}
              aria-label={COLLAPSE_TEXTS[locale].collapse}
              aria-expanded={true}
            >
              <StaticIcon glyph={IconMenuBurgerOutlined32} containerSize={32} htmlColor="var(--unique-white)" />
            </button>
          )}
          <div className={styles.head}>
            {isVertical && isBurger && (
              <CollapseButton
                ref={collapseButtonRef}
                isExpanded={isExpanded}
                onClick={handleToggleExpansion}
                locale={locale}
              />
            )}
            <div className={clsx(styles.top, { [styles['top-expanded']]: isExpanded })}>
              <div className={styles['top-left']}>
                <div
                  className={clsx(styles.logo, {
                    [styles.clickable]: onClickLogo
                  })}
                  onClick={onClickLogo}
                  data-ui-sidebar-logo
                >
                  {logo || <LogoSvgIcon />}
                </div>
                {isExpanded && systemName && (
                  <Typography
                    variant="Body1-Medium"
                    color="var(--unique-white)"
                    className={styles.company}
                    title={systemName}
                  >
                    {systemName}
                  </Typography>
                )}
              </div>
              {isExpanded && isVertical && handleAction && (
                <Button
                  type="button"
                  size="s"
                  color="ghost"
                  variant="secondary"
                  className={clsx(styles.head, styles.auth)}
                  onClick={handleAction}
                  iconButton={<StaticIcon glyph={actionIcon} htmlColor="var(--unique-white)" />}
                  title={actionTitle}
                  data-ui-sidebar-action-button
                />
              )}
            </div>
          </div>

          {isVertical && renderUserControl()}

          <Scrollbar className={clsx(styles.body, styles[`body-${orientation}`], styles.scrollbar)} ref={scrollRef}>
            {isVertical ? (
              <>
                <div className={styles.topSection} data-ui-sidebar-top-section>
                  {topSectionItems}
                </div>
                <div className={styles.bottomSection} data-ui-sidebar-bottom-section>
                  {bottomSectionItems}
                </div>
              </>
            ) : (
              menuItems
            )}
          </Scrollbar>

          {isVertical && !isBurger && (
            <CollapseButton
              ref={collapseButtonRef}
              isExpanded={isExpanded}
              onClick={handleToggleExpansion}
              locale={locale}
            />
          )}
        </div>

        {overlay && Boolean(activeItem) && (
          <div className={styles.overlay} onClick={closeSubmenu} data-ui-sidebar-overlay />
        )}

        <Submenu title={activeItem ?? ''} isOpen={Boolean(activeItem)} orientation={orientation}>
          {submenuItems}
        </Submenu>
      </ClickAwayListener>
    </SidebarProperties.Provider>
  );
};

Sidebar.Avatar = Avatar;
Sidebar.MenuItem = MenuItem;
Sidebar.SubmenuItem = SubmenuItem;

export { Sidebar };
export default Sidebar;
