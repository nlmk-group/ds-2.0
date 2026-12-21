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

import ArrowButton from '@components/ArrowButton';
import { customInputColors, generateUUID, sizesMappingInput } from '@components/declaration';
import Input from '@components/Input';
import { IOptionItemProps } from '@components/OptionItem/types';
import { useIsSheetPresentation } from '@components/utils/OverlaySheet';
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
  readOnly = false,
  presentation = 'auto',
  ...props
}) => {
  const isSheet = useIsSheetPresentation(presentation);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const arrowButtonRef = useRef<HTMLButtonElement>(null);
  const suppressFocusOpenRef = useRef(false);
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

  const selectedValues = new Set(value);
  const selectedCount = allOptions.filter(option => selectedValues.has(option.value)).length;
  const isAllSelected = allOptions.length > 0 && selectedCount === allOptions.length;

  const selectedOptionsWithLabels = useMemo(() => {
    return value.map(val => {
      const option = allOptions.find(opt => opt.value === val);
      return option || { value: val, label: String(val) };
    });
  }, [value, allOptions]);

  const closeMenu = () => {
    if (isSheet) {
      suppressFocusOpenRef.current = true;
      setSearchTerm('');
      const clear = () => {
        suppressFocusOpenRef.current = false;
      };
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(clear);
      } else {
        window.setTimeout(clear, 0);
      }
    }
    setIsOpen(false);
    setFocusedIndex(-1);
  };

  const handleFocus = () => {
    if (disabled || readOnly) return;
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    setIsOpen(true);
    onFocus?.();
  };

  const handleInputClick = () => {
    if (isSheet && !disabled && !readOnly && !isOpen) {
      setIsOpen(true);
      onFocus?.();
    }
  };

  const handleBlur = () => {
    if (inputRef.current) {
      inputRef.current.scrollLeft = 0;
    }
    onBlur?.();
  };

  const toggleDropdown: MouseEventHandler<HTMLButtonElement> = e => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled || readOnly) return;

    if (isOpen) {
      setIsOpen(false);
      onBlur?.();
      inputRef.current?.blur();
    } else {
      setIsOpen(true);
      onFocus?.();
      inputRef.current?.focus();
    }
  };

  const toggleOption = (optionValue: string | number, _optionLabel: string) => {
    if (disabled || readOnly || loading) return;

    let newValue: Array<string | number>;

    if (value.includes(optionValue)) {
      newValue = value.filter(val => val !== optionValue);
    } else {
      newValue = [...value, optionValue];
    }

    onChange?.(newValue);
    if (onEnterPress && isOpen) {
      onEnterPress(newValue);
    }

    if (clearSearchOnSelect) {
      setSearchTerm('');
    }

    if (!isSheet) {
      inputRef.current?.focus();
    }
  };

  const selectAll = () => {
    if (disabled || readOnly || loading) return;

    let newValue: Array<string | number>;

    if (isAllSelected) {
      newValue = [];
    } else {
      newValue = allOptions.map(opt => opt.value);
    }

    onChange?.(newValue);

    if (!isSheet) {
      inputRef.current?.focus();
    }
  };

  const clearAll = () => {
    if (disabled || readOnly) return;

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

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (disabled || readOnly) return;
    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        setIsOpen(true);
        event.preventDefault();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        if (!optionsCount || loading) return;
        setFocusedIndex(prevIndex => {
          const newIndex = prevIndex + 1;
          return newIndex >= optionsCount ? 0 : newIndex;
        });
        event.preventDefault();
        break;
      case 'ArrowUp':
        if (!optionsCount || loading) return;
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
      case 'Tab':
        if (!isSheet) closeMenu();
        break;
      case 'Escape':
        setIsOpen(false);
        setFocusedIndex(-1);
        event.preventDefault();
        break;
    }
  };

  const inputDisplayValue = useMemo(() => {
    if (searchable && isOpen && !isSheet) {
      return searchTerm;
    }

    if (selectedOptionsWithLabels.length === 0) {
      return '';
    }

    if (isAllSelected && allSelectedText) {
      return allSelectedText;
    }

    return selectedOptionsWithLabels.map(opt => opt.label).join(valueSeparator);
  }, [
    selectedOptionsWithLabels,
    searchable,
    isOpen,
    isSheet,
    searchTerm,
    isAllSelected,
    allSelectedText,
    valueSeparator
  ]);

  useEffect(() => {
    if (!isOpen && inputRef.current) {
      inputRef.current.scrollLeft = 0;
      if (document.activeElement === inputRef.current && inputRef.current.type === 'text') {
        inputRef.current.setSelectionRange(0, 0);
      }
    }
  }, [isOpen, inputDisplayValue]);

  return (
    <MultiSelectContext.Provider
      value={{
        isOpen,
        setIsOpen,
        selectedOptions: value,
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
        size,
        label,
        searchable,
        presentation,
        closeMenu
      }}
    >
      <div className={clsx(styles.multiSelect, className)} style={style} data-ui-multi-select>
        <Input
          id={id}
          helperText={helperText}
          name={name}
          size={size}
          inputRef={inputRef}
          value={inputDisplayValue}
          onChange={e => searchable && setSearchTerm(e.target.value)}
          onClick={handleInputClick}
          onKeyDown={handleKeyDown}
          label={label}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly || !searchable || !isOpen || isSheet}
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
          reset={!readOnly && reset && selectedOptionsWithLabels.length > 0}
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
        />
        <Options loading={loading} data-ui-multi-select-options>
          {filteredChildren}
        </Options>
      </div>
    </MultiSelectContext.Provider>
  );
};

export { MultiSelect };
export default MultiSelect;
