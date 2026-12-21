import React, { Children, FC, isValidElement, useContext, useEffect, useMemo, useState } from 'react';
import { CSSTransition } from 'react-transition-group';

import IconChevronArrowLeftOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowLeftOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import { useInertRef } from '@components/Sidebar/hooks/useInertRef';
import Switch from '@components/Switch';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './Submenu.module.scss';

import { SidebarProperties, SubmenuProperties } from '../../context';
import { ESidebarOrientationMapping } from '../../enums';
import { useFavorites } from '../../hooks';
import { ISidebarProperties, ISubmenuProps } from '../../types';

const SPACE_KEY = ' ';

const Submenu: FC<ISubmenuProps> = ({ isOpen, title, orientation, children, backLabel }) => {
  const { allowFavorites, onChangeFavorites, keyboardNavigation, closeSubmenu } =
    useContext<ISidebarProperties>(SidebarProperties);
  const { handleFavorites, checkIsFavorite, checkChildIsFavorite, favorites } = useFavorites();
  const [showFavorites, setShowFavorites] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const isVertical = orientation === ESidebarOrientationMapping.vertical;
  const isKeyboardHidden = (keyboardNavigation || Boolean(backLabel)) && !isOpen;

  const { nodeRef, ref } = useInertRef(isKeyboardHidden);
  const favoritesChildren = useMemo(
    () =>
      Children.toArray(children).filter(
        child => isValidElement(child) && checkChildIsFavorite((child.props as any).id)
      ),
    [children, checkChildIsFavorite]
  );

  const favoritesRender = () => {
    return favoritesChildren.length > 0 ? (
      favoritesChildren
    ) : (
      <div className={styles['favorites-empty']}>
        <Typography variant="Body1-Medium" color="var(--steel-60)" className={styles.emptyFavorites}>
          Раздел избранного пуст
        </Typography>
      </div>
    );
  };

  useEffect(() => {
    setActiveItem(null);
  }, [title]);

  useEffect(() => {
    onChangeFavorites(favorites);
  }, [favorites]);

  let favoritesContent;

  if (showFavorites && favoritesChildren.length > 0) {
    favoritesContent = (
      <div className={clsx(styles['body'], { [styles['body-fluid']]: !isVertical })}>{favoritesRender()}</div>
    );
  } else if (showFavorites && favoritesChildren.length === 0) {
    favoritesContent = (
      <div className={clsx(styles['body-favorite'], { [styles['body-fluid']]: !isVertical })}>{favoritesRender()}</div>
    );
  } else {
    favoritesContent = <div className={clsx(styles.body, { [styles['body-fluid']]: !isVertical })}>{children}</div>;
  }
  return (
    <CSSTransition
      in={isOpen}
      nodeRef={nodeRef}
      timeout={backLabel ? 0 : 300}
      classNames={
        backLabel
          ? {}
          : {
              enter: styles[`submenu-${orientation}-enter`],
              enterActive: styles[`submenu-${orientation}-enter-active`],
              exit: styles[`submenu-${orientation}-exit`],
              exitActive: styles[`submenu-${orientation}-exit-active`]
            }
      }
      unmountOnExit
    >
      <div
        className={clsx(styles.submenu, backLabel ? styles['single-panel'] : styles[`submenu-${orientation}`], {
          [styles['submenu-fluid']]: !isVertical
        })}
        ref={ref}
        data-ui-sidebar-submenu
        aria-hidden={isKeyboardHidden ? true : undefined}
      >
        <div className={styles.top}>
          {backLabel && (
            <button
              type="button"
              className={styles.back}
              onClick={closeSubmenu}
              aria-label={backLabel}
              title={backLabel}
              data-ui-sidebar-back
            >
              <StaticIcon glyph={IconChevronArrowLeftOutlined24} containerSize={24} htmlColor="var(--steel-90)" />
            </button>
          )}
          <Typography title={title} variant="Body-Bold" color="var(--steel-90)" className={styles.title}>
            {title}
          </Typography>
          {allowFavorites && (
            <div
              className={styles['switch-position']}
              data-ui-sidebar-favorites
              {...(keyboardNavigation && {
                'tabIndex': 0,
                'role': 'switch',
                'aria-label': 'Избранное',
                'aria-checked': showFavorites
              })}
              onKeyDown={
                keyboardNavigation
                  ? event => {
                      if (event.defaultPrevented || event.target !== event.currentTarget) return;
                      if (event.key === 'Enter' || event.key === SPACE_KEY) {
                        event.preventDefault();
                        setShowFavorites(prev => !prev);
                      }
                    }
                  : undefined
              }
            >
              <div aria-hidden={keyboardNavigation ? true : undefined}>
                <Switch checked={showFavorites} onChange={() => setShowFavorites(prev => !prev)} label="Избранное" />
              </div>
            </div>
          )}
        </div>
        <SubmenuProperties.Provider
          value={{
            showFavorites,
            activeItem,
            handleFavorites,
            checkChildIsFavorite,
            checkIsFavorite,
            setActiveItem,
            setSubmenuItems: () => {}
          }}
        >
          {favoritesContent}
        </SubmenuProperties.Provider>
      </div>
    </CSSTransition>
  );
};

export default Submenu;
