import React, {
  ChangeEvent,
  ClipboardEvent,
  forwardRef,
  KeyboardEvent,
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { useIMask } from 'react-imask';

import {
  dateDigitOffsetByLevel,
  dateFormat,
  dateFormatByLevel,
  dateFormatWithoutYear,
  dateMask,
  dateMaskWithoutYear,
  dateTimeFormat,
  dateTimeFormatWithoutYear,
  dateTimeMask,
  dateTimeMaskWithoutYear,
  dateTimeSecondsFormat,
  dateTimeSecondsFormatWithoutYear,
  dateTimeSecondsMask,
  dateTimeSecondsMaskWithoutYear,
  defaultShiftLength,
  isEqualDatesAfterLevel,
  LEVEL_MAPPING_ENUM,
  locale,
  monthAndYearFormat,
  monthAndYearMask,
  numberedDateByLevel,
  onlyYearFormat,
  onlyYearMask,
  periodInnerMaskByLevel,
  periodMaskByLevel,
  periodMaskByLeveWithOneDate,
  periodWithShiftsMaskCustom,
  periodWithShiftsMaskDefault,
  quarterAndYearMask,
  quarterFormatInput,
  quarterMonthKeys
} from '@components/DatePicker/helpers';
import { useLocale } from '@components/DatePicker/utils';
import { customInputColors, sizesMappingInput } from '@components/declaration';
import { CalendarSvgIcon } from '@components/Icon/IconsInternal';
import Input from '@components/Input';
import clsx from 'clsx';
import { format, isValid, parse, set } from 'date-fns';

import { IDatePickerInputProps } from './types';

import styles from './DatePickerInput.module.scss';

import { DateInputResult, parsePeriodInput } from './parsePeriodInput';

const PERIOD_SEPARATOR = ' — ';

const replaceAt = (str: string, pos: number, chars: string) =>
  str.substring(0, pos) + chars + str.substring(pos + chars.length);

const clearDigits = (str: string, from: number, to: number) =>
  str.substring(0, from) + str.substring(from, to).replace(/[0-9]/g, '_') + str.substring(to);

const isValidPair = (first: string, second: string, isDay: boolean) =>
  !(first === '0' && second === '0') && !(isDay ? first === '3' && +second > 1 : first === '1' && +second > 2);

export const DatePickerInput = forwardRef<HTMLInputElement | null, IDatePickerInputProps>(
  (
    {
      withPeriod,
      valueFrom,
      valueTo,
      className,
      disabled,
      showTime,
      onFocus,
      onBlur,
      onEnterKeyDown,
      onTabKeyDown,
      value,
      enabledTo,
      enabledFrom,
      enabledHourFrom,
      enabledHourTo,
      enabledMinuteFrom,
      enabledMinuteTo,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      onChange,
      withShift,
      withSeconds,
      shiftTo,
      shiftFrom,
      shiftLength,
      level,
      isOpenOnFocus,
      isHideYear,
      disableChangesOnBlur,
      reset,
      onReset,
      error,
      helperText,
      ...props
    },
    ref
  ) => {
    const language = useLocale();
    const [innerMaskedValue, setInnerMaskedValue] = useState('');
    const [focused, setFocused] = React.useState(false);
    const _inputRef = useRef<HTMLInputElement>(null);
    const prevValueRef = useRef<string>('');
    const isEnterPressedRef = useRef<boolean>(false);
    const isFullySelectedRef = useRef<boolean>(false);

    const getEmptyMaskForLevel = useCallback(() => {
      if (level === LEVEL_MAPPING_ENUM.quarter) {
        return `_ квартал ____`;
      }
      if (level === LEVEL_MAPPING_ENUM.year) {
        return '____';
      }
      if (level === LEVEL_MAPPING_ENUM.month) {
        return '__.____';
      }
      if (showTime) {
        if (withSeconds) {
          return isHideYear ? '__.__  __:__:__' : '__.__.____  __:__:__';
        }
        return isHideYear ? '__.__  __:__' : '__.__.____  __:__';
      }
      return isHideYear ? '__.__' : '__.__.____';
    }, [level, showTime, withSeconds, isHideYear]);

    const getEmptyMask = useCallback(() => {
      return periodInnerMaskByLevel(locale[language].quarterTranslation)[level];
    }, [level, language]);

    const getEmptyMaskForPeriod = useCallback(() => {
      const emptyDate = withShift ? `${getEmptyMask()}/_` : getEmptyMask();
      return `${emptyDate}${PERIOD_SEPARATOR}${emptyDate}`;
    }, [getEmptyMask, withShift]);

    const singleDateValue = useMemo(() => {
      if (!withPeriod || withShift || !valueFrom || !valueTo || !isEqualDatesAfterLevel(level, valueFrom, valueTo)) {
        return '';
      }

      return level === LEVEL_MAPPING_ENUM.quarter
        ? quarterFormatInput(valueFrom)
        : format(valueFrom, dateFormatByLevel[level]);
    }, [level, valueFrom, valueTo, withPeriod, withShift]);

    const equalDatesValue = singleDateValue && `${singleDateValue}${PERIOD_SEPARATOR}${singleDateValue}`;

    const onInputFocus = () => {
      const input = maskRef.current;
      isFullySelectedRef.current = Boolean(
        equalDatesValue && input && input.selectionStart === 0 && input.selectionEnd === input.value.length
      );
      setFocused(true);

      if (!withPeriod && !value && !innerMaskedValue) {
        const emptyMask = getEmptyMaskForLevel();
        setInnerMaskedValue(emptyMask);
        prevValueRef.current = emptyMask;
      } else if (withPeriod && !valueFrom && !valueTo && !innerMaskedValue) {
        const emptyMask = getEmptyMaskForPeriod();
        setInnerMaskedValue(emptyMask);
        prevValueRef.current = emptyMask;
      }

      if (onFocus && isOpenOnFocus) {
        onFocus();
      }
    };
    const onInputBlur = () => setFocused(false);

    useEffect(() => {
      let newValue = '';

      if (!withPeriod) {
        if (!value) {
          newValue = '';
        } else {
          if (level === LEVEL_MAPPING_ENUM.month || level === LEVEL_MAPPING_ENUM.year) {
            const dateFormat = dateFormatByLevel[level];
            newValue = format(value, dateFormat);
          } else if (level === LEVEL_MAPPING_ENUM.quarter) {
            const quarter = Math.floor((value.getMonth() + 3) / 3);
            const year = value.getFullYear();
            newValue = `${quarter} квартал ${year}`;
          } else {
            const dateFormatMask = isHideYear ? dateFormatWithoutYear : dateFormat;
            const dateTimeFormatMask = isHideYear ? dateTimeFormatWithoutYear : dateTimeFormat;
            const dateTimeSecondsFormatMask = isHideYear ? dateTimeSecondsFormatWithoutYear : dateTimeSecondsFormat;
            const withSecondsCondition = () => {
              return withSeconds ? dateTimeSecondsFormatMask : dateTimeFormatMask;
            };

            const defaultFormat = showTime ? withSecondsCondition() : dateFormatMask;

            newValue = format(value, defaultFormat);
          }
        }
      }

      if (withPeriod) {
        const emptyMask = getEmptyMask();
        const valueFromFormatted = valueFrom ? format(valueFrom, dateFormatByLevel[level]) : '';
        const valueToFormatted = valueTo ? format(valueTo, dateFormatByLevel[level]) : '';

        if (!valueFromFormatted && !valueToFormatted) {
          newValue = '';
        } else if (singleDateValue) {
          newValue = singleDateValue;
        } else {
          const shiftFromValue = valueFromFormatted ? (shiftFrom ?? '_') : '_';
          const shiftToValue = valueToFormatted ? (shiftTo ?? '_') : '_';
          const periodSeparator = ' — ';

          let formattedValue = '';

          if (withShift) {
            formattedValue = `${valueFromFormatted || emptyMask}/${shiftFromValue}${periodSeparator}${
              valueToFormatted || emptyMask
            }/${shiftToValue}`;
          } else if (valueFrom && valueTo && level === LEVEL_MAPPING_ENUM.quarter) {
            formattedValue = `${quarterFormatInput(valueFrom)}${periodSeparator}${quarterFormatInput(valueTo)}`;
          } else {
            formattedValue = `${valueFromFormatted || emptyMask}${periodSeparator}${valueToFormatted || emptyMask}`;
          }

          newValue = formattedValue;
        }
      }

      setInnerMaskedValue(newValue);
      prevValueRef.current = newValue;
    }, [
      level,
      shiftFrom,
      shiftTo,
      showTime,
      singleDateValue,
      value,
      valueFrom,
      valueTo,
      withPeriod,
      withSeconds,
      withShift
    ]);

    const mask = useMemo(() => {
      const oneDateMask = periodMaskByLeveWithOneDate(locale[language].quarterTranslation)[level];
      const periodMask = periodMaskByLevel(locale[language].quarterTranslation)[level];

      const dateTimeMaskValue = isHideYear ? dateTimeMaskWithoutYear : dateTimeMask;
      const dateTimeSecondsMaskValue = isHideYear ? dateTimeSecondsMaskWithoutYear : dateTimeSecondsMask;

      const periodWithShiftsMaskDefaultValue =
        shiftLength === defaultShiftLength ? periodWithShiftsMaskDefault : periodWithShiftsMaskCustom;

      if (level !== LEVEL_MAPPING_ENUM.day && !withPeriod) {
        return oneDateMask;
      }
      if (withPeriod) {
        if (withShift) {
          return periodWithShiftsMaskDefaultValue;
        }
        if (!focused && equalDatesValue) {
          return oneDateMask;
        }
        if (focused && equalDatesValue) {
          setInnerMaskedValue(equalDatesValue);
          prevValueRef.current = equalDatesValue;
          return periodMask;
        } else {
          return periodMask;
        }
      }
      if (showTime) {
        if (withSeconds) {
          return dateTimeSecondsMaskValue;
        }
        return dateTimeMaskValue;
      }
      return isHideYear ? dateMaskWithoutYear : dateMask;
    }, [
      equalDatesValue,
      focused,
      level,
      shiftLength,
      showTime,
      valueFrom,
      valueTo,
      withPeriod,
      withSeconds,
      withShift
    ]);

    const { ref: maskRef, maskRef: imaskRef } = useIMask<HTMLInputElement>(
      withPeriod
        ? {
            mask: '',
            lazy: false
          }
        : {
            mask: mask,
            definitions: {
              '9': /[0-9]/,
              '3': /[0-3]/,
              '2': /[0-2]/
            },
            lazy: !innerMaskedValue
          },
      {
        onAccept: (value, _mask, event) => {
          if (!withPeriod) {
            setInnerMaskedValue(current => (event || current === innerMaskedValue ? value : current));
          }
        }
      }
    );

    useEffect(() => {
      if (!ref) return;

      if (typeof ref === 'function') {
        ref(maskRef.current as HTMLInputElement | null);
        return;
      }

      (ref as RefObject<HTMLInputElement | null>).current = maskRef.current as HTMLInputElement | null;
    }, [ref, maskRef]);

    useLayoutEffect(() => {
      if (focused && isFullySelectedRef.current) {
        maskRef.current?.select();
      }
    }, [focused, maskRef]);

    useEffect(() => {
      const imask = imaskRef.current;
      if (withPeriod || !imask) return;

      if (imask.value !== innerMaskedValue) {
        imask.value = innerMaskedValue;
        setInnerMaskedValue(current => (current === innerMaskedValue ? imask.value : current));
      }

      if (focused && !imask.unmaskedValue) {
        imask.alignCursorFriendly();
      }
    }, [focused, innerMaskedValue, imaskRef, mask, withPeriod]);

    const isValueMatchesTheMask = (mask: string, value: string) => mask.replace(/9/gi, '_') === value;

    const applyIfEnabled = (
      dateFrom: Date | null = null,
      dateTo: Date | null = null,
      startShift?: number,
      endShift?: number
    ): DateInputResult => {
      const endpoints = [dateFrom, dateTo]
        .filter((date): date is Date => date !== null)
        .map(date => numberedDateByLevel(date, level));
      const allowed =
        !dateFrom ||
        ((!enabledFrom || endpoints.some(n => n >= numberedDateByLevel(enabledFrom, level))) &&
          (!enabledTo || endpoints.some(n => n <= numberedDateByLevel(enabledTo, level))));
      if (withPeriod) {
        const start = allowed ? dateFrom : valueFrom;
        const end = allowed ? dateTo : valueTo;
        return [start ? new Date(start) : null, end ? new Date(end) : null, startShift, endShift];
      }
      const chosen = allowed ? dateFrom : value;
      if (!chosen) return [null, null, undefined, undefined];
      const reference = dateFrom ?? chosen;
      const firstHour = Number(enabledHourFrom?.(reference) ?? 0);
      const lastHour = Number(enabledHourTo?.(reference) ?? 23);
      const firstMinute = enabledMinuteFrom?.(reference) ?? 0;
      const lastMinute = enabledMinuteTo?.(reference) ?? 59;
      const hour = chosen.getHours();
      const minute = chosen.getMinutes();
      const result = set(chosen, {
        hours: hour >= firstHour && hour <= lastHour ? hour : firstHour,
        minutes: minute >= firstMinute && minute <= lastMinute ? minute : firstMinute
      });
      return [result, null, undefined, undefined];
    };

    const computeNewDate = useCallback((): DateInputResult => {
      try {
        if (!withPeriod) {
          const numOfPlaceholders = innerMaskedValue.match(/_/gi);
          if (!numOfPlaceholders && innerMaskedValue) {
            let newDate: Date | null;

            if (level === LEVEL_MAPPING_ENUM.quarter) {
              const [quarter, , year] = innerMaskedValue.split(' ');
              newDate = new Date(+year, quarterMonthKeys[Number(quarter) as keyof typeof quarterMonthKeys]);
            } else {
              const formats = {
                date: isHideYear ? dateFormatWithoutYear : dateFormat,
                dateTime: isHideYear ? dateTimeFormatWithoutYear : dateTimeFormat,
                dateTimeSeconds: isHideYear ? dateTimeSecondsFormatWithoutYear : dateTimeSecondsFormat
              };

              let format = formats.date;

              if (level === LEVEL_MAPPING_ENUM.year) {
                format = onlyYearFormat;
              } else if (level === LEVEL_MAPPING_ENUM.month) {
                format = monthAndYearFormat;
              } else if (showTime) {
                format = withSeconds ? formats.dateTimeSeconds : formats.dateTime;
              }

              newDate = parse(innerMaskedValue, format, new Date());
            }

            if (isValid(newDate)) {
              return [newDate, null, undefined, undefined];
            } else {
              return [value || null, null, undefined, undefined];
            }
          }

          const levelMasks = {
            year: onlyYearMask,
            month: monthAndYearMask,
            quarter: quarterAndYearMask(locale[language].quarterTranslation)
          };
          const withSecondsCondition = withSeconds ? dateTimeSecondsMask : dateTimeMask;
          const mask = showTime ? withSecondsCondition : dateMask;
          const maskForMatching = levelMasks[level as keyof typeof levelMasks] || mask;
          const isValueMatchingMask = isValueMatchesTheMask(maskForMatching, innerMaskedValue);

          if (isValueMatchingMask) {
            return [null, null, undefined, undefined];
          }

          if (numOfPlaceholders) {
            return [value === undefined || value === null ? null : value, undefined, undefined, undefined];
          }
        } else {
          if (equalDatesValue && innerMaskedValue === equalDatesValue) {
            return [valueFrom ?? null, valueTo ?? null, undefined, undefined];
          }
          return parsePeriodInput(innerMaskedValue, level, withShift, valueFrom, valueTo);
        }
      } catch {
        return [valueFrom ?? value ?? null, valueTo ?? null, undefined, undefined];
      }
      return [null, null, undefined, undefined];
    }, [
      equalDatesValue,
      innerMaskedValue,
      isHideYear,
      language,
      level,
      showTime,
      value,
      valueFrom,
      valueTo,
      withPeriod,
      withSeconds,
      withShift
    ]);

    const rollbackPeriodValue = useCallback(() => {
      const emptyMask = getEmptyMask();
      const valueFromFormatted = valueFrom ? format(valueFrom, dateFormatByLevel[level]) : '';
      const valueToFormatted = valueTo ? format(valueTo, dateFormatByLevel[level]) : '';

      if (valueFromFormatted || valueToFormatted) {
        const periodSeparator = ' — ';
        let newValue = '';

        if (singleDateValue) {
          newValue = singleDateValue;
        } else if (withShift) {
          const shiftFromValue = valueFromFormatted ? (shiftFrom ?? '_') : '_';
          const shiftToValue = valueToFormatted ? (shiftTo ?? '_') : '_';
          newValue = `${valueFromFormatted || emptyMask}/${shiftFromValue}${periodSeparator}${
            valueToFormatted || emptyMask
          }/${shiftToValue}`;
        } else if (level === LEVEL_MAPPING_ENUM.quarter) {
          newValue = `${valueFrom ? quarterFormatInput(valueFrom) : ''}${periodSeparator}${
            valueTo ? quarterFormatInput(valueTo) : ''
          }`;
        } else {
          newValue = `${valueFromFormatted || emptyMask}${periodSeparator}${valueToFormatted || emptyMask}`;
        }

        setInnerMaskedValue(newValue);
        prevValueRef.current = newValue;
      } else {
        setInnerMaskedValue('');
        prevValueRef.current = '';
      }
    }, [valueFrom, valueTo, level, withShift, shiftFrom, shiftTo, getEmptyMask, singleDateValue]);

    const isPartFullyEmpty = useCallback((part: string): boolean => {
      if (!part) return true;
      const digitsOnly = part.replace(/[^0-9_]/g, '');
      return digitsOnly === '' || /^_+$/.test(digitsOnly);
    }, []);

    const hasIncompleteInput = useCallback(
      (dateParts: string[]): boolean => {
        return dateParts.some(part => {
          if (!part) return false;
          return part.includes('_') && !isPartFullyEmpty(part);
        });
      },
      [isPartFullyEmpty]
    );

    const insertPeriodDigits = useCallback(
      (value: string, selectionStart: number, selectionEnd: number, digits: string) => {
        const template = getEmptyMaskForPeriod();
        const rightDateStart = template.indexOf(PERIOD_SEPARATOR) + PERIOD_SEPARATOR.length;
        const isWholePeriod = digits.length === template.split('_').length - 1;
        const getNextPos = (pos: number) => {
          const nextPos = template.indexOf('_', pos);
          return nextPos === -1 ? template.length : nextPos;
        };

        let result = isWholePeriod
          ? template
          : clearDigits(value + template.substring(value.length), selectionStart, selectionEnd);
        let caret = isWholePeriod ? 0 : selectionStart;

        const findEmptySlot = (from: number) => {
          for (let i = from; i < template.length; i++) {
            if (template[i] === '_' && result[i] === '_') {
              return i;
            }
          }
        };

        for (const digit of digits) {
          const targetPos = template[caret] === '_' ? caret : (findEmptySlot(caret) ?? findEmptySlot(0));
          if (targetPos === undefined) {
            break;
          }

          const dateStart = targetPos < rightDateStart ? 0 : rightDateStart;
          const dotsBeforePos = template.substring(dateStart, targetPos).split('.').length - 1;
          const normalizedPos = targetPos - dateStart - dotsBeforePos + dateDigitOffsetByLevel[level];
          const isDay = normalizedPos < 2;
          const isFirstDigit = normalizedPos === 0 || normalizedPos === 2;

          if (isFirstDigit && +digit > (isDay ? 3 : 1)) {
            result = replaceAt(result, targetPos, `0${digit}`);
            caret = getNextPos(targetPos + 2);
            continue;
          }

          if ((normalizedPos === 1 || normalizedPos === 3) && !isValidPair(result[targetPos - 1], digit, isDay)) {
            continue;
          }

          result = replaceAt(result, targetPos, digit);

          if (isFirstDigit && !isValidPair(digit, result[targetPos + 1], isDay)) {
            result = replaceAt(result, targetPos + 1, '_');
          }

          caret = getNextPos(targetPos + 1);
        }

        return { value: result, caret };
      },
      [getEmptyMaskForPeriod, level]
    );

    const applyPeriodInput = useCallback(
      (input: HTMLInputElement, { value, caret }: { value: string; caret: number }) => {
        if (input.readOnly) {
          return;
        }

        input.value = value;
        input.setSelectionRange(caret, caret);
        setInnerMaskedValue(value);
        prevValueRef.current = value;
      },
      []
    );

    const typePeriodDigits = (input: HTMLInputElement, digits: string) =>
      applyPeriodInput(
        input,
        insertPeriodDigits(innerMaskedValue, input.selectionStart || 0, input.selectionEnd || 0, digits)
      );

    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const input = e.target as HTMLInputElement;
        const newValue = input.value;
        const prevValue = prevValueRef.current;

        if (!withPeriod) {
          setInnerMaskedValue(newValue);
          prevValueRef.current = newValue;
          return;
        }

        const suffix = newValue.substring(input.selectionEnd ?? newValue.length);
        const keptLength = prevValue.endsWith(suffix) ? suffix.length : 0;
        const prevEnd = prevValue.length - keptLength;
        const newEnd = newValue.length - keptLength;

        let changeStart = 0;
        while (changeStart < prevEnd && changeStart < newEnd && prevValue[changeStart] === newValue[changeStart]) {
          changeStart++;
        }

        const digits = newValue.substring(changeStart, newEnd).replace(/[^0-9]/g, '');
        applyPeriodInput(input, insertPeriodDigits(prevValue, changeStart, prevEnd, digits));
      },
      [applyPeriodInput, insertPeriodDigits, withPeriod]
    );

    const hasValue = withPeriod ? Boolean(valueFrom || valueTo) : Boolean(value);

    const shouldShowReset = reset && hasValue;

    return (
      <Input
        inputRef={maskRef}
        value={innerMaskedValue}
        onChange={handleChange}
        onFocus={() => {
          onInputFocus();
        }}
        onBlur={() => {
          if (isEnterPressedRef.current) {
            isEnterPressedRef.current = false;
            onInputBlur();
            return;
          }

          if (!withPeriod && !value && !imaskRef.current?.unmaskedValue) {
            setInnerMaskedValue('');
          }

          if (equalDatesValue && innerMaskedValue === equalDatesValue) {
            setInnerMaskedValue(singleDateValue);
          }

          if (!disableChangesOnBlur) {
            if (!withPeriod) {
              if (!value && !applyIfEnabled(...computeNewDate())[0]) {
                setInnerMaskedValue('');
              }
            } else {
              const periodParts = innerMaskedValue.split(' — ');

              const dateParts = periodParts.map(part => {
                if (withShift) {
                  return part.split('/')[0] || '';
                }
                return part;
              });

              const newDates = computeNewDate();

              const isInvalidInput =
                Array.isArray(newDates) &&
                ((newDates[0] === null &&
                  dateParts[0] &&
                  !isPartFullyEmpty(dateParts[0]) &&
                  !dateParts[0].includes('_')) ||
                  (newDates[1] === null &&
                    dateParts[1] &&
                    !isPartFullyEmpty(dateParts[1]) &&
                    !dateParts[1].includes('_')));

              if (isInvalidInput) {
                rollbackPeriodValue();
                if (onBlur) {
                  onBlur(valueFrom || null, valueTo || null, shiftFrom, shiftTo);
                }
                onInputBlur();
                return;
              }

              const [newFrom, newTo] = Array.isArray(newDates) ? newDates : [null, null];

              if (!newFrom && !newTo) {
                setInnerMaskedValue('');
              }
            }
          }

          if (onBlur) {
            const computedDate = computeNewDate();
            const appliedDate = applyIfEnabled(...computedDate);
            onBlur(...appliedDate);
          }
          onInputBlur();
        }}
        onPaste={(e: ClipboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          if (!withPeriod) {
            return;
          }

          e.preventDefault();
          const digits = e.clipboardData.getData('text/plain').replace(/[^0-9]/g, '');

          if (digits) {
            typePeriodDigits(e.target as HTMLInputElement, digits);
          }
        }}
        onKeyDown={(e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const input = e.target as HTMLInputElement;

          if ((e.key === 'Backspace' || e.key === 'Delete') && withPeriod) {
            const cursorStart = input.selectionStart || 0;
            const cursorEnd = input.selectionEnd || 0;

            // Полное выделение всего текста
            if (cursorStart === 0 && cursorEnd === innerMaskedValue.length) {
              e.preventDefault();
              applyPeriodInput(input, { value: getEmptyMaskForPeriod(), caret: 0 });
              return;
            }

            // Частичное выделение - заменяем выделенные цифры на подчеркивания
            if (cursorStart < cursorEnd) {
              e.preventDefault();

              if (/\d/.test(innerMaskedValue.substring(cursorStart, cursorEnd))) {
                applyPeriodInput(input, {
                  value: clearDigits(innerMaskedValue, cursorStart, cursorEnd),
                  caret: cursorStart
                });
              }
              return;
            }
          }

          // Обработка ввода цифр в режиме периода
          if (/^[0-9]$/.test(e.key) && withPeriod) {
            e.preventDefault();
            typePeriodDigits(input, e.key);
            return;
          }

          // Блокируем ввод нецифровых символов в режиме периода
          if (withPeriod && e.key.length === 1 && !/[0-9]/.test(e.key) && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            return;
          }

          if (e.key === 'Tab' && onTabKeyDown) {
            if (withPeriod) {
              // Для периода всегда разделяем по ' — '
              const periodParts = innerMaskedValue.split(' — ');

              // Извлекаем только даты (без смен) для проверки
              const dateParts = periodParts.map(part => {
                if (withShift) {
                  // Для смен формат: DD.MM.YYYY/S, берём только дату
                  return part.split('/')[0] || '';
                }
                return part;
              });

              const hasIncomplete = hasIncompleteInput(dateParts);
              const newDates = computeNewDate();

              const isInvalidInput =
                Array.isArray(newDates) &&
                ((newDates[0] === null &&
                  dateParts[0] &&
                  !isPartFullyEmpty(dateParts[0]) &&
                  !dateParts[0].includes('_')) ||
                  (newDates[1] === null &&
                    dateParts[1] &&
                    !isPartFullyEmpty(dateParts[1]) &&
                    !dateParts[1].includes('_')));

              if (hasIncomplete || isInvalidInput) {
                rollbackPeriodValue();
                return;
              }
            }
            onTabKeyDown(...applyIfEnabled(...computeNewDate()));
          }
          if (e.key === 'Enter' && onEnterKeyDown) {
            if (withPeriod) {
              const periodParts = innerMaskedValue.split(' — ');

              const dateParts = periodParts.map(part => {
                if (withShift) {
                  return part.split('/')[0] || '';
                }
                return part;
              });

              const hasIncomplete = hasIncompleteInput(dateParts);
              const newDates = computeNewDate();

              const isInvalidInput =
                Array.isArray(newDates) &&
                ((newDates[0] === null &&
                  dateParts[0] &&
                  !isPartFullyEmpty(dateParts[0]) &&
                  !dateParts[0].includes('_')) ||
                  (newDates[1] === null &&
                    dateParts[1] &&
                    !isPartFullyEmpty(dateParts[1]) &&
                    !dateParts[1].includes('_')));

              if (hasIncomplete || isInvalidInput) {
                rollbackPeriodValue();
                return;
              }
            }

            isEnterPressedRef.current = true;

            const computedDate = computeNewDate();
            const appliedDate = applyIfEnabled(...computedDate);
            if (!withPeriod && !value && !appliedDate[0]) {
              setInnerMaskedValue('');
            }
            onEnterKeyDown(...appliedDate);
          }
        }}
        className={clsx(className, styles.input)}
        disabled={disabled}
        label={locale[language].label[showTime ? 'showtime' : 'default']}
        icon={
          <div className={styles.calendar}>
            <CalendarSvgIcon
              className={clsx(props.size === sizesMappingInput.xs && styles['icon-xs'])}
              onClick={onFocus}
            />
          </div>
        }
        reset={shouldShowReset}
        onReset={onReset}
        helperText={helperText}
        color={error ? customInputColors.error : customInputColors.default}
        {...props}
      />
    );
  }
);

DatePickerInput.displayName = 'DatePickerInput';

export default DatePickerInput;
