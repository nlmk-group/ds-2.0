import React, { Children, cloneElement, CSSProperties, FC, isValidElement, RefObject, useState } from 'react';
import { createPortal } from 'react-dom';

import Box from '@components/Box';
import Button from '@components/Button';
import Checkbox from '@components/Checkbox';
import ClickAwayListener from '@components/ClickAwayListener';
import { useFloatingReferenceSync } from '@components/declaration/hooks';
import { resolvePortalDensity, useDensityContext } from '@components/Density';
import IconCancelOutlined16 from '@components/Icon/IconsDirectory/System/CancelOutlined/16';
import StaticIcon from '@components/Icon/StaticIcon';
import Input from '@components/Input';
import List from '@components/List';
import { IOptionItemProps } from '@components/OptionItem/types';
import Spinner from '@components/Spinner';
import Typography from '@components/Typography';
import { OverlaySheet, useIsSheetPresentation } from '@components/utils/OverlaySheet';
import { autoUpdate, flip, limitShift, offset, shift, useFloating } from '@floating-ui/react';

import { IOptionsProps } from './types';

import styles from './Options.module.scss';

import { useMultiSelectContext } from '../../context';

const OPTION_ITEM_HEIGHT_MAP = {
  m: 'var(--ds-option-height-m, 40px)',
  s: 'var(--ds-option-height-s, 32px)',
  xs: 'var(--ds-option-height-xs, 28px)'
} as const;
const MENU_PADDING = 16;

const Options: FC<IOptionsProps> = ({ children, loading = false, menuStyle }) => {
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
    size,
    label,
    searchable,
    searchTerm,
    setSearchTerm,
    presentation,
    closeMenu
  } = useMultiSelectContext();

  const isSheet = useIsSheetPresentation(presentation);
  const contextDensity = useDensityContext();
  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [isPositioned, setIsPositioned] = useState(false);

  const { refs, floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    middleware: [offset(4), flip({ fallbackPlacements: ['top-start'] }), shift({ limiter: limitShift(), padding: 8 })],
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
          isFocused: index === focusedIndex,
          isSelected,
          size,
          onSelect: () => toggleOption(child.props.value, label)
        });
      }
      return child;
    }) || [];

  const selectAllNode = showSelectAll && !loading && (
    <Checkbox
      className={styles.selectAll}
      label={selectAllLabel}
      checked={isAllSelected}
      indeterminate={isPartiallySelected}
      onChange={selectAll}
      data-size={size}
      data-ui-multi-select-select-all
    />
  );

  const emptyStateNode = (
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
  );

  let optionsContent: React.ReactNode = emptyStateNode;
  if (loading) {
    optionsContent = (
      <div className={styles.loading} role="status" aria-label="Загрузка">
        <Spinner />
      </div>
    );
  } else if (childrenWithProps.length > 0) {
    optionsContent = childrenWithProps;
  }

  const optionElements = Children.toArray(loading ? null : children).filter(
    (child): child is React.ReactElement<IOptionItemProps> =>
      isValidElement<IOptionItemProps>(child) && typeof child.type !== 'string'
  );

  const handleSheetKeyDown: React.KeyboardEventHandler<HTMLDivElement> = event => {
    if (loading || !optionElements.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setFocusedIndex(prev => (prev + 1) % optionElements.length);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setFocusedIndex(prev => (prev <= 0 ? optionElements.length - 1 : prev - 1));
      return;
    }
    if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
      const targetOption = optionElements[focusedIndex];
      if (targetOption && !targetOption.props.disabled) {
        event.preventDefault();
        const optionLabel =
          targetOption.props.label ||
          (typeof targetOption.props.children === 'string' ? targetOption.props.children : '');
        toggleOption(targetOption.props.value, optionLabel);
      }
    }
  };

  if (isSheet) {
    const sheetDensity = resolvePortalDensity(contextDensity, inputRef.current);
    return (
      <OverlaySheet
        isOpen={isOpen}
        title={label || 'Выберите значения'}
        onClose={closeMenu}
        density={sheetDensity}
        portalContainerId={portalContainerId}
        fixedHeight={searchable}
        onKeyDown={handleSheetKeyDown}
        footer={
          <div className={styles['sheet-footer']}>
            <Typography variant="Body2-Medium" color="var(--steel-70)">
              Выбрано: {selectedOptions.length}
            </Typography>
            <Button type="button" style={{ width: '100%' }} onClick={closeMenu}>
              Готово
            </Button>
          </div>
        }
      >
        {searchable && (
          <div className={styles['sheet-search']}>
            <Input
              label="Поиск"
              value={searchTerm}
              reset={Boolean(searchTerm)}
              onReset={() => setSearchTerm('')}
              onChange={e => {
                setSearchTerm(e.target.value);
                setFocusedIndex(-1);
              }}
            />
          </div>
        )}
        <div className={styles['sheet-list']} data-ui-multi-select-options>
          {selectAllNode}
          {loading ? (
            optionsContent
          ) : (
            <div role="listbox" aria-multiselectable="true">
              {optionsContent}
            </div>
          )}
        </div>
      </OverlaySheet>
    );
  }

  const getMenuStyles = () => {
    const optionHeight =
      OPTION_ITEM_HEIGHT_MAP[size as keyof typeof OPTION_ITEM_HEIGHT_MAP] || OPTION_ITEM_HEIGHT_MAP.m;
    const baseStyles = {
      width: withPortal ? menuWidth || inputRef.current?.offsetWidth : '100%',
      maxHeight: `calc(${optionHeight} * ${scrollingItems} + ${MENU_PADDING}px)`,
      ...floatingStyles,
      ...menuStyle,
      visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility']
    };

    return baseStyles as CSSProperties;
  };

  const portalDensity = withPortal ? resolvePortalDensity(contextDensity, inputRef.current) : undefined;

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
        data-density={portalDensity}
        data-popper-placement={placement}
        data-ui-multi-select-options
      >
        {selectAllNode}
        {optionsContent}
      </List>
    </ClickAwayListener>
  );

  return withPortal ? createPortal(menu, document.getElementById(portalContainerId) ?? document.body) : menu;
};

export default Options;
