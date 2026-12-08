import React, {
  Children,
  FC,
  isValidElement,
  KeyboardEvent,
  MouseEventHandler,
  ReactElement,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';

import { customInputColors, generateUUID, sizesMappingInput } from '@components/declaration';
import { ArrowButton, Input } from '@components/index';
import { IOptionItemProps } from '@components/OptionItem/types';
import { useSelectViewport } from '@components/SelectAdaptive/useSelectViewport';
import clsx from 'clsx';

import { IMultiSelectProps } from './types';

import styles from './MultiSelect.module.scss';

import { SCROLLING_ITEMS_DEFAULT } from './constants';
import { MultiSelectContext } from './context';
import Options from './subcomponents/Options';

/**
 * Компонент MultiSelect представляет собой кастомизируемый выпадающий список с возможностью выбора нескольких значений.
 *
 * @component
 * @example
 * <MultiSelect
 *   value={['option1', 'option2']}
 *   onChange={(values) => console.log(values)}
 *   label="Select multiple options"
 *   placeholder="Choose..."
 * >
 *   <OptionItem value="option1" label="Option 1" />
 *   <OptionItem value="option2" label="Option 2" />
 *   <OptionItem value="option3" label="Option 3" />
 * </MultiSelect>
 */
const MultiSelect: FC<IMultiSelectProps> = ({
  value = [],
  onChange,
  id,
  name,
  portalContainerId = 'root',
  children,
  menuWidth,
  placeholder,
  label,
  withPortal = false,
  disabled = false,
  helperText,
  pseudo,
  onFocus,
  onBlur,
  color = customInputColors.default,
  size = sizesMappingInput.m,
  scrollingItems = SCROLLING_ITEMS_DEFAULT,
  noOptionsText = 'Ничего не найдено',
  searchable = false,
  colored = false,
  onEnterPress,
  reset,
  onReset,
  className,
  style,
  inputStyle,
  valueSeparator = ', ',
  allSelectedText = 'Все',
  selectAllLabel = 'Выбрать все',
  showSelectAll = false,
  clearSearchOnSelect = false,
  loading = false,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mobile } = useSelectViewport();
  const [draft, setDraft] = useState<Array<string | number>>(value);
  const restoringFocus = useRef(false);
  const activeValue = mobile && isOpen ? draft : value;
  const previousMobile = useRef(mobile);
  useEffect(() => {
    if (previousMobile.current !== mobile) {
      setDraft(value);
      previousMobile.current = mobile;
    }
  }, [mobile, value]);
  const openMenu = () => {
    if (disabled || props.readOnly || restoringFocus.current) return;
    if (!isOpen) setDraft(value);
    setIsOpen(true);
  };
  const closeSheet = () => {
    setIsOpen(false);
    setFocusedIndex(-1);
    restoringFocus.current = true;
    requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
      restoringFocus.current = false;
    });
  };
  const updateSelection = (next: Array<string | number>) => {
    if (mobile) setDraft(next);
    else onChange?.(next);
  };
  const [searchTerm, setSearchTerm] = useState('');
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const arrowButtonRef = useRef<HTMLButtonElement>(null);
  id = useMemo(() => `MultiSelect-${(id && id.toString()) || generateUUID()}`, [id]);

  if (scrollingItems < 1) {
    scrollingItems = 1;
    console.error('Scrolling items option should be at least 1, to show options dropdown correctly');
  }

  const options = Children.toArray(children).filter((child): child is ReactElement<IOptionItemProps> =>
    isValidElement(child)
  );

  const allOptions = useMemo(() => {
    return options.map(option => ({
      label: option.props.label || (typeof option.props.children === 'string' ? option.props.children : ''),
      value: option.props.value
    }));
  }, [options]);

  const selectedValues = new Set(activeValue);
  const selectedCount = allOptions.filter(option => selectedValues.has(option.value)).length;
  const isAllSelected = allOptions.length > 0 && selectedCount === allOptions.length;

  const selectedOptionsWithLabels = useMemo(() => {
    return value.map(val => {
      const option = allOptions.find(opt => opt.value === val);
      return option || { value: val, label: String(val) };
    });
  }, [value, allOptions]);

  const handleFocus = () => {
    openMenu();
    onFocus?.();
  };

  const handleBlur = () => {
    onBlur?.();
  };

  const toggleDropdown: MouseEventHandler<HTMLButtonElement> = e => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled || props.readOnly) return;

    if (isOpen) {
      setIsOpen(false);
      onBlur?.();
      inputRef.current?.blur();
    } else {
      openMenu();
      onFocus?.();
      inputRef.current?.focus();
    }
  };

  const toggleOption = (optionValue: string | number, _optionLabel: string) => {
    if (disabled || props.readOnly || loading) return;

    let newValue: Array<string | number>;

    if (activeValue.includes(optionValue)) {
      newValue = activeValue.filter(val => val !== optionValue);
    } else {
      newValue = [...activeValue, optionValue];
    }

    updateSelection(newValue);
    if (onEnterPress && isOpen && !mobile) {
      onEnterPress(newValue);
    }

    if (clearSearchOnSelect) {
      setSearchTerm('');
    }

    if (!mobile) inputRef.current?.focus();
  };

  const selectAll = () => {
    if (disabled || props.readOnly || loading) return;

    let newValue: Array<string | number>;

    if (isAllSelected) {
      newValue = [];
    } else {
      newValue = allOptions.map(opt => opt.value);
    }

    updateSelection(newValue);

    if (!mobile) inputRef.current?.focus();
  };

  const clearAll = () => {
    if (disabled) return;

    onChange?.([]);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const filteredChildren = useMemo(() => {
    if (!searchable || !searchTerm) return options;
    return options.filter(child => {
      const optionLabel = (child.props.label || child.props.children || '').toString().toLowerCase();
      return optionLabel.includes(searchTerm.toLowerCase());
    });
  }, [options, searchTerm, searchable]);

  const optionsCount = filteredChildren.length;

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement | HTMLDivElement>) => {
    if (disabled || props.readOnly) return;
    if (event.key === 'Escape' && mobile) {
      closeSheet();
      event.preventDefault();
      return;
    }
    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        openMenu();
        event.preventDefault();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        if (!optionsCount) return;
        setFocusedIndex(prevIndex => {
          const newIndex = prevIndex + 1;
          return newIndex >= optionsCount ? 0 : newIndex;
        });
        event.preventDefault();
        break;
      case 'ArrowUp':
        if (!optionsCount) return;
        setFocusedIndex(prevIndex => {
          const newIndex = prevIndex - 1;
          return newIndex < 0 ? optionsCount - 1 : newIndex;
        });
        event.preventDefault();
        break;
      case 'Enter':
        if (focusedIndex !== -1 && focusedIndex < optionsCount) {
          const selectedChild = filteredChildren[focusedIndex];
          if (selectedChild && !selectedChild.props.disabled) {
            toggleOption(
              selectedChild.props.value,
              selectedChild.props.label ||
                (typeof selectedChild.props.children === 'string' ? selectedChild.props.children : '')
            );
          }
        }
        event.preventDefault();
        break;
      case 'Escape':
        setIsOpen(false);
        setFocusedIndex(-1);
        event.preventDefault();
        break;
    }
  };

  const inputDisplayValue = useMemo(() => {
    if (searchable && isOpen) {
      return searchTerm;
    }

    if (selectedOptionsWithLabels.length === 0) {
      return '';
    }

    if (isAllSelected && allSelectedText) {
      return allSelectedText;
    }

    return selectedOptionsWithLabels.map(opt => opt.label).join(valueSeparator);
  }, [selectedOptionsWithLabels, searchable, isOpen, searchTerm, isAllSelected, allSelectedText, valueSeparator]);

  return (
    <MultiSelectContext.Provider
      value={{
        isOpen,
        setIsOpen,
        selectedOptions: activeValue,
        toggleOption,
        selectedOptionsWithLabels,
        setSelectedOptionsWithLabels: onChange,
        inputRef,
        menuRef,
        arrowButtonRef,
        menuWidth,
        withPortal,
        portalContainerId,
        scrollingItems,
        searchTerm,
        setSearchTerm,
        focusedIndex,
        setFocusedIndex,
        onChange,
        valueSeparator,
        selectAll,
        clearAll,
        showSelectAll: showSelectAll && allOptions.length > 0,
        selectAllLabel,
        isAllSelected,
        isPartiallySelected: selectedCount > 0 && !isAllSelected,
        noOptionsText,
        size
      }}
    >
      <div className={clsx(styles.multiSelect, className)} style={style} data-ui-multi-select data-size={size}>
        <Input
          id={id}
          helperText={helperText}
          name={name}
          size={size}
          inputRef={inputRef}
          value={inputDisplayValue}
          onChange={e => searchable && setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          label={label}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={props.readOnly || mobile || !searchable || !isOpen}
          pseudo={pseudo}
          color={color}
          onFocus={handleFocus}
          onBlur={handleBlur}
          colored={colored}
          style={inputStyle}
          icon={
            <ArrowButton
              tabIndex={-1}
              isOpen={isOpen}
              color={color as 'error' | 'success' | 'warning' | 'primary' | 'default'}
              disabled={disabled}
              toggleDropdown={toggleDropdown}
              buttonRef={arrowButtonRef}
            />
          }
          className={clsx(selectedOptionsWithLabels.length > 0 && styles.hasSelection)}
          reset={!props.readOnly && reset && selectedOptionsWithLabels.length > 0}
          onReset={() => {
            if (onReset) {
              onReset();
              onChange?.([]);
            } else {
              clearAll();
            }
          }}
          data-ui-multi-select-input
          {...props}
          onClick={openMenu}
          role="combobox"
          aria-controls={isOpen ? `${id}-listbox` : undefined}
          aria-activedescendant={isOpen && focusedIndex >= 0 ? `${id}-option-${focusedIndex}` : undefined}
          aria-expanded={isOpen}
          aria-haspopup={mobile ? 'dialog' : 'listbox'}
        />
        <div className={styles.displayValue} aria-hidden="true">
          <span>{inputDisplayValue}</span>
        </div>
        <Options
          loading={loading}
          sheet={{
            listId: `${id}-listbox`,
            activeId: focusedIndex >= 0 ? `${id}-option-${focusedIndex}` : undefined,
            title: label,
            searchable,
            search: searchTerm,
            onSearch: setSearchTerm,
            onClose: closeSheet,
            onKeyDown: handleKeyDown,
            count: draft.length,
            onApply: () => {
              if (!loading) {
                onChange?.(draft);
                onEnterPress?.(draft);
                closeSheet();
              }
            }
          }}
          data-ui-multi-select-options
        >
          {filteredChildren}
        </Options>
      </div>
    </MultiSelectContext.Provider>
  );
};

export default MultiSelect;
