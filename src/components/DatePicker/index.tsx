import React, { CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

import ClickAwayListener from '@components/ClickAwayListener';
import { useUpdatedValues } from '@components/declaration';
import { ELocaleMapping } from '@components/declaration';
import { useFloatingReferenceSync } from '@components/declaration/hooks';
import { resolvePortalDensity, useDensityContext } from '@components/Density';
import PseudoInput from '@components/PseudoInput';
import { OverlaySheet, useIsSheetPresentation } from '@components/utils/OverlaySheet';
import { autoUpdate, flip, offset, shift, useFloating } from '@floating-ui/react';
import clsx from 'clsx';
import { isEqual, isSameMinute, isSameSecond } from 'date-fns';

import { TDatePickerProps, TDateValues, TShiftValues } from './types';

import styles from './Datepicker.module.scss';

import { defaultShiftLength, isEqualDatesAfterLevel, locale as localeStrings } from './helpers';
import { CalendarPanel, DatePickerInput } from './subcomponents';
import { LocaleProvider } from './utils';

/**
 * Компонент DatePicker для выбора даты и времени в различных форматах.
 * @component
 * @param {Object} props - Свойства компонента DatePicker.
 * @param {number|string} [props.id] - Уникальный идентификатор компонента.
 * @param {string} [props.locale='ru'] - Локаль для форматирования дат.
 * @param {TLevel} [props.level='day'] - Уровень детализации выбора даты.
 * @param {'date'|'time'|'seconds'|'period'|'shift'} [props.type='date'] - Тип пикера.
 * @param {string} [props.name] - Имя поля для использования в формах.
 * @param {string} [props.portalContainerId='root'] - ID контейнера для портала.
 * @param {Date} [props.valueFrom] - Начальная дата для периода.
 * @param {Date} [props.valueTo] - Конечная дата для периода.
 * @param {Date} [props.enabledFrom=new Date(1900, 0, 1)] - Минимальная доступная дата.
 * @param {Date} [props.enabledTo=new Date(2100, 11, 31)] - Максимальная доступная дата.
 * @param {function} [props.enabledHourFrom] - Функция для определения минимального доступного часа.
 * @param {function} [props.enabledHourTo] - Функция для определения максимального доступного часа.
 * @param {function} [props.enabledMinuteFrom] - Функция для определения минимальной доступной минуты.
 * @param {function} [props.enabledMinuteTo] - Функция для определения максимальной доступной минуты.
 * @param {Date} [props.value] - Выбранное значение даты.
 * @param {function} [props.onPeriodChange] - Обработчик изменения периода.
 * @param {function} [props.onChange] - Обработчик изменения даты.
 * @param {string} [props.className] - Дополнительный CSS класс.
 * @param {number} [props.shiftFrom] - Начальное значение смены для типа 'shift'.
 * @param {number} [props.shiftTo] - Конечное значение смены для типа 'shift'.
 * @param {2|3} [props.shiftLength=defaultShiftLength] - Длина смены.
 * @param {boolean} [props.disableChange] - Флаг для отключения возможности изменения.
 * @param {boolean} [props.withPortal] - Флаг для рендеринга в портале.
 * @param {boolean} [props.colored] - Флаг для применения цветовых стилей.
 * @param {boolean} [props.pseudo] - Флаг для отображения псевдо-инпута.
 * @param {ReactNode} [props.pseudoChildren] - Содержимое для псевдо-инпута.
 * @param {boolean} [props.disableChangesOnBlur=false] - Флаг для отключения изменений при потере фокуса.
 * @param {boolean} [props.isOpenOnFocus=false] - Флаг для открытия пикера при фокусе.
 * @param {boolean} [props.isHideYear=false] - Флаг для скрытия года.
 * @param {boolean} [props.withoutWeekdays=false] - Флаг для отображения без дней недели.
 * @param {function} [props.onPanelChange] - Обработчик изменения панели.
 * @param {function} [props.onSelect] - Обработчик выбора даты.
 * @param {boolean} [props.infiniteTimeScroll] - Флаг для бесконечной прокрутки времени.
 * @param {boolean} [props.reset=false] - Флаг наличия кнопки сброса.
 * @param {function} [props.onReset] - Обработчик сброса значения.
 * @param {function} [props.onFocus] - Обработчик события фокуса на инпуте или клике на иконку календаря.
 * @param {function} [props.onBlur] - Обработчик события потери фокуса инпутом.
 * @param {boolean} [props.error] - Флаг ошибки, влияет на стиль компонента.
 * @param {string} [props.helperText] - Вспомогательный текст, отображаемый под инпутом.
 * @returns {JSX.Element} Компонент DatePicker.
 */

export const DatePicker: TDatePickerProps = ({
  id,
  locale = ELocaleMapping.ru,
  level = 'day',
  type = 'date',
  name,
  portalContainerId = 'root',
  valueFrom: outerValueFrom,
  valueTo: outerValueTo,
  enabledFrom = new Date(1900, 0, 1),
  enabledTo = new Date(2100, 11, 31),
  enabledHourFrom,
  enabledHourTo,
  enabledMinuteFrom,
  enabledMinuteTo,
  value: externalValue,
  onPeriodChange: outerOnPeriodChange,
  onChange: outerOnChange,
  className,
  shiftFrom: outerShiftFrom,
  shiftTo: outerShiftTo,
  shiftLength = defaultShiftLength,
  disableChange,
  withPortal,
  colored,
  pseudo,
  pseudoChildren,
  disableChangesOnBlur = false,
  isOpenOnFocus = false,
  isHideYear = false,
  withoutWeekdays = false,
  onPanelChange,
  onSelect,
  infiniteTimeScroll,
  reset,
  onReset,
  error,
  helperText,
  presentation = 'auto',
  ...restInputProps
}) => {
  const isSheet = useIsSheetPresentation(presentation);
  const withPeriod = useMemo(() => ['period', 'shift'].includes(type), [type]);
  const withTime = useMemo(() => ['time', 'seconds'].includes(type), [type]);
  const withSeconds = useMemo(() => type === 'seconds', [type]);
  const withShift = useMemo(() => type === 'shift', [type]);
  const contextDensity = useDensityContext();
  const [isOpen, setOpen] = useState(false);
  const [inputRef, setInputRef] = useState<null | HTMLInputElement>(null);
  const [calendarElement, setCalendarElement] = useState<null | HTMLDivElement>(null);
  const calendarRef = useRef<null | HTMLDivElement>(null);
  const suppressFocusOpenRef = useRef(false);
  const [syncCount, setSyncCount] = useState(0);

  id = useMemo(() => `DatePicker-${id?.toString() ?? performance.now().toString().split('.').join('')}`, [id]);

  const {
    value: { valueFrom, valueTo },
    onChange: innerOnPeriodChange
  } = useUpdatedValues<TDateValues>(
    useMemo(() => ({ valueFrom: outerValueFrom, valueTo: outerValueTo }), [outerValueFrom, outerValueTo]),
    useCallback((a: TDateValues, b: TDateValues) => {
      if (a.valueFrom === undefined || b.valueFrom === undefined) {
        return a.valueFrom === b.valueFrom;
      }
      if (a.valueTo === undefined || b.valueTo === undefined) {
        return a.valueTo === b.valueTo;
      }
      return isEqual(a.valueFrom, b.valueFrom) && isEqual(a.valueTo, b.valueTo);
    }, [])
  );

  const {
    value: { shiftFrom, shiftTo },
    onChange: innerShiftChange
  } = useUpdatedValues<TShiftValues>(
    useMemo(
      () => ({
        shiftFrom: outerShiftFrom,
        shiftTo: outerShiftTo
      }),
      [outerShiftFrom, outerShiftTo]
    )
  );

  const { value, onChange: innerOnChange } = useUpdatedValues<Date | undefined>(externalValue);

  const onChange = useCallback(
    (date: Date) => {
      innerOnChange(date);
      if (outerOnChange) {
        outerOnChange(date);
      }
    },
    [innerOnChange, outerOnChange]
  );

  const onPeriodChange = useCallback(
    (valueFrom?: Date, valueTo?: Date, shiftFrom?: number, shiftTo?: number) => {
      if (outerOnPeriodChange) {
        outerOnPeriodChange(valueFrom, valueTo, shiftFrom, shiftTo);
      }
      if (valueFrom || valueTo) {
        innerOnPeriodChange({ valueFrom, valueTo });
      }
      if (shiftFrom || shiftTo) {
        innerShiftChange({ shiftFrom, shiftTo });
      }
    },
    [innerOnPeriodChange, innerShiftChange, outerOnPeriodChange]
  );

  const outerValue = useMemo(() => {
    return value ? new Date(value) : undefined;
  }, [value, syncCount]);

  const inputValueFrom = useMemo(() => (valueFrom ? new Date(valueFrom) : undefined), [valueFrom, syncCount]);
  const inputValueTo = useMemo(() => (valueTo ? new Date(valueTo) : undefined), [valueTo, syncCount]);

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

  const handleReset = useCallback(() => {
    setSyncCount(count => count + 1);
    handleClose();
  }, [handleClose]);

  useEffect(() => {
    if (pseudo) {
      handleClose();
    }
  }, [handleClose, pseudo]);

  const [isPositioned, setIsPositioned] = useState(false);

  const { refs, floatingStyles, placement } = useFloating({
    placement: 'bottom-start',
    middleware: [offset(4), flip(), shift()],
    whileElementsMounted: autoUpdate
  });

  useFloatingReferenceSync(inputRef, calendarElement, refs, positioned => {
    if (calendarElement && positioned) {
      calendarRef.current = calendarElement;
    }
    setIsPositioned(positioned);
  });

  const handleSetValues = useCallback(
    (isBlur?: boolean) => (date: any, date2: any, shiftFrom: any, shiftTo: any) => {
      if (isBlur && disableChangesOnBlur) {
        return;
      }

      inputRef?.blur();

      if (withPeriod && onPeriodChange) {
        if (withShift) {
          onPeriodChange(date || undefined, date2 || undefined, shiftFrom || undefined, shiftTo || undefined);
        } else {
          onPeriodChange(date || undefined, date2 || undefined);
        }
        setSyncCount(count => count + 1);
      } else if (outerOnChange) {
        if (date && date instanceof Date && !isNaN(date.getTime())) {
          innerOnChange(date);
          outerOnChange(date);
        } else if (date === null || date === undefined) {
          innerOnChange(undefined);
          outerOnChange(undefined as any);
        }
      }
      setOpen(false);
    },
    [inputRef, onPeriodChange, withPeriod, withShift, disableChangesOnBlur, innerOnChange, outerOnChange]
  );

  const handleFocus = useCallback(() => {
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    restInputProps.onFocus?.();
    setOpen(true);
  }, [restInputProps.onFocus]);

  const isSameDate = useCallback(
    (a?: Date | null, b?: Date | null) => {
      if (!a || !b) {
        return !a && !b;
      }
      if (withTime) {
        return withSeconds ? isSameSecond(a, b) : isSameMinute(a, b);
      }
      return isEqualDatesAfterLevel(level, a, b);
    },
    [level, withSeconds, withTime]
  );

  const isSameValue = useCallback(
    (date?: Date | null, date2?: Date | null, newShiftFrom?: number, newShiftTo?: number) => {
      if (!withPeriod) {
        return isSameDate(date, value);
      }
      const isSameShift = (newShiftFrom || undefined) === shiftFrom && (newShiftTo || undefined) === shiftTo;
      const isSamePeriod = isSameDate(date, valueFrom) && isSameDate(date2, valueTo);

      return isSamePeriod && (!withShift || isSameShift);
    },
    [isSameDate, shiftFrom, shiftTo, value, valueFrom, valueTo, withPeriod, withShift]
  );

  const handleBlur = useCallback(
    (date?: Date | null, date2?: Date | null, newShiftFrom?: number, newShiftTo?: number) => {
      if (isSheet && isOpen) {
        return;
      }

      restInputProps.onBlur?.();

      if (!disableChangesOnBlur && isSameValue(date, date2, newShiftFrom, newShiftTo)) {
        inputRef?.blur();
        setSyncCount(count => count + 1);
        setOpen(false);
        return;
      }

      handleSetValues(true)(date, date2, newShiftFrom, newShiftTo);
    },
    [restInputProps.onBlur, isSheet, isOpen, disableChangesOnBlur, isSameValue, inputRef, handleSetValues]
  );

  const handleInputClick: React.MouseEventHandler<HTMLElement> = useCallback(
    event => {
      (restInputProps.onClick as React.MouseEventHandler<HTMLElement> | undefined)?.(event);
      if (isSheet && isOpenOnFocus && !isOpen && !restInputProps.disabled) {
        setOpen(true);
      }
    },
    [restInputProps.onClick, restInputProps.disabled, isSheet, isOpenOnFocus, isOpen]
  );

  const portalDensity = withPortal || isSheet ? resolvePortalDensity(contextDensity, inputRef) : undefined;

  const renderCalendarPanel = (inSheet = false) => (
    <CalendarPanel
      type={type}
      level={level}
      ref={inSheet ? undefined : setCalendarElement}
      withPeriod={withPeriod}
      valueFrom={valueFrom}
      valueTo={valueTo}
      enabledHourFrom={enabledHourFrom}
      enabledHourTo={enabledHourTo}
      enabledMinuteFrom={enabledMinuteFrom}
      enabledMinuteTo={enabledMinuteTo}
      shiftFrom={shiftFrom}
      shiftTo={shiftTo}
      shiftLength={shiftLength}
      value={value}
      onClose={handleClose}
      onReset={handleReset}
      disableChange={disableChange}
      disableChangesOnBlur={disableChangesOnBlur}
      onChange={onChange}
      onPeriodChange={onPeriodChange}
      withTime={withTime}
      enabledTo={enabledTo}
      enabledFrom={enabledFrom}
      style={
        inSheet
          ? { position: 'static', boxShadow: 'none', marginTop: 0 }
          : { ...floatingStyles, visibility: (isPositioned ? 'visible' : 'hidden') as CSSProperties['visibility'] }
      }
      withShift={withShift}
      withSeconds={withSeconds}
      isOpenOnFocus={inSheet ? true : isOpenOnFocus}
      isSheet={inSheet}
      isHideYear={isHideYear}
      withoutWeekdays={withoutWeekdays}
      onPanelChange={onPanelChange}
      onSelect={onSelect}
      infiniteTimeScroll={infiniteTimeScroll}
      data-density={inSheet ? undefined : portalDensity}
      data-popper-placement={inSheet ? undefined : placement}
      data-ui-datepicker-calendar-panel
    />
  );

  const portalContainer = document.getElementById(portalContainerId) as HTMLElement;
  const isEnglish = locale === ELocaleMapping.en;
  let defaultSheetTitle = isEnglish ? 'Select date' : 'Выберите дату';
  if (withPeriod) {
    defaultSheetTitle = isEnglish ? 'Select period' : 'Выберите период';
  } else if (withTime) {
    defaultSheetTitle = isEnglish ? 'Select date and time' : 'Выберите дату и время';
  }

  const renderOpenPanel = () => {
    if (!isOpen) return null;
    if (isSheet) {
      return (
        <OverlaySheet
          isOpen={isOpen}
          title={restInputProps.label || defaultSheetTitle}
          onClose={handleClose}
          density={portalDensity}
          portalContainerId={portalContainerId}
          bodyClassName={styles.sheetBody}
        >
          {renderCalendarPanel(true)}
        </OverlaySheet>
      );
    }
    if (withPortal) {
      return ReactDOM.createPortal(<>{renderCalendarPanel()}</>, portalContainer ?? document.body);
    }
    return <>{renderCalendarPanel()}</>;
  };

  const renderDatepicker = () => (
    <div
      className={clsx(
        styles.root,
        className,
        restInputProps.disabled && styles.disabled,
        isOpen && !isSheet && styles.isOpen
      )}
      id={id as any}
    >
      {name && ['date', 'time', 'seconds'].includes(type) && (
        <input type="hidden" name={name} value={value?.toISOString()} />
      )}
      {name && ['period', 'shift'].includes(type) && (
        <>
          <input type="hidden" name={`${name}-from`} value={valueFrom?.toISOString()} />
          <input type="hidden" name={`${name}-to`} value={valueTo?.toISOString()} />
        </>
      )}
      {name && type === 'shift' && (
        <>
          <input type="hidden" name={`${name}-shift-from`} value={shiftFrom} />
          <input type="hidden" name={`${name}-shift-to`} value={shiftTo} />
        </>
      )}
      <DatePickerInput
        level={level}
        ref={setInputRef}
        showTime={withTime}
        value={outerValue}
        onChange={onChange}
        enabledFrom={enabledFrom}
        enabledTo={enabledTo}
        enabledHourFrom={enabledHourFrom}
        enabledHourTo={enabledHourTo}
        enabledMinuteFrom={enabledMinuteFrom}
        enabledMinuteTo={enabledMinuteTo}
        withPeriod={withPeriod}
        valueFrom={inputValueFrom}
        valueTo={inputValueTo}
        shiftFrom={shiftFrom}
        shiftTo={shiftTo}
        shiftLength={shiftLength}
        withShift={withShift}
        withSeconds={withSeconds}
        isOpenOnFocus={isOpenOnFocus}
        onEnterKeyDown={handleSetValues(false)}
        onTabKeyDown={handleSetValues(false)}
        colored={colored}
        reset={reset}
        onReset={onReset}
        isHideYear={isHideYear}
        disableChangesOnBlur={disableChangesOnBlur}
        error={error}
        helperText={helperText}
        {...restInputProps}
        onClick={handleInputClick}
        onFocus={handleFocus}
        onBlur={handleBlur}
        data-ui-datepicker-input
      />
      {renderOpenPanel()}
    </div>
  );

  const localeData = localeStrings[locale];
  const pseudoLabel = withTime ? localeData.label.showtime : localeData.label.default;

  return (
    <LocaleProvider value={locale}>
      {pseudo ? (
        <PseudoInput label={pseudoLabel}>{pseudoChildren}</PseudoInput>
      ) : (
        (isOpenOnFocus && !isSheet && (
          <ClickAwayListener excludeRef={calendarRef} onClickAway={handleClose}>
            {renderDatepicker()}
          </ClickAwayListener>
        )) || <>{renderDatepicker()}</>
      )}
    </LocaleProvider>
  );
};

export default DatePicker;
