import React, { CSSProperties, FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

import Button from '@components/Button';
import { generateUUID, TWO_DIGIT_FORMAT, useUpdatedValues } from '@components/declaration';
import { useFloatingReferenceSync } from '@components/declaration/hooks';
import { ClickAwayListener, PseudoInput } from '@components/index';
import Modal from '@components/Modal';
import { useSelectViewport } from '@components/SelectAdaptive/useSelectViewport';
import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react';
import clsx from 'clsx';
import { isAfter, isEqual, set } from 'date-fns';

import { ETimePickerType, TDateValues, TTimePickerType } from './types';

import sheetStyles from '../SelectAdaptive/SelectSheet.module.scss';
import styles from './TimePicker.module.scss';

import { TimePickerInput, TimeSelector } from './subcomponents';

/**
 * Компонент TimePicker для выбора времени в различных форматах.
 * @component
 * @param {Object} props - Свойства компонента TimePicker.
 * @param {number|string} [props.id] - Уникальный идентификатор компонента.
 * @param {ETimePickerType} [props.type=ETimePickerType.time] - Тип пикера времени.
 * @param {string} [props.name] - Имя поля для использования в формах.
 * @param {string} [props.portalContainerId='root'] - ID контейнера для портала.
 * @param {function} [props.enabledHourFrom] - Функция для определения начального доступного часа.
 * @param {function} [props.enabledHourTo] - Функция для определения конечного доступного часа.
 * @param {function} [props.enabledMinuteFrom] - Функция для определения начальной доступной минуты.
 * @param {function} [props.enabledMinuteTo] - Функция для определения конечной доступной минуты.
 * @param {Date} [props.value] - Выбранное значение времени.
 * @param {function} [props.onChange] - Обработчик изменения выбранного времени.
 * @param {Date} [props.valueFrom] - Начальное значение времени для периода.
 * @param {Date} [props.valueTo] - Конечное значение времени для периода.
 * @param {function} [props.onPeriodChange] - Обработчик изменения периода времени.
 * @param {string} [props.className] - Дополнительный CSS класс.
 * @param {boolean} [props.disabledPanel=false] - Флаг блокировки панели выбора.
 * @param {boolean} [props.withPortal=false] - Флаг использования портала для рендеринга.
 * @param {boolean} [props.colored=false] - Флаг применения цветовых стилей.
 * @param {boolean} [props.pseudo=false] - Флаг использования псевдо-инпута.
 * @param {boolean} [props.isOpenOnFocus=false] - Флаг открытия пикера при фокусе.
 * @param {boolean} [props.withIcon=true] - Флаг отображения иконки.
 * @param {boolean} [props.withPicker=true] - Флаг использования всплывающего пикера.
 * @param {string} [props.label=''] - Текст метки (label) для инпута.
 * @param {boolean} [props.reset=false] - Флаг наличия кнопки сброса.
 * @param {function} [props.onReset] - Обработчик сброса значения.
 * @returns {JSX.Element} Компонент TimePicker.
 */
const TimePicker: FC<TTimePickerType> = ({
  id,
  type = ETimePickerType.time,
  name,
  portalContainerId = 'root',
  enabledHourFrom,
  enabledHourTo,
  enabledMinuteFrom,
  enabledMinuteTo,
  value: externalValue,
  onChange: outerOnChange,
  valueFrom: outerValueFrom,
  valueTo: outerValueTo,
  onPeriodChange: outerOnPeriodChange,
  className,
  disabledPanel = false,
  withPortal = false,
  colored = false,
  pseudo = false,
  isOpenOnFocus = false,
  withIcon = true,
  withPicker = true,
  label = '',
  reset,
  onReset,
  ...restInputProps
}) => {
  const isTimeType = useMemo(() => type === ETimePickerType.time, [type]);
  const isTimeWithSecondsType = useMemo(() => type === ETimePickerType.timeWithSeconds, [type]);
  const isTimePeriodType = useMemo(() => type === ETimePickerType.period, [type]);
  const isTimePeriodWithSecondsType = useMemo(() => type === ETimePickerType.periodWithSeconds, [type]);

  const [isOpenOnInputFocus, setOpenOnFocus] = useState<boolean>(isOpenOnFocus);
  const [isOpen, setOpen] = useState(false);
  const { mobile } = useSelectViewport();
  const restoringFocus = useRef(false);
  const focusFrame = useRef<number | undefined>(undefined);
  useEffect(
    () => () => {
      if (focusFrame.current !== undefined) cancelAnimationFrame(focusFrame.current);
    },
    []
  );
  const [inputRef, setInputRef] = useState<null | HTMLInputElement>(null);
  const [calendarRef, setCalendarRef] = useState<null | HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const componentId = useMemo(() => `TimePicker-${(id && id.toString()) || generateUUID()}`, [id]);

  const [selectedTimeFirst, setSelectedTimeFirst] = useState<Date | undefined>(outerValueFrom);
  const [selectedTimeSecond, setSelectedTimeSecond] = useState<Date | undefined>(outerValueTo);

  const [selectedPartsFirst, setSelectedPartsFirst] = useState<{ hours?: number; minutes?: number; seconds?: number }>(
    outerValueFrom
      ? {
          hours: outerValueFrom.getHours(),
          minutes: outerValueFrom.getMinutes(),
          seconds: outerValueFrom.getSeconds()
        }
      : { hours: undefined, minutes: undefined, seconds: undefined }
  );
  const [selectedPartsSecond, setSelectedPartsSecond] = useState<{
    hours?: number;
    minutes?: number;
    seconds?: number;
  }>(
    outerValueTo
      ? {
          hours: outerValueTo.getHours(),
          minutes: outerValueTo.getMinutes(),
          seconds: outerValueTo.getSeconds()
        }
      : { hours: undefined, minutes: undefined, seconds: undefined }
  );

  const { value: committedPeriod, onChange: innerOnPeriodChange } = useUpdatedValues<TDateValues>(
    useMemo(() => ({ valueFrom: outerValueFrom, valueTo: outerValueTo }), [outerValueFrom, outerValueTo]),
    useCallback((a: TDateValues, b: TDateValues) => {
      if (!a.valueFrom || !b.valueFrom) {
        return a.valueFrom === b.valueFrom;
      }
      if (!a.valueTo || !b.valueTo) {
        return a.valueTo === b.valueTo;
      }
      return isEqual(a.valueFrom, b.valueFrom) && isEqual(a.valueTo, b.valueTo);
    }, [])
  );

  const { value, onChange: innerOnChange } = useUpdatedValues<Date | undefined>(externalValue);

  const [selectedTime, setSelectedTime] = useState<Date | undefined>(value);
  const [selectedParts, setSelectedParts] = useState<{ hours?: number; minutes?: number; seconds?: number }>({
    hours: value?.getHours(),
    minutes: value?.getMinutes(),
    seconds: value?.getSeconds()
  });

  useEffect(() => {
    setSelectedTime(value);
    setSelectedParts({
      hours: value?.getHours(),
      minutes: value?.getMinutes(),
      seconds: value?.getSeconds()
    });

    if (isTimePeriodType || isTimePeriodWithSecondsType) {
      setSelectedTimeFirst(outerValueFrom);
      setSelectedTimeSecond(outerValueTo);

      // Явно сбрасываем parts если значение undefined
      const newPartsFirst = outerValueFrom
        ? {
            hours: outerValueFrom.getHours(),
            minutes: outerValueFrom.getMinutes(),
            seconds: outerValueFrom.getSeconds()
          }
        : { hours: undefined, minutes: undefined, seconds: undefined };

      const newPartsSecond = outerValueTo
        ? {
            hours: outerValueTo.getHours(),
            minutes: outerValueTo.getMinutes(),
            seconds: outerValueTo.getSeconds()
          }
        : { hours: undefined, minutes: undefined, seconds: undefined };

      setSelectedPartsFirst(newPartsFirst);
      setSelectedPartsSecond(newPartsSecond);
    }
  }, [value, isTimePeriodType, isTimePeriodWithSecondsType, outerValueFrom, outerValueTo]);

  // Синхронизация selectedPartsFirst/Second с selectedTimeFirst/Second
  // Это нужно когда TimePickerInput вызывает onChangeFirst/onChangeSecond напрямую
  useEffect(() => {
    if (isTimePeriodType || isTimePeriodWithSecondsType) {
      const newPartsFirst = selectedTimeFirst
        ? {
            hours: selectedTimeFirst.getHours(),
            minutes: selectedTimeFirst.getMinutes(),
            seconds: selectedTimeFirst.getSeconds()
          }
        : { hours: undefined, minutes: undefined, seconds: undefined };

      const newPartsSecond = selectedTimeSecond
        ? {
            hours: selectedTimeSecond.getHours(),
            minutes: selectedTimeSecond.getMinutes(),
            seconds: selectedTimeSecond.getSeconds()
          }
        : { hours: undefined, minutes: undefined, seconds: undefined };

      setSelectedPartsFirst(newPartsFirst);
      setSelectedPartsSecond(newPartsSecond);
    }
  }, [selectedTimeFirst, selectedTimeSecond, isTimePeriodType, isTimePeriodWithSecondsType]);

  useEffect(() => {
    if (isOpenOnFocus || !withIcon) {
      setOpenOnFocus(true);
    }
  }, [isOpenOnFocus, withIcon]);

  const onChange = useCallback(
    (date: Date) => {
      innerOnChange(date);
      outerOnChange?.(date);
    },
    [innerOnChange, outerOnChange]
  );

  const onPeriodChange = useCallback(
    (valueFrom?: Date, valueTo?: Date) => {
      outerOnPeriodChange?.(valueFrom, valueTo);
      innerOnPeriodChange({ valueFrom, valueTo });
    },
    [innerOnPeriodChange, outerOnPeriodChange]
  );

  const handleClose = useCallback(() => {
    setOpen(false);
    if (mobile) {
      restoringFocus.current = true;
      if (focusFrame.current !== undefined) cancelAnimationFrame(focusFrame.current);
      focusFrame.current = requestAnimationFrame(() => {
        inputRef?.focus({ preventScroll: true });
        restoringFocus.current = false;
      });
    }
  }, [mobile, inputRef]);

  const restoreDraft = useCallback(() => {
    const parts = (date?: Date) => ({
      hours: date?.getHours(),
      minutes: date?.getMinutes(),
      seconds: date?.getSeconds()
    });
    setSelectedTime(value);
    setSelectedParts(parts(value));
    setSelectedTimeFirst(committedPeriod.valueFrom);
    setSelectedTimeSecond(committedPeriod.valueTo);
    setSelectedPartsFirst(parts(committedPeriod.valueFrom));
    setSelectedPartsSecond(parts(committedPeriod.valueTo));
  }, [value, committedPeriod]);

  const handleCancel = useCallback(() => {
    restoreDraft();
    handleClose();
  }, [restoreDraft, handleClose]);

  useEffect(() => {
    if (!isOpen || mobile) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCancel();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, mobile, handleCancel]);

  const handleFocus = useCallback(() => {
    if (restoringFocus.current || isOpen || !withPicker || restInputProps.disabled) return;
    restoreDraft();
    setOpen(true);
  }, [restoreDraft, isOpen, withPicker, restInputProps.disabled]);

  const pseudoTime = useMemo(() => {
    if (!value) return '';

    const timeOptions: Intl.DateTimeFormatOptions = isTimeWithSecondsType
      ? { hour: TWO_DIGIT_FORMAT, minute: TWO_DIGIT_FORMAT, second: TWO_DIGIT_FORMAT }
      : { hour: TWO_DIGIT_FORMAT, minute: TWO_DIGIT_FORMAT };

    return value.toLocaleTimeString([], timeOptions);
  }, [value, isTimeWithSecondsType]);

  const [isPositioned, setIsPositioned] = useState(false);

  const { refs, floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    middleware: [offset(4), flip(), shift()],
    whileElementsMounted: autoUpdate
  });

  useFloatingReferenceSync(inputRef, calendarRef, refs, setIsPositioned);

  const handleSetValues = useCallback(
    (isBlur?: boolean) => (date: Date | null, date2?: Date | null) => {
      if (!isBlur) {
        inputRef?.blur();
        if ((isTimePeriodType || isTimePeriodWithSecondsType) && onPeriodChange) {
          if (date && date2 && isAfter(date, date2)) {
            onPeriodChange(date2, date);
          } else {
            onPeriodChange(date || undefined, date2 || undefined);
          }
        } else if (onChange && date) {
          onChange(date);
        }
        setOpen(false);
      } else if (!isOpenOnInputFocus) {
        setOpen(false);
      }
    },
    [inputRef, onChange, onPeriodChange, isTimePeriodType, isTimePeriodWithSecondsType, isOpenOnInputFocus]
  );

  const handleAccept = useCallback(() => {
    const isPeriodType = isTimePeriodType || isTimePeriodWithSecondsType;

    const updatePeriod = () => {
      if (selectedTimeFirst || selectedTimeSecond) {
        if (selectedTimeFirst && selectedTimeSecond && isAfter(selectedTimeFirst, selectedTimeSecond)) {
          onPeriodChange(selectedTimeSecond, selectedTimeFirst);
        } else {
          onPeriodChange(selectedTimeFirst, selectedTimeSecond);
        }
      }
    };

    const updateTime = () => {
      if (onChange && selectedTime) {
        const baseDate = value || set(new Date(), { hours: 0, minutes: 0, seconds: 0, milliseconds: 0 });
        const newDate = set(baseDate, {
          hours: selectedTime.getHours(),
          minutes: selectedTime.getMinutes(),
          ...(isTimeWithSecondsType && { seconds: selectedTime.getSeconds() })
        });
        onChange(newDate);
      }
    };

    if (isPeriodType) {
      updatePeriod();
    } else {
      updateTime();
    }

    handleClose();
  }, [
    onChange,
    selectedTime,
    value,
    isTimeWithSecondsType,
    selectedTimeFirst,
    selectedTimeSecond,
    isTimePeriodType,
    isTimePeriodWithSecondsType,
    onPeriodChange,
    handleClose
  ]);

  const handleToggle = useCallback(() => {
    if (isOpen) {
      handleAccept();
    } else {
      handleFocus();
    }
  }, [isOpen, handleAccept, handleFocus]);

  const renderTimePickerPanel = () => (
    <ClickAwayListener
      excludeRef={[{ current: inputRef }, iconRef]}
      onClickAway={() => {
        if (!mobile && !isOpenOnInputFocus) {
          handleAccept();
        }
      }}
    >
      <div
        className={styles.opened}
        ref={setCalendarRef}
        style={
          mobile
            ? undefined
            : { ...floatingStyles, visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility'] }
        }
        data-popper-placement={placement}
      >
        <TimeSelector
          initialSelectedTimeFirst={selectedTimeFirst}
          initialSelectedTimeSecond={selectedTimeSecond}
          onChangeFirst={setSelectedTimeFirst}
          onChangeSecond={setSelectedTimeSecond}
          selectedTime={selectedTime}
          selectedParts={selectedParts}
          onChange={setSelectedTime}
          onPartsChange={setSelectedParts}
          selectedPartsFirst={selectedPartsFirst}
          selectedPartsSecond={selectedPartsSecond}
          onPartsChangeFirst={setSelectedPartsFirst}
          onPartsChangeSecond={setSelectedPartsSecond}
          isTimeWithSecondsType={isTimeWithSecondsType}
          isTimePeriodType={isTimePeriodType}
          isTimePeriodWithSecondsType={isTimePeriodWithSecondsType}
          disabled={disabledPanel}
          enabledHourFrom={enabledHourFrom}
          enabledHourTo={enabledHourTo}
          enabledMinuteFrom={enabledMinuteFrom}
          enabledMinuteTo={enabledMinuteTo}
          value={value}
          data-ui-time-selector
        />
      </div>
    </ClickAwayListener>
  );

  const renderOpenPicker = () => {
    if (mobile) {
      return ReactDOM.createPortal(
        <Modal
          isOpen
          onClose={handleCancel}
          disablePageScroll
          aria-labelledby={`${componentId}-sheet-title`}
          className={sheetStyles.sheet}
        >
          <div className={styles.sheetContent}>
            <header className={sheetStyles.header}>
              <h2 id={`${componentId}-sheet-title`}>
                {label ||
                  (isTimePeriodType || isTimePeriodWithSecondsType ? 'Выберите период времени' : 'Выберите время')}
              </h2>
            </header>
            <div className={styles.sheetSelector}>{renderTimePickerPanel()}</div>
            <div className={styles.sheetActions}>
              <Button
                onClick={handleAccept}
                disabled={
                  disabledPanel ||
                  (isTimePeriodType || isTimePeriodWithSecondsType
                    ? !selectedTimeFirst || !selectedTimeSecond
                    : !selectedTime)
                }
              >
                Применить
              </Button>
              <Button variant="secondary" onClick={handleCancel}>
                Отмена
              </Button>
            </div>
          </div>
        </Modal>,
        document.body
      );
    }
    const panel = renderTimePickerPanel();
    const container = withPortal ? document.getElementById(portalContainerId) : null;
    return container ? ReactDOM.createPortal(panel, container) : panel;
  };

  const renderTimepicker = () => (
    <div
      className={clsx(styles.root, className, restInputProps.disabled && styles.disabled, isOpen && styles.opened)}
      id={String(componentId)}
      data-ui-timepicker
    >
      {name && [ETimePickerType.time, ETimePickerType.timeWithSeconds].includes(type as ETimePickerType) && (
        <input type="hidden" name={name} value={value?.toISOString()} />
      )}
      <TimePickerInput
        ref={setInputRef}
        value={value}
        valueFrom={mobile ? committedPeriod.valueFrom : selectedTimeFirst}
        valueTo={mobile ? committedPeriod.valueTo : selectedTimeSecond}
        onChangeFirst={setSelectedTimeFirst}
        onChangeSecond={setSelectedTimeSecond}
        isTimeType={isTimeType}
        isTimeWithSecondsType={isTimeWithSecondsType}
        isTimePeriodType={isTimePeriodType}
        isTimePeriodWithSecondsType={isTimePeriodWithSecondsType}
        onChange={onChange}
        enabledHourFrom={enabledHourFrom}
        enabledHourTo={enabledHourTo}
        enabledMinuteFrom={enabledMinuteFrom}
        enabledMinuteTo={enabledMinuteTo}
        isOpenOnFocus={mobile || isOpenOnInputFocus}
        mobilePicker={mobile && withPicker}
        onEnterKeyDown={handleSetValues(false)}
        onTabKeyDown={handleSetValues(false)}
        onBlur={handleSetValues(true)}
        colored={colored}
        withIcon={withIcon}
        withPicker={withPicker}
        onToggle={handleToggle}
        iconRef={iconRef}
        label={label}
        reset={
          reset && (isTimePeriodType || isTimePeriodWithSecondsType ? !!(outerValueFrom || outerValueTo) : !!value)
        }
        onReset={onReset}
        {...restInputProps}
        onFocus={handleFocus}
        aria-haspopup={withPicker ? 'dialog' : undefined}
        aria-expanded={withPicker ? isOpen : undefined}
        data-ui-time-picker-input
      />
      {isOpen && withPicker && renderOpenPicker()}
    </div>
  );

  if (pseudo) {
    return <PseudoInput label={label}>{pseudoTime}</PseudoInput>;
  }

  if (isOpenOnInputFocus && !mobile) {
    return <ClickAwayListener onClickAway={handleAccept}>{renderTimepicker()}</ClickAwayListener>;
  }

  return renderTimepicker();
};

export default TimePicker;
