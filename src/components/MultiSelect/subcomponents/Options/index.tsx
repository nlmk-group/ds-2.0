import React, { Children, cloneElement, CSSProperties, FC, isValidElement, RefObject, useState } from 'react';
import { createPortal } from 'react-dom';

import { useFloatingReferenceSync } from '@components/declaration/hooks';
import IconCancelOutlined16 from '@components/Icon/IconsDirectory/System/CancelOutlined/16';
import StaticIcon from '@components/Icon/StaticIcon';
import { Box, Checkbox, ClickAwayListener, List, Typography } from '@components/index';
import OptionItem from '@components/OptionItem';
import { IOptionItemProps } from '@components/OptionItem/types';
import { SelectSheet, SelectSheetProps } from '@components/SelectAdaptive/SelectSheet';
import { useSelectViewport } from '@components/SelectAdaptive/useSelectViewport';
import Spinner from '@components/Spinner';
import { autoUpdate, flip, size as floatingSize, limitShift, offset, shift, useFloating } from '@floating-ui/react';

import { IOptionsProps } from './types';

import styles from './Options.module.scss';

import { useMultiSelectContext } from '../../context';

const OPTION_ITEM_HEIGHT_MAP = {
  m: 40,
  s: 32,
  xs: 32
};
const MENU_PADDING = 16;

const Options: FC<IOptionsProps & { sheet: Omit<SelectSheetProps, 'children'>; loading?: boolean }> = ({
  children,
  menuStyle,
  sheet,
  loading
}) => {
  const { mobile, touch } = useSelectViewport();
  const {
    isOpen,
    inputRef,
    arrowButtonRef,
    menuWidth,
    withPortal,
    menuRef,
    portalContainerId,
    scrollingItems,
    setIsOpen,
    setFocusedIndex,
    focusedIndex,
    selectedOptions,
    toggleOption,
    selectAll,
    showSelectAll,
    selectAllLabel,
    isAllSelected,
    isPartiallySelected,
    noOptionsText,
    size
  } = useMultiSelectContext();

  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [isPositioned, setIsPositioned] = useState(false);

  const { refs, floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    middleware: [
      offset(4),
      flip({ fallbackPlacements: ['top-start'] }),
      shift({ limiter: limitShift(), padding: 8 }),
      floatingSize({
        padding: 8,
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
        const isSelected = selectedOptions.includes(child.props.value);

        return cloneElement(child, {
          id: `${inputRef.current?.id}-option-${index}`,
          isFocused: index === focusedIndex,
          isSelected,
          size,
          ...(mobile
            ? {
                children: (
                  <>
                    <span aria-hidden="true" style={{ pointerEvents: 'none', flexShrink: 0 }}>
                      <Checkbox checked={isSelected} onChange={() => {}} tabIndex={-1} />
                    </span>
                    <span data-ui-select-option-content>{child.props.children ?? label}</span>
                  </>
                )
              }
            : {}),
          onSelect: () => toggleOption(child.props.value, label)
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
      ...menuStyle,
      visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility']
    };

    return baseStyles as CSSProperties;
  };

  const loadingContent = (
    <div role="status" aria-label="Загрузка">
      <Spinner />
    </div>
  );
  const sheetContent = childrenWithProps.length ? childrenWithProps : <Typography>{noOptionsText}</Typography>;
  if (mobile)
    return (
      <SelectSheet {...sheet}>
        {showSelectAll && !loading && (
          <OptionItem
            value="__select-all__"
            label={selectAllLabel}
            isSelected={isAllSelected}
            onSelect={selectAll}
            size={size}
          >
            <span aria-hidden="true" style={{ pointerEvents: 'none', flexShrink: 0 }}>
              <Checkbox checked={isAllSelected} indeterminate={isPartiallySelected} onChange={() => {}} tabIndex={-1} />
            </span>
            <span data-ui-select-option-content>{selectAllLabel}</span>
          </OptionItem>
        )}
        {loading ? loadingContent : sheetContent}
      </SelectSheet>
    );

  const menu = (
    <ClickAwayListener onClickAway={handleClickAway} excludeRef={[inputRef, arrowButtonRef]}>
      <List
        ref={el => {
          if (!el) return;
          if (menuRef && typeof menuRef === 'object') {
            (menuRef as RefObject<HTMLElement | null>).current = el;
          }
          setPopperElement(el);
        }}
        style={getMenuStyles()}
        className={styles.options}
        data-popper-placement={placement}
        data-ui-multi-select-options
        role="listbox"
        id={sheet.listId}
        aria-multiselectable="true"
      >
        {showSelectAll && !loading && (
          <Checkbox
            className={styles.selectAll}
            label={selectAllLabel}
            checked={isAllSelected}
            indeterminate={isPartiallySelected}
            onChange={selectAll}
            data-size={size}
            data-ui-multi-select-select-all
          />
        )}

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
              data-ui-multi-select-no-options
            >
              <StaticIcon glyph={IconCancelOutlined16} containerSize={16} color="error" />
              <Typography variant="Body1-Medium" color="var(--steel-90)">
                {noOptionsText ?? 'Ничего не найдено'}
              </Typography>
            </Box>
          ))}
      </List>
    </ClickAwayListener>
  );

  return withPortal ? createPortal(menu, document.getElementById(portalContainerId) ?? document.body) : menu;
};

export default Options;
