import React, { Children, cloneElement, CSSProperties, FC, isValidElement, RefObject, useState } from 'react';
import { createPortal } from 'react-dom';

import { useFloatingReferenceSync } from '@components/declaration/hooks';
import IconCancelOutlined16 from '@components/Icon/IconsDirectory/System/CancelOutlined/16';
import IconDoneCheckOutlined24 from '@components/Icon/IconsDirectory/System/DoneCheckOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import { Box, ClickAwayListener, List, Typography } from '@components/index';
import { IOptionItemProps } from '@components/OptionItem/types';
import { SelectSheet, SelectSheetProps } from '@components/SelectAdaptive/SelectSheet';
import { useSelectViewport } from '@components/SelectAdaptive/useSelectViewport';
import Spinner from '@components/Spinner';
import { autoUpdate, flip, size as floatingSize, limitShift, offset, shift, useFloating } from '@floating-ui/react';

import { IOptionsProps } from './types';

import styles from './Options.module.scss';

import { MENU_OFFSET } from '../../constants';
import { useSelectContext } from '../../context';

const OPTION_ITEM_HEIGHT_MAP = {
  m: 40,
  s: 32,
  xs: 32
};
const MENU_PADDING = 16;

const Options: FC<IOptionsProps & { sheet: Omit<SelectSheetProps, 'children'>; loading?: boolean }> = ({
  children,
  sheet,
  loading
}) => {
  const { mobile, touch } = useSelectViewport();
  const {
    isOpen,
    inputRef,
    arrowButtonRef,
    resetIconRef,
    menuWidth,
    withPortal,
    menuRef,
    portalContainerId,
    scrollingItems,
    setIsOpen,
    setFocusedIndex,
    focusedIndex,
    selectedOption,
    setSelectedOption,
    setSelectedLabel,
    size,
    clearSearchOnSelect,
    setSearchTerm,
    noOptionsText
  } = useSelectContext();

  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [isPositioned, setIsPositioned] = useState(false);

  const { refs, floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    middleware: [
      offset(MENU_OFFSET),
      flip({ fallbackPlacements: ['top-start'] }),
      shift({ limiter: limitShift(), padding: MENU_OFFSET }),
      floatingSize({
        padding: MENU_OFFSET,
        apply: ({ availableHeight, elements }) => {
          const rowHeight = touch ? 48 : OPTION_ITEM_HEIGHT_MAP[size];
          elements.floating.style.maxHeight = `${Math.max(0, Math.min(availableHeight, rowHeight * scrollingItems + MENU_PADDING))}px`;
        }
      })
    ],
    whileElementsMounted: autoUpdate
  });

  useFloatingReferenceSync(inputRef, popperElement, refs, setIsPositioned);

  if (!isOpen) return null;

  const handleClickAway = () => {
    if (isOpen) {
      setIsOpen(false);
      setFocusedIndex(-1);
    }
  };

  const childrenWithProps =
    Children.map(loading ? null : children, (child, index) => {
      if (isValidElement<IOptionItemProps>(child) && typeof child.type !== 'string') {
        const label = child.props.label || (typeof child.props.children === 'string' ? child.props.children : '');
        const isSelected = selectedOption === child.props.value;

        return cloneElement(child, {
          id: `${inputRef.current?.id}-option-${index}`,
          isFocused: index === focusedIndex,
          isSelected,
          size,
          ...(mobile
            ? {
                children: (
                  <>
                    <span style={{ flex: 1, minWidth: 0 }}>{child.props.children ?? label}</span>
                    {isSelected && <IconDoneCheckOutlined24 />}
                  </>
                )
              }
            : {}),
          onSelect: () => {
            setSelectedOption(child.props.value);
            setSelectedLabel(label);
            if (clearSearchOnSelect) {
              setSearchTerm('');
            }
            setIsOpen(false);
          }
        });
      }
      return child;
    }) || [];

  const getMenuStyles = () => {
    const optionHeight = touch ? 48 : OPTION_ITEM_HEIGHT_MAP[size as keyof typeof OPTION_ITEM_HEIGHT_MAP] || 40;
    const baseStyles = {
      width: withPortal ? menuWidth || inputRef.current?.offsetWidth : '100%',
      maxHeight: `${optionHeight * scrollingItems + MENU_PADDING}px`,
      ...floatingStyles,
      visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility']
    };
    return baseStyles;
  };

  const loadingContent = (
    <div className={styles.loading} role="status" aria-label="Загрузка">
      <Spinner />
    </div>
  );
  const sheetContent = childrenWithProps.length ? childrenWithProps : <Typography>{noOptionsText}</Typography>;
  if (mobile) return <SelectSheet {...sheet}>{loading ? loadingContent : sheetContent}</SelectSheet>;

  const menu = (
    <ClickAwayListener onClickAway={handleClickAway} excludeRef={[inputRef, arrowButtonRef, resetIconRef]}>
      <List
        ref={el => {
          if (!el) return;

          if (menuRef && typeof menuRef === 'object') {
            (menuRef as RefObject<HTMLElement | null>).current = el;
          }
          setPopperElement(el);
        }}
        style={getMenuStyles() as CSSProperties}
        className={styles.options}
        data-popper-placement={placement}
        data-ui-select-options
        role="listbox"
        id={sheet.listId}
      >
        {loading && loadingContent}
        {!loading &&
          (childrenWithProps.length > 0 ? (
            childrenWithProps
          ) : (
            <Box
              className={styles['not-found-item']}
              alignItems="center"
              gap={8}
              flexDirection="row"
              data-ui-select-no-options
            >
              <StaticIcon glyph={IconCancelOutlined16} containerSize={16} color="error" />
              <Typography variant="Body1-Medium" color="var(--steel-90)">
                {noOptionsText}
              </Typography>
            </Box>
          ))}
      </List>
    </ClickAwayListener>
  );

  return withPortal ? createPortal(menu, document.getElementById(portalContainerId) ?? document.body) : menu;
};

export default Options;
