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

import { ISelectProps } from './types';

import styles from './SimpleSelect.module.scss';

import { SCROLLING_ITEMS_DEFAULT } from './constants';
import { SelectContext } from './context';
import { Options } from './subcomponents';

/**
 * Компонент SimpleSelect представляет собой кастомизируемый выпадающий список с возможностью поиска.
 *
 * @component
 * @example
 * <SimpleSelect
 *   value="option1"
 *   onChange={(value) => console.log(value)}
 *   label="Выберите опцию"
 *   placeholder="Выберите..."
 *   searchable
 * >
 *   <OptionItem value="option1" label="Опция 1" />
 *   <OptionItem value="option2" label="Опция 2" />
 * </SimpleSelect>
 *
 * @param {string|number} [value] - Текущее значение селекта
 * @param {function} [onChange] - Обработчик изменения значения (value: string | number) => void
 * @param {ReactNode} children - Дочерние элементы селекта (OptionItem компоненты)
 * @param {string} [label] - Текст метки селекта
 * @param {string} [placeholder] - Плейсхолдер
 * @param {boolean} [disabled=false] - Флаг отключения селекта
 * @param {boolean} [searchable=false] - Включить поиск по опциям
 * @param {string} [noOptionsText='Ничего не найдено'] - Текст при отсутствии опций
 * @param {number} [scrollingItems=6] - Количество видимых опций до прокрутки
 * @param {boolean} [withPortal=false] - Рендерить меню в портале
 * @param {string} [displayValue] - Кастомное отображаемое значение в инпуте (переопределяет автоматическое определение по label)
 * @param {CSSProperties} [style] - Стили для контейнера селекта
 * @param {CSSProperties} [inputStyle] - Стили для внутреннего Input
 * @param {string} [className] - Дополнительный CSS класс
 *
 * Также принимает все пропсы от Input компонента: size, color, helperText, reset,
 * onReset, inputRef и стандартные HTML атрибуты.
 */

const SimpleSelect: FC<ISelectProps> = ({
  value,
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
  displayValue,
  clearSearchOnSelect = false,
  presentation = 'auto',
  className,
  style,
  inputStyle,
  loading = false,
  readOnly = false,
  ...inputProps
}) => {
  const isSheet = useIsSheetPresentation(presentation);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const arrowButtonRef = useRef<HTMLButtonElement>(null);
  const resetIconRef = useRef<HTMLDivElement>(null);
  const suppressFocusOpenRef = useRef(false);
  const canResetSelected = value !== undefined && value !== null && value !== '';
  const canResetSearch = searchable && isOpen && searchTerm.length > 0;
  const canReset = reset && (canResetSelected || canResetSearch);
  id = useMemo(() => `Select-${(id && id.toString()) || generateUUID()}`, [id]);

  if (scrollingItems < 1) {
    scrollingItems = 1;
    console.error('Scrollig items option shoud be at least 1, to show options dropdown correctly');
  }

  const options = Children.toArray(children).filter((child): child is ReactElement<IOptionItemProps> =>
    isValidElement(child)
  );

  useEffect(() => {
    setSelectedLabel(findOptionLabel(value));
  }, [value, children]);

  useEffect(() => {
    if (!isOpen && inputRef.current) {
      inputRef.current.scrollLeft = 0;
      if (document.activeElement === inputRef.current && inputRef.current.type === 'text') {
        inputRef.current.setSelectionRange(0, 0);
      }
    }
  }, [isOpen, selectedLabel, displayValue]);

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

  const handleOptionChange = (optionValue: string | number) => {
    if (loading || disabled || readOnly) return;
    setSelectedLabel(findOptionLabel(optionValue));

    if (clearSearchOnSelect) {
      setSearchTerm('');
    }

    closeMenu();
    inputRef.current?.blur();
    onChange?.(optionValue);
  };

  const findOptionLabel = (value: string | number | undefined): string => {
    if (value === undefined) return '';

    const selectedOption = options.find(child => child.props.value === value);
    if (!selectedOption) return '';

    return (
      selectedOption.props.label ||
      (typeof selectedOption.props.children === 'string' ? selectedOption.props.children : '')
    );
  };

  const filteredChildren = useMemo(() => {
    if (!searchable || !searchTerm) return options;
    return options.filter(child => {
      const optionLabel = child.props.label.toLowerCase();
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
        setFocusedIndex(prevIndex => (prevIndex + 1) % optionsCount);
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
            handleOptionChange(selectedChild.props.value);
            if (onEnterPress) {
              onEnterPress(selectedChild.props.value);
            }
          }
        }
        event.preventDefault();
        break;
      case 'Tab':
        if (!isSheet) closeMenu();
        break;
      case 'Escape':
        closeMenu();
        event.preventDefault();
        break;
    }
  };

  return (
    <SelectContext.Provider
      value={{
        isOpen,
        setIsOpen,
        selectedOption: value,
        setSelectedOption: handleOptionChange,
        selectedLabel,
        setSelectedLabel,
        inputRef,
        menuRef,
        arrowButtonRef,
        resetIconRef,
        menuWidth,
        withPortal,
        portalContainerId,
        scrollingItems,
        searchTerm,
        setSearchTerm,
        focusedIndex,
        setFocusedIndex,
        onChange,
        size,
        clearSearchOnSelect,
        noOptionsText,
        label,
        searchable,
        presentation,
        closeMenu
      }}
    >
      <div className={clsx(styles.select, className)} style={style} data-ui-select>
        <Input
          {...inputProps}
          id={id}
          helperText={helperText}
          name={name}
          size={size}
          inputRef={inputRef}
          value={searchable && isOpen && !isSheet ? searchTerm : displayValue || selectedLabel}
          label={label}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly || !searchable || !isOpen || isSheet}
          pseudo={pseudo}
          color={color}
          colored={colored}
          resetIconRef={resetIconRef}
          reset={!readOnly && canReset}
          onReset={() => {
            setSearchTerm('');
            if (onReset) {
              onReset();
              onChange?.('');
            } else {
              onChange?.('');
            }
          }}
          icon={
            <ArrowButton
              tabIndex={-1}
              isOpen={isOpen}
              color={color}
              disabled={disabled}
              toggleDropdown={toggleDropdown}
              buttonRef={arrowButtonRef}
            />
          }
          onChange={e => searchable && setSearchTerm(e.target.value)}
          onClick={handleInputClick}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={styles['input-helper']}
          style={inputStyle}
          data-ui-select-input
          data-testid="select-input"
        />
        <Options loading={loading} menuStyle={{ maxWidth: inputRef.current?.offsetWidth }} data-ui-select-options>
          {filteredChildren}
        </Options>
      </div>
    </SelectContext.Provider>
  );
};

export { SimpleSelect };
export default SimpleSelect;
