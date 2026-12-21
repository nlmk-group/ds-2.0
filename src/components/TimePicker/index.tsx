import React, { CSSProperties, FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

import Button from '@components/Button';
import ClickAwayListener from '@components/ClickAwayListener';
import { generateUUID, TWO_DIGIT_FORMAT, useUpdatedValues } from '@components/declaration';
import { useFloatingReferenceSync } from '@components/declaration/hooks';
import { resolvePortalDensity, useDensityContext } from '@components/Density';
import PseudoInput from '@components/PseudoInput';
import { OverlaySheet, useIsSheetPresentation } from '@components/utils/OverlaySheet';
import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react';
import clsx from 'clsx';
import { isAfter, isEqual, set } from 'date-fns';

import { ETimePickerType, TDateValues, TTimePickerType } from './types';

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
  presentation = 'auto',
  ...restInputProps
}) => {
  const isSheet = useIsSheetPresentation(presentation);
  const isTimeType = useMemo(() => type === ETimePickerType.time, [type]);
  const isTimeWithSecondsType = useMemo(() => type === ETimePickerType.timeWithSeconds, [type]);
  const isTimePeriodType = useMemo(() => type === ETimePickerType.period, [type]);
  const isTimePeriodWithSecondsType = useMemo(() => type === ETimePickerType.periodWithSeconds, [type]);

  const contextDensity = useDensityContext();
  const [isOpenOnInputFocus, setOpenOnFocus] = useState<boolean>(isOpenOnFocus);
  const [isOpen, setOpen] = useState(false);
  const [inputRef, setInputRef] = useState<null | HTMLInputElement>(null);
  const [calendarRef, setCalendarRef] = useState<null | HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const suppressFocusOpenRef = useRef(false);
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
    if (isSheet) {
      suppressFocusOpenRef.current = true;
      const clear = () => {
        suppressFocusOpenRef.current = false;
      };
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(clear);
      } else {
        window.setTimeout(clear, 0);
      }
    }
    setOpen(false);
  }, [isSheet]);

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
    if (!isOpen || isSheet) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleCancel();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isSheet, handleCancel]);

  const {
    onFocus: outerOnFocus,
    onClick: outerOnClick,
    ...safeRestInputProps
  } = restInputProps as typeof restInputProps & {
    onFocus?: () => void;
    onClick?: React.MouseEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  };

  const handleFocus = useCallback(() => {
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    outerOnFocus?.();
    setOpen(true);
  }, [outerOnFocus]);

  const handleInputClick: React.MouseEventHandler<HTMLInputElement | HTMLTextAreaElement> = useCallback(
    event => {
      outerOnClick?.(event);
      if (isSheet && isOpenOnInputFocus && !isOpen && !safeRestInputProps.disabled) {
        setOpen(true);
      }
    },
    [outerOnClick, isSheet, isOpenOnInputFocus, isOpen, safeRestInputProps.disabled]
  );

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
      if (isBlur && isSheet && isOpen) {
        return;
      }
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
    [
      isSheet,
      isOpen,
      inputRef,
      onChange,
      onPeriodChange,
      isTimePeriodType,
      isTimePeriodWithSecondsType,
      isOpenOnInputFocus
    ]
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
      setOpen(true);
    }
  }, [isOpen, handleAccept]);

  const portalDensity = withPortal || isSheet ? resolvePortalDensity(contextDensity, inputRef) : undefined;

  const renderTimeSelector = () => (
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
  );

  const renderTimePickerPanel = () => (
    <ClickAwayListener
      excludeRef={[{ current: inputRef }, iconRef]}
      onClickAway={() => {
        if (!isOpenOnInputFocus) {
          handleAccept();
        }
      }}
    >
      <div
        className={styles.opened}
        ref={setCalendarRef}
        style={{ ...floatingStyles, visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility'] }}
        data-density={portalDensity}
        data-popper-placement={placement}
      >
        {renderTimeSelector()}
      </div>
    </ClickAwayListener>
  );

  const renderOpenPanel = () => {
    if (!isOpen) return null;
    if (isSheet) {
      return (
        <OverlaySheet
          isOpen={isOpen}
          title={label || 'Выбор времени'}
          onClose={handleCancel}
          density={portalDensity}
          portalContainerId={portalContainerId}
          bodyClassName={styles.sheetBody}
          footer={
            <div className={styles.sheetFooter}>
              <Button
                type="button"
                variant="secondary"
                style={{ flex: '1 1 120px', width: 'auto', minWidth: 0 }}
                onClick={handleCancel}
              >
                Отмена
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={disabledPanel}
                style={{ flex: '1 1 120px', width: 'auto', minWidth: 0 }}
                onClick={handleAccept}
              >
                Применить
              </Button>
            </div>
          }
        >
          {renderTimeSelector()}
        </OverlaySheet>
      );
    }
    if (withPortal) {
      return ReactDOM.createPortal(
        renderTimePickerPanel(),
        (document.getElementById(portalContainerId) as HTMLElement) ?? document.body
      );
    }
    return renderTimePickerPanel();
  };

  const renderTimepicker = () => (
    <div
      className={clsx(
        styles.root,
        className,
        restInputProps.disabled && styles.disabled,
        isOpen && !isSheet && styles.opened
      )}
      id={String(componentId)}
      data-ui-timepicker
    >
      {name && [ETimePickerType.time, ETimePickerType.timeWithSeconds].includes(type as ETimePickerType) && (
        <input type="hidden" name={name} value={value?.toISOString()} />
      )}
      <TimePickerInput
        {...safeRestInputProps}
        ref={setInputRef}
        value={value}
        valueFrom={selectedTimeFirst}
        valueTo={selectedTimeSecond}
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
        isOpenOnFocus={isOpenOnInputFocus}
        suppressBlurCommit={isSheet && isOpen}
        onEnterKeyDown={handleSetValues(false)}
        onTabKeyDown={handleSetValues(false)}
        onBlur={handleSetValues(true)}
        onFocus={handleFocus}
        onClick={handleInputClick}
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
        data-ui-time-picker-input
      />
      {renderOpenPanel()}
    </div>
  );

  if (pseudo) {
    return <PseudoInput label={label}>{pseudoTime}</PseudoInput>;
  }

  if (isOpenOnInputFocus && !isSheet) {
    return <ClickAwayListener onClickAway={handleAccept}>{renderTimepicker()}</ClickAwayListener>;
  }

  return renderTimepicker();
};

export { TimePicker };
export default TimePicker;
