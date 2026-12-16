import React, { FC, Ref, useEffect, useId, useRef, useState } from 'react';

import { customInputColors, sizesMappingInput } from '@components/declaration';
import IconCloseOutlined16 from '@components/Icon/IconsDirectory/System/CloseOutlined/16';
import StaticIcon from '@components/Icon/StaticIcon';
import { PseudoInput, Typography } from '@components/index';
import clsx from 'clsx';

import { TInputProps } from './types';

import styles from './Input.module.scss';

/**
 * Компонент Input для создания текстовых полей ввода различных стилей и размеров.
 * @component
 * @param {Object} props - Свойства компонента Input.
 * @param {string} [props.id] - Уникальный идентификатор инпута.
 * @param {string} [props.value] - Значение инпута.
 * @param {boolean} [props.disabled=false] - Флаг отключения инпута.
 * @param {string} [props.label] - Текст метки (label) инпута.
 * @param {boolean} [props.pseudo=false] - Флаг псевдо-инпута.
 * @param {ReactNode} [props.icon] - Иконка инпута (справа).
 * @param {ReactNode} [props.startIcon] - Иконка слева внутри инпута.
 * @param {boolean} [props.multiline=false] - Флаг многострочного режима.
 * @param {boolean} [props.resize=false] - Флаг возможности изменения размера (для textarea).
 * @param {ReactNode} [props.helperText] - Вспомогательный текст.
 * @param {sizesMappingInput} [props.size=sizesMappingInput.m] - Размер инпута.
 * @param {boolean} [props.reset=false] - Флаг наличия кнопки сброса.
 * @param {function} [props.onChange] - Обработчик изменения значения.
 * @param {function} [props.onReset] - Обработчик сброса значения.
 * @param {function} [props.onBlur] - Обработчик потери фокуса.
 * @param {customInputColors} [props.color=customInputColors.default] - Цвет инпута.
 * @param {string} [props.className] - Дополнительный CSS класс.
 * @param {Ref<HTMLInputElement | HTMLTextAreaElement>} [props.inputRef] - Реф для доступа к DOM-элементу инпута.
 * @param {Ref<HTMLDivElement>} [props.resetIconRef] - Реф для доступа к DOM-элементу иконки сброса (reset).
 * @param {boolean} [props.colored=false] - Флаг цветного фона.
 * @param {string} [props.placeholder=''] - Текст плейсхолдера. Скрывается при наличии label и отсутствии фокуса.
 * @param {boolean} [props.required=false] - Флаг обязательности заполнения.
 * @extends {InputHTMLAttributes<HTMLInputElement>} Наследует все стандартные атрибуты input элемента
 * @extends {TextareaHTMLAttributes<HTMLTextAreaElement>} Наследует все стандартные атрибуты textarea элемента
 * @returns {JSX.Element} Компонент Input.
 */
const Input: FC<TInputProps> = ({
  'id': suppliedId,
  value,
  defaultValue,
  disabled = false,
  label,
  pseudo = false,
  icon,
  startIcon,
  multiline = false,
  resize = false,
  helperText,
  size = sizesMappingInput.m,
  reset = false,
  onChange,
  onReset,
  onBlur,
  color = customInputColors.default,
  className,
  inputRef,
  colored = false,
  placeholder = '',
  required = false,
  pseudoInputStyle,
  resetIconRef,
  'aria-describedby': describedBy,
  ...props
}) => {
  const localRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState<string>();
  const ref = inputRef || localRef;
  const generatedId = useId();
  const id = suppliedId ?? `Input-${generatedId}`;
  const helperId = helperText ? `${id}-helper-text` : undefined;
  const descriptionIds = [describedBy, helperId].filter(Boolean).join(' ') || undefined;
  const previewValue = value ?? uncontrolledValue ?? String(defaultValue ?? '');
  const showPreview = multiline && !resize && !props.style && props.wrap !== 'off' && Boolean(previewValue);

  useEffect(() => {
    if (!multiline || pseudo || value !== undefined) return;
    const form = containerRef.current?.querySelector('textarea')?.form;
    const resetPreview = () => setUncontrolledValue(undefined);
    form?.addEventListener('reset', resetPreview);
    return () => form?.removeEventListener('reset', resetPreview);
  }, [multiline, props.form, pseudo, value]);

  const sizeStyles = {
    [sizesMappingInput.m]: undefined,
    [sizesMappingInput.s]: styles.compact,
    [sizesMappingInput.xs]: styles['extra-compact']
  };

  if (pseudo) {
    return (
      <PseudoInput
        label={label as string}
        size={size === sizesMappingInput.s ? sizesMappingInput.s : sizesMappingInput.m}
        labelColor={color}
        style={pseudoInputStyle}
      >
        {value}
      </PseudoInput>
    );
  }

  const colorClassName = styles[color];
  const isResetIconVisible = reset && onReset && value && value.length > 0 && !disabled && !resize;
  const isCustomIconVisible = icon && !multiline;
  const isStartIconVisible = startIcon && !multiline;

  const hasBothIcons = isResetIconVisible && isCustomIconVisible;
  const hasIcon = isCustomIconVisible;
  const hasReset = isResetIconVisible;

  return (
    <div ref={containerRef} className={clsx(styles.input, colored && styles.colored, className)} data-ui-input>
      {multiline ? (
        <textarea
          ref={ref as Ref<HTMLTextAreaElement>}
          id={id}
          className={clsx(
            styles.textfield,
            styles.textarea,
            showPreview && styles['textarea-with-preview'],
            resize && styles.resize,
            {
              [styles['textarea--with-reset']]: hasReset
            },
            colorClassName,
            colored && styles.colored
          )}
          aria-describedby={descriptionIds}
          required={required}
          data-ui-textfield
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          onChange={event => {
            if (value === undefined) setUncontrolledValue(event.currentTarget.value);
            onChange?.(event);
          }}
          onBlur={onBlur}
          placeholder={placeholder}
          {...props}
        />
      ) : (
        <input
          ref={ref as Ref<HTMLInputElement>}
          id={id}
          className={clsx(
            styles.textfield,
            sizeStyles[size],
            {
              [styles['textfield--with-icon']]: hasIcon,
              [styles['textfield--with-reset']]: hasReset,
              [styles['textfield--with-icons']]: hasBothIcons,
              [styles['textfield--with-start-icon']]: isStartIconVisible
            },
            colorClassName,
            colored && styles.colored
          )}
          aria-describedby={descriptionIds}
          required={required}
          data-ui-textfield
          disabled={disabled}
          type="text"
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          {...props}
        />
      )}
      {showPreview && (
        <div
          aria-hidden="true"
          className={clsx(styles['textarea-preview'], hasReset && styles['textarea-preview-with-reset'])}
          data-ui-textarea-preview
        >
          {previewValue}
        </div>
      )}
      {isStartIconVisible && (
        <div className={clsx(styles['start-icon'])} data-ui-input-start-icon>
          {startIcon}
        </div>
      )}
      {label && (
        <label
          className={clsx(styles.label, colorClassName, {
            [styles['label--with-icon']]: hasIcon,
            [styles['label--with-start-icon']]: isStartIconVisible
          })}
          htmlFor={id}
          data-ui-input-label
        >
          <Typography variant="Body2-Medium" className={styles.typography}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </Typography>
        </label>
      )}
      {isResetIconVisible && (
        <div
          ref={resetIconRef}
          className={clsx(styles.icon, styles.reset, hasIcon && styles['reset--with-icon'], colorClassName)}
          data-ui-input-reset-icon
          onClick={onReset}
        >
          <button type="button" className={styles.resetButton} aria-label="Очистить поле" data-testid="RESET_ICON">
            <StaticIcon htmlColor="var(--steel-70)" containerSize={24} glyph={IconCloseOutlined16} />
          </button>
        </div>
      )}
      {isCustomIconVisible && (
        <div className={clsx(styles.icon, colorClassName)} data-ui-input-custom-icon>
          {icon}
        </div>
      )}
      {helperText && (
        <Typography
          variant="Caption-Medium"
          id={helperId}
          className={clsx(styles.helper, colorClassName)}
          data-ui-input-helper-text
        >
          {helperText}
        </Typography>
      )}
    </div>
  );
};

export default Input;
