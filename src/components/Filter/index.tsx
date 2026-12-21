import React, { CSSProperties, FC, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import Box from '@components/Box';
import Checkbox from '@components/Checkbox';
import ClickAwayListener from '@components/ClickAwayListener';
import { useFloatingReferenceSync } from '@components/declaration/hooks';
import { resolvePortalDensity, useDensityContext } from '@components/Density';
import IconSelectionContains24 from '@components/Icon/IconsDirectory/Filters/SelectionContains/24';
import IconDoneCheckOutlined16 from '@components/Icon/IconsDirectory/System/DoneCheckOutlined/16';
import List from '@components/List';
import ListItem from '@components/ListItem';
import Typography from '@components/Typography';
import { autoUpdate, flip, limitShift, offset, shift, size, useFloating } from '@floating-ui/react';
import clsx from 'clsx';

import { IFilterProps, IFilterTypeOption, IFilterValueOption, TMenuState } from './types';

import styles from './Filter.module.scss';

import { FilterInput } from './subcomponents';

const Filter: FC<IFilterProps> = ({
  filterTypeOptions,
  filterValueOptions,
  onFilterChange,
  defaultValue = '',
  defaultFilterType,
  withPortal = false,
  portalContainerId = 'root',
  className,
  mode = 'autocomplete',
  cellSize = 's',
  align = 'left',
  selectedValues,
  defaultSelectedValues,
  onSelectedValuesChange,
  ...inputProps
}) => {
  const contextDensity = useDensityContext();
  const [inputValue, setInputValue] = useState(defaultValue);
  const [filterType, setFilterType] = useState(defaultFilterType || filterTypeOptions[0]?.value || '');

  const [internalSelected, setInternalSelected] = useState<string[]>(defaultSelectedValues ?? []);
  const isSelectedControlled = selectedValues !== undefined;
  const effectiveSelected = isSelectedControlled ? (selectedValues as string[]) : internalSelected;

  const updateSelected = (next: string[]) => {
    if (!isSelectedControlled) setInternalSelected(next);
    onSelectedValuesChange?.(next);
  };

  const isMulti = mode === 'multiselect';
  const disabled = !!inputProps.disabled;

  const hasSelectedItems = effectiveSelected.length > 0;
  const hasInputValue = !!inputValue;

  const isFiltered = isMulti ? hasSelectedItems : hasInputValue;

  const [openedMenu, setOpenedMenu] = useState<TMenuState>(null);
  const [isFocused, setIsFocused] = useState(false);

  const iconRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLDivElement | null>(null);

  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [isPositioned, setIsPositioned] = useState(false);

  const { refs, floatingStyles, placement } = useFloating({
    placement: align === 'right' ? 'bottom-end' : 'bottom-start',
    middleware: [
      offset(4),
      flip({ fallbackPlacements: [align === 'right' ? 'top-end' : 'top-start'] }),
      shift({ limiter: limitShift(), padding: 8 }),
      size({
        padding: 8,
        apply({ availableHeight, elements }) {
          elements.floating.style.maxHeight = `${Math.min(400, Math.max(0, availableHeight))}px`;
        }
      })
    ],
    whileElementsMounted: autoUpdate
  });

  useFloatingReferenceSync(inputRef, popperElement, refs, setIsPositioned);

  const currentFilterOption = useMemo(() => {
    return (
      filterTypeOptions.find(opt => opt.value === filterType) ||
      filterTypeOptions[0] || { value: '', label: '', icon: <IconSelectionContains24 /> }
    );
  }, [filterTypeOptions, filterType]);

  const filteredValueOptions = useMemo(() => {
    if (!inputValue) return filterValueOptions;
    return filterValueOptions.filter(option => option.label.toLowerCase().includes(inputValue.toLowerCase()));
  }, [filterValueOptions, inputValue]);

  const handleIconClick = (e: React.MouseEvent) => {
    if (disabled) return;
    e.stopPropagation();
    setOpenedMenu(prev => (prev === 'type' ? null : 'type'));
  };
  const closeTypeMenu = () => {
    if (openedMenu === 'type') {
      setOpenedMenu(null);
    }
  };
  const handleSelectFilterType = (opt: IFilterTypeOption) => {
    if (opt.disabled) return;
    setFilterType(opt.value);
    setOpenedMenu(null);
    if (isMulti) {
      onFilterChange?.(undefined, opt.value);
    } else {
      onFilterChange?.(inputValue || undefined, opt.value);
    }
  };

  const handleFocusInput = (e: React.FocusEvent) => {
    if (disabled) return;
    e.stopPropagation();
    setIsFocused(true);
    setOpenedMenu('value');
  };
  const handleBlurInput = () => {
    setIsFocused(false);
  };
  const closeValueMenu = () => {
    if (openedMenu === 'value') {
      setOpenedMenu(null);
    }
  };
  const handleSelectValueOption = (opt: IFilterValueOption) => {
    if (opt.disabled) return;
    if (isMulti) {
      const set = new Set(effectiveSelected);
      if (set.has(opt.value)) set.delete(opt.value);
      else set.add(opt.value);
      updateSelected(Array.from(set));
      return;
    }
    setInputValue(opt.label);
    setOpenedMenu(null);
    onFilterChange?.(opt.label, filterType);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isMulti) {
      onFilterChange?.(inputValue || undefined, filterType);
      setOpenedMenu(null);
    }
  };

  const handleReset = () => {
    setInputValue('');
    if (isMulti) {
      updateSelected([]);
      return;
    }
    onFilterChange?.(undefined, filterType);
  };

  const isIconHighlighted = !disabled && (isFocused || openedMenu !== null || isFiltered);

  const renderMenuContent = () => {
    if (openedMenu === 'type') {
      return filterTypeOptions.map(opt => (
        <ListItem
          key={opt.value}
          aria-disabled={opt.disabled || undefined}
          onClick={() => handleSelectFilterType(opt)}
          className={clsx({
            [styles.disabled]: opt.disabled,
            [styles.selected]: opt.value === filterType
          })}
          data-ui-list-item
        >
          <div className={styles.menuItem}>
            {opt.icon && <div className={styles.menuItemIcon}>{opt.icon}</div>}
            <Typography variant="Body1-Medium">{opt.label}</Typography>
            {opt.value === filterType && (
              <span className={styles.checkmark} aria-hidden="true">
                <IconDoneCheckOutlined16 />
              </span>
            )}
          </div>
        </ListItem>
      ));
    }
    if (openedMenu === 'value') {
      if (filteredValueOptions.length) {
        return filteredValueOptions.map(opt => {
          const isSelected = isMulti && effectiveSelected.includes(opt.value);
          return (
            <ListItem
              key={opt.value}
              aria-disabled={opt.disabled || undefined}
              onClick={() => handleSelectValueOption(opt)}
              className={clsx({
                [styles.disabled]: opt.disabled,
                [styles.selected]: isSelected
              })}
              data-ui-list-item
            >
              {isMulti ? (
                <Box alignItems="center" gap="8px" width="100%">
                  <Checkbox
                    checked={isSelected}
                    disabled={opt.disabled}
                    onChange={() => {}}
                    style={{ pointerEvents: 'none' }}
                  />
                  <Typography variant="Body1-Medium" className={styles.optionLabel}>
                    {opt.label}
                  </Typography>
                </Box>
              ) : (
                <Typography variant="Body1-Medium" className={styles.optionLabel}>
                  {opt.label}
                </Typography>
              )}
            </ListItem>
          );
        });
      } else {
        return (
          <ListItem className={styles.noMatches} data-ui-list-item>
            <Typography variant="Body1-Medium">Нет совпадений</Typography>
          </ListItem>
        );
      }
    }
    return null;
  };

  const portalDensity = withPortal ? resolvePortalDensity(contextDensity, inputRef.current) : undefined;

  const menu = openedMenu && (
    <ClickAwayListener
      onClickAway={() => {
        if (openedMenu === 'type') closeTypeMenu();
        if (openedMenu === 'value') closeValueMenu();
      }}
      excludeRef={openedMenu === 'type' ? iconRef : inputRef}
    >
      <List
        ref={setPopperElement}
        style={{
          ...floatingStyles,
          width: openedMenu === 'type' ? 'min(266px, calc(100vw - 16px))' : undefined,
          minWidth: openedMenu === 'type' ? undefined : Math.min(inputRef.current?.offsetWidth || 200, 400),
          maxWidth: openedMenu === 'value' ? 400 : undefined,
          zIndex: 1100,
          marginTop: 0,
          visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility']
        }}
        className={clsx(styles.menu, styles[cellSize])}
        data-density={portalDensity}
        data-popper-placement={placement}
      >
        {renderMenuContent()}
      </List>
    </ClickAwayListener>
  );

  const renderedMenu =
    withPortal && menu ? createPortal(menu, document.getElementById(portalContainerId) ?? document.body) : menu;

  const showCounter = isMulti && effectiveSelected.length > 0 && !inputValue;

  const counterText = `Выбрано: ${effectiveSelected.length}`;
  const displayText = showCounter ? counterText : inputValue || inputProps.placeholder || '';

  return (
    <div
      className={clsx(
        styles.filter,
        styles[cellSize],
        {
          [styles.disabled]: disabled,
          [styles.highlighted]: isIconHighlighted,
          [styles.right]: align === 'right'
        },
        className
      )}
      ref={inputRef}
      data-ui-table-filter
      data-highlighted={isIconHighlighted}
      onClick={e => e.stopPropagation()}
    >
      <FilterInput
        {...inputProps}
        placeholder={showCounter ? '' : inputProps.placeholder}
        rightAlignedText={align === 'right' ? displayText : undefined}
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        reset={!disabled}
        onReset={handleReset}
        forceReset={isMulti && effectiveSelected.length > 0}
        onFocus={handleFocusInput}
        onBlur={handleBlurInput}
        icon={
          <div
            ref={iconRef}
            onClick={handleIconClick}
            className={clsx(styles.iconWrapper, { [styles.active]: isIconHighlighted })}
          >
            {currentFilterOption.icon}
          </div>
        }
      />
      {showCounter && (
        <div className={styles.counter}>
          <Typography variant="Body1-Medium">{counterText}</Typography>
        </div>
      )}

      {renderedMenu}
    </div>
  );
};

export { Filter };
export default Filter;
