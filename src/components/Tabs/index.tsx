import React, { FC, isValidElement, useEffect, useLayoutEffect, useRef, useState } from 'react';

import Button from '@components/Button';
import Icon from '@components/Icon';
import IconChevronArrowLeftOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowLeftOutlined/24';
import IconChevronArrowRightOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/24';
import { TIconProps } from '@components/Icon/types';
import Tooltip from '@components/Tooltip';
import { ITooltipProps } from '@components/Tooltip/types';
import clsx from 'clsx';

import { ITabsProps } from './types';

import styles from './Tabs.module.scss';

import { ETabsIndicatorPosition, ETabsOrientation, ETabsTabPosition } from './enums';
import { getDefaultIndicatorPosition } from './helpers';
import Tab from './subcomponents/Tab';
import { ITabProps } from './subcomponents/Tab/types';

/**
 * Компонент Tabs предоставляет вкладки с возможностью прокр��тки.
 * Поддерживает горизонтальную и вертикальную ориентацию.
 *
 * @param {object} props - Свойства компонента Tabs.
 * @param {JSX.Element | JSX.Element[]} props.children - Дочерние элементы (вкл��дки).
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @param {boolean} [props.scrollable] - Включает возможность прокрутки вкладо��.
 * @param {ETabsOrientation} [props.orientation] - Ориентация табов.
 * @param {ETabsTabPosition} [props.tabPosition] - Позиция панели табов (для вертикального режима).
 * @param {number} [props.maxTabWidth] - Максимальная ширина таба в вертикальном режиме (px).
 * @returns {JSX.Element} - Компонент Tabs.
 */

const Tabs: FC<ITabsProps> &
  Record<'Tab', FC<ITabProps>> &
  Record<'Tooltip', FC<ITooltipProps>> &
  Record<'Icon', FC<TIconProps>> = ({
  children,
  className,
  scrollable,
  orientation = ETabsOrientation.horizontal,
  tabPosition = ETabsTabPosition.left,
  maxTabWidth,
  indicatorPosition
}) => {
  const isVertical = orientation === ETabsOrientation.vertical;
  const hasFixedWidth = isVertical && typeof maxTabWidth === 'number';

  const [isCompactViewport, setIsCompactViewport] = useState(false);

  useLayoutEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const media = window.matchMedia('(max-width: 1024px)');
    const updateViewport = () => setIsCompactViewport(media.matches);

    updateViewport();
    if (media.addEventListener) {
      media.addEventListener('change', updateViewport);
      return () => media.removeEventListener('change', updateViewport);
    }

    media.addListener(updateViewport);
    return () => media.removeListener(updateViewport);
  }, []);

  const isResponsiveVertical = isVertical && isCompactViewport;
  const effectiveOrientation = isResponsiveVertical ? ETabsOrientation.horizontal : orientation;
  const effectiveHasFixedWidth = hasFixedWidth && !isResponsiveVertical;

  const resolvedIndicatorPosition = indicatorPosition || getDefaultIndicatorPosition(effectiveOrientation, tabPosition);
  const isTopIndicator = resolvedIndicatorPosition === ETabsIndicatorPosition.top;

  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabsWrapperRef = useRef<HTMLDivElement>(null);
  const [isScrolledLeft, setIsScrolledLeft] = useState(true);
  const [isScrolledRight, setIsScrolledRight] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const scrollAmount = 200;

  const scrollLeft = () => {
    if (tabsContainerRef.current) {
      tabsContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (tabsContainerRef.current) {
      tabsContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const updateScrollState = () => {
    const container = tabsContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const maxScrollLeft = scrollWidth - clientWidth;

    setIsOverflowing(scrollWidth > clientWidth);
    setIsScrolledLeft(scrollLeft <= 0);
    setIsScrolledRight(scrollLeft >= maxScrollLeft - 1);
  };

  useEffect(() => {
    if (isVertical && !isResponsiveVertical) return;

    updateScrollState();

    const container = tabsContainerRef.current;
    const wrapper = tabsWrapperRef.current;
    if (!container || !wrapper || typeof ResizeObserver !== 'function') return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(container);
    observer.observe(wrapper);

    return () => observer.disconnect();
  }, [isVertical, isResponsiveVertical, children]);

  // Горизонтальный скролл включается автоматически при переполнении,
  // либо принудительно через prop scrollable (для обратной совместимости).
  const showHorizontalScroll = (!isVertical || isResponsiveVertical) && (isOverflowing || scrollable === true);

  const tabs = React.Children.toArray(children).filter(
    child => isValidElement<ITabProps>(child) && child.type === Tab
  ) as React.ReactElement<ITabProps>[];
  const enabled = tabs.filter(tab => !tab.props.disabled && tab.props['aria-disabled'] !== true);
  const entry = enabled.find(tab => tab.props.active) ?? enabled[0];
  let tabIndex = 0;
  const handleNavigation = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented) return;
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(':scope > [role="tab"]:not([aria-disabled="true"])')
    );
    const current = items.indexOf(event.target as HTMLElement);
    if (current < 0) return;
    const previous = effectiveOrientation === ETabsOrientation.vertical ? 'ArrowUp' : 'ArrowLeft';
    const next = effectiveOrientation === ETabsOrientation.vertical ? 'ArrowDown' : 'ArrowRight';
    let index: number;
    switch (event.key) {
      case previous:
        index = (current + items.length - 1) % items.length;
        break;
      case next:
        index = (current + 1) % items.length;
        break;
      case 'Home':
        index = 0;
        break;
      case 'End':
        index = items.length - 1;
        break;
      case 'Enter':
      case ' ':
        index = current;
        break;
      default:
        return;
    }
    event.preventDefault();
    items[index].focus();
    items[index].click();
  };

  const childrenWithProps = React.Children.map(children, child => {
    if (isValidElement<ITabProps>(child) && child.type === Tab) {
      return React.cloneElement(child, {
        tabIndex: tabs[tabIndex++] === entry ? 0 : -1,
        orientation: effectiveOrientation,
        indicatorPosition: resolvedIndicatorPosition,
        fixedWidth: effectiveHasFixedWidth
      });
    }
    return child;
  });

  const containerStyle = effectiveHasFixedWidth
    ? ({ '--tabs-max-tab-width': `${maxTabWidth}px` } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={clsx(
        styles['tabs-container'],
        {
          [styles['tabs-container--vertical']]: isVertical && !isResponsiveVertical,
          [styles['tabs-container--responsive-vertical']]: isResponsiveVertical,
          [styles[`tabs-container--position-${tabPosition}`]]: isVertical
        },
        className
      )}
      style={containerStyle}
    >
      {showHorizontalScroll && !isScrolledLeft && (
        <Button
          type="button"
          color="ghost"
          variant="secondary"
          size="s"
          className={styles['scroll-arrow-left']}
          aria-label="Прокрутить вкладки влево"
          onClick={scrollLeft}
          iconButton={<IconChevronArrowLeftOutlined24 />}
          data-ui-tabs-button-scroll-left
        />
      )}
      <div
        className={clsx({
          [styles.scrollable]: !isVertical || isResponsiveVertical,
          [styles['scrollable--vertical']]: isVertical && !isResponsiveVertical && scrollable
        })}
        onScroll={!isVertical || isResponsiveVertical ? updateScrollState : undefined}
        ref={!isVertical || isResponsiveVertical ? tabsContainerRef : undefined}
        data-ui-tabs
      >
        <div
          role="tablist"
          aria-orientation={effectiveOrientation}
          onKeyDown={handleNavigation}
          ref={!isVertical || isResponsiveVertical ? tabsWrapperRef : undefined}
          className={clsx(styles['tabs-wrapper'], {
            [styles['tabs-wrapper__scrollable']]: !isVertical || isResponsiveVertical,
            [styles['tabs-wrapper--vertical']]: isVertical && !isResponsiveVertical,
            [styles['tabs-wrapper--vertical-fixed']]: effectiveHasFixedWidth,
            [styles['tabs-wrapper--top']]: isTopIndicator
          })}
        >
          {childrenWithProps}
        </div>
      </div>
      {showHorizontalScroll && !isScrolledRight && (
        <Button
          type="button"
          color="ghost"
          variant="secondary"
          size="s"
          className={styles['scroll-arrow-right']}
          aria-label="Прокрутить вкладки вправо"
          onClick={scrollRight}
          iconButton={<IconChevronArrowRightOutlined24 />}
          data-ui-tabs-button-scroll-right
        />
      )}
    </div>
  );
};

Tabs.Tab = Tab;
Tabs.Tooltip = Tooltip;
Tabs.Icon = Icon;

export default Tabs;
