import React, { CSSProperties, FC, RefObject, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import Box from '@components/Box';
import ClickAwayListener from '@components/ClickAwayListener';
import { useFloatingReferenceSync } from '@components/declaration/hooks';
import { resolvePortalDensity, useDensityContext } from '@components/Density';
import IconCancelOutlined16 from '@components/Icon/IconsDirectory/System/CancelOutlined/16';
import StaticIcon from '@components/Icon/StaticIcon';
import Spinner from '@components/Spinner';
import Typography from '@components/Typography';
import { autoUpdate, flip, limitShift, offset, shift, useFloating } from '@floating-ui/react';
import clsx from 'clsx';

import { IAutocompleteDropdownProps } from './types';

import styles from './AutocompleteDropdown.module.scss';

import { AutocompleteContext } from '../../context';
import { boldReactElement, boldString } from '../../helpers';
import AutocompleteItem from '../AutocompleteItem';

const AutocompleteDropdown: FC<IAutocompleteDropdownProps> = ({ className, style }) => {
  const {
    portalContainerId,
    isOpen,
    withPortal,
    inputRef,
    wrapperRef,
    isLoading,
    showCreateItem,
    onCreateItem,
    currentItems,
    inputValue,
    highlightedIndex,
    selectedItems = [],
    createItemText,
    onSelectMenuItem,
    noResultsText,
    targetRef,
    showTooltip,
    renderLabel,
    totalText,
    showTotalCount,
    showEmptyDropdown,
    handleClickAway
  } = useContext(AutocompleteContext);

  const contextDensity = useDensityContext();
  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [isPositioned, setIsPositioned] = useState(false);
  const portalContainer = document.getElementById(portalContainerId) as HTMLElement;

  const { refs, floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    middleware: [offset(4), flip({ fallbackPlacements: ['top-start'] }), shift({ limiter: limitShift(), padding: 8 })],
    whileElementsMounted: autoUpdate
  });

  useFloatingReferenceSync(inputRef, popperElement, refs, setIsPositioned);

  useEffect(() => {
    if (highlightedIndex < 0) return;

    const menuItems = wrapperRef.current?.querySelectorAll(`.${styles['menu-item']}`);

    if (menuItems && menuItems[highlightedIndex]) {
      menuItems[highlightedIndex].scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex]);

  if (!isOpen) return null;

  const rect = inputRef?.current?.getBoundingClientRect();
  const getMenuStyles = (): CSSProperties => {
    const baseStyles: CSSProperties = {
      width: rect?.width,
      ...floatingStyles,
      visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility']
    };

    return baseStyles;
  };

  const hasItems = (currentItems ?? []).length > 0;
  const portalDensity = withPortal ? resolvePortalDensity(contextDensity, inputRef?.current ?? null) : undefined;

  const menu = (
    <ClickAwayListener onClickAway={handleClickAway} excludeRef={inputRef}>
      <div
        ref={el => {
          if (!el) return;

          if (wrapperRef && typeof wrapperRef === 'object') {
            (wrapperRef as RefObject<HTMLElement | null>).current = el;
          }
          setPopperElement(el);
        }}
        className={clsx(styles.card, className)}
        style={{ ...getMenuStyles(), ...style }}
        data-density={portalDensity}
        data-popper-placement={placement}
        data-ui-autocomplete-dropdown
      >
        {!isLoading && (
          <Box flexDirection="column" gap={0} data-ui-autocomplete-content>
            {showCreateItem && inputValue && (
              <AutocompleteItem
                key="__create_item__"
                className={styles['menu-item']}
                onClick={() => onCreateItem?.(inputValue)}
                value={inputValue}
                highlighted={highlightedIndex === 0}
                data-ui-autocomplete-create-item
              >
                {createItemText?.(inputValue) ?? `Добавить: ${inputValue}`}
              </AutocompleteItem>
            )}

            {hasItems ? (
              <>
                {showTotalCount && (
                  <Typography
                    className={styles.total}
                    variant="Caption-Medium"
                    color="var(--steel-90)"
                    data-ui-autocomplete-total
                  >
                    {totalText} {currentItems?.length}
                  </Typography>
                )}

                {currentItems?.map((item, index) => {
                  if (!item.label) return null;
                  const trimmedSubstr = inputValue.trim();
                  const label = renderLabel
                    ? boldReactElement(renderLabel(item), trimmedSubstr)
                    : boldString(item.label || '', trimmedSubstr);

                  const isDisabled =
                    item.disabled || Boolean(selectedItems?.some(selectedItem => selectedItem.value === item.value));

                  return (
                    <AutocompleteItem
                      key={item.id}
                      disabled={isDisabled}
                      className={styles['menu-item']}
                      onClick={() => onSelectMenuItem?.(item)}
                      value={item.name || ''}
                      highlighted={index === highlightedIndex}
                      hint={showTooltip ? item.label : ''}
                      data-ui-autocomplete-item
                    >
                      {label}
                    </AutocompleteItem>
                  );
                })}
              </>
            ) : (
              showEmptyDropdown && (
                <Box flexDirection="column" data-ui-autocomplete-empty>
                  <Box
                    gap={8}
                    flexDirection="row"
                    className={styles['not-found-item']}
                    alignItems="center"
                    data-ui-autocomplete-no-results
                  >
                    <StaticIcon color="error" glyph={IconCancelOutlined16} containerSize={16} />
                    <Typography variant="Body1-Medium" color="var(--steel-90)">
                      {noResultsText ?? 'Ничего не найдено'}
                    </Typography>
                  </Box>
                </Box>
              )
            )}
          </Box>
        )}

        {isLoading && (
          <Box
            role="status"
            aria-label="Загрузка"
            data-testid="AUTOCOMPLETE_LOADING"
            justifyContent="center"
            data-ui-autocomplete-loading
          >
            <Spinner />
          </Box>
        )}
        <div
          ref={el => {
            if (el && targetRef && typeof targetRef === 'object') {
              (targetRef as RefObject<HTMLElement | null>).current = el;
            }
          }}
        />
      </div>
    </ClickAwayListener>
  );

  return withPortal ? createPortal(menu, portalContainer) : menu;
};

export default AutocompleteDropdown;
