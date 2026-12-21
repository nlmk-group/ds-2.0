import React, { FC, KeyboardEvent, useCallback, useEffect, useId, useMemo, useState } from 'react';

import { hours, minutes, seconds } from '@components/DatePicker/helpers';
import { Day, InfiniteContainer } from '@components/DatePicker/subcomponents';
import { useLocale } from '@components/DatePicker/utils';
import Typography from '@components/Typography';
import { set } from 'date-fns';

import { ITimeSelectorProps } from './types';

import styles from './TimeSelector.module.scss';

export const TimeSelector: FC<ITimeSelectorProps> = ({
  withSeconds,
  enabledHourFrom,
  enabledHourTo,
  enabledMinuteFrom,
  enabledMinuteTo,
  disabled,
  selectedTime,
  value,
  onChange,
  innerValue,
  infiniteTimeScroll
}) => {
  const language = useLocale();
  const id = useId();
  const referenceDate = innerValue || value || new Date();
  const hoursFrom: number = enabledHourFrom ? enabledHourFrom(referenceDate) : 0;
  const hoursTo: number = enabledHourTo ? enabledHourTo(referenceDate) : 23;
  const minutesFrom: number = enabledMinuteFrom ? enabledMinuteFrom(referenceDate) : 0;
  const minutesTo: number = enabledMinuteTo ? enabledMinuteTo(referenceDate) : 59;

  const enabledHours = useMemo(() => {
    return hoursFrom <= hoursTo
      ? hours.slice(hoursFrom, hoursTo + 1)
      : hours.filter(hour => hour.value >= hoursFrom || hour.value <= hoursTo);
  }, [hoursFrom, hoursTo]);

  const enabledMinutes = useMemo(() => {
    return minutesFrom <= minutesTo
      ? minutes.slice(minutesFrom, minutesTo + 1)
      : minutes.filter(minute => minute.value >= minutesFrom || minute.value <= minutesTo);
  }, [minutesFrom, minutesTo]);

  const handleTimeChange = useCallback(
    (unit: 'hours' | 'minutes' | 'seconds') => (value: number) => {
      if (selectedTime && onChange) {
        onChange(set(selectedTime, { [unit]: value }));
      }
    },
    [onChange, selectedTime]
  );

  const useContainerRef = () => {
    const [ref, setRef] = useState<HTMLDivElement | null>(null);
    return [ref, setRef] as const;
  };

  const [hoursContainerRef, setHoursContainerRef] = useContainerRef();
  const [minutesContainerRef, setMinutesContainerRef] = useContainerRef();
  const [secondsContainerRef, setSecondsContainerRef] = useContainerRef();

  useEffect(() => {
    const containers = [hoursContainerRef, minutesContainerRef, secondsContainerRef].filter(
      (element): element is HTMLDivElement => Boolean(element)
    );
    const revealSelection = () => {
      containers.forEach(container => {
        if (!container.clientHeight) return;
        const matches = container.querySelectorAll<HTMLElement>('[aria-selected="true"]');
        const selected = matches[Math.floor(matches.length / 2)];
        if (!selected) return;
        container.setAttribute('aria-activedescendant', selected.id);
        const top = selected.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
        const targetTop = Math.max(0, top - (container.clientHeight - selected.offsetHeight) / 2);
        if (typeof container.scrollTo === 'function') {
          container.scrollTo({ top: targetTop, behavior: 'instant' as ScrollBehavior });
        } else {
          container.scrollTop = targetTop;
        }
      });
    };

    revealSelection();
    // В шторке панель времени изначально скрыта под вкладкой — пересчитываем прокрутку при появлении.
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(revealSelection) : undefined;
    const mutation = typeof MutationObserver === 'function' ? new MutationObserver(revealSelection) : undefined;
    containers.forEach(container => {
      resize?.observe(container);
      mutation?.observe(container, { childList: true, subtree: true });
    });

    return () => {
      resize?.disconnect();
      mutation?.disconnect();
    };
  }, [selectedTime, value, hoursContainerRef, minutesContainerRef, secondsContainerRef]);

  const handleColumnKeyDown =
    (unit: 'hours' | 'minutes' | 'seconds', values: typeof hours) => (event: KeyboardEvent<HTMLDivElement>) => {
      if (disabled || !values.length) return;
      const current = {
        hours: selectedTime?.getHours(),
        minutes: selectedTime?.getMinutes(),
        seconds: selectedTime?.getSeconds()
      }[unit];
      const index = values.findIndex(item => item.value === current);
      let next: number;
      switch (event.key) {
        case 'ArrowDown':
          next = (index + 1) % values.length;
          break;
        case 'ArrowUp':
          next = (Math.max(index, 0) - 1 + values.length) % values.length;
          break;
        case 'Home':
          next = 0;
          break;
        case 'End':
          next = values.length - 1;
          break;
        default:
          return;
      }
      event.preventDefault();
      handleTimeChange(unit)(values[next].value);
    };

  const checkSelectedTime = useCallback(
    (unit: 'Hours' | 'Minutes' | 'Seconds') => (value: number, selectedTime?: Date) =>
      selectedTime?.[`get${unit}`]() === value,
    []
  );

  const getSelectedHour = useMemo(() => checkSelectedTime('Hours'), [checkSelectedTime]);
  const getSelectedMinutes = useMemo(() => checkSelectedTime('Minutes'), [checkSelectedTime]);
  const getSelectedSeconds = useMemo(() => checkSelectedTime('Seconds'), [checkSelectedTime]);

  return (
    <div className={styles.root} data-with-seconds={withSeconds || undefined}>
      <div
        className={styles.column}
        ref={setHoursContainerRef}
        role="listbox"
        aria-label={language === 'ru' ? 'Часы' : 'Hours'}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={handleColumnKeyDown('hours', enabledHours)}
      >
        <div className={styles.columnTitle}>
          <Typography variant="Body1-Medium">чч</Typography>
        </div>
        {!infiniteTimeScroll &&
          enabledHours.map(hour => (
            <Day
              key={hour.value}
              id={`${id}-hours-${hour.value}`}
              role="option"
              aria-selected={getSelectedHour(hour.value, selectedTime)}
              aria-disabled={disabled || undefined}
              disabled={disabled}
              selected={getSelectedHour(hour.value, selectedTime)}
              onClick={() => handleTimeChange('hours')(hour.value)}
            >
              {hour.label}
            </Day>
          ))}
        {infiniteTimeScroll && (
          <InfiniteContainer
            values={enabledHours}
            disabled={disabled}
            selectedTime={selectedTime}
            handleTimeClick={handleTimeChange('hours')}
            container={hoursContainerRef}
            getSelected={getSelectedHour}
          />
        )}
      </div>
      <div
        className={styles.column}
        ref={setMinutesContainerRef}
        role="listbox"
        aria-label={language === 'ru' ? 'Минуты' : 'Minutes'}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={handleColumnKeyDown('minutes', enabledMinutes)}
      >
        <div className={styles.columnTitle}>
          <Typography variant="Body1-Medium">мм</Typography>
        </div>
        {infiniteTimeScroll && (
          <InfiniteContainer
            values={enabledMinutes}
            disabled={disabled}
            selectedTime={selectedTime}
            handleTimeClick={handleTimeChange('minutes')}
            container={minutesContainerRef}
            getSelected={getSelectedMinutes}
          />
        )}
        {!infiniteTimeScroll &&
          enabledMinutes.map(minute => (
            <Day
              key={minute.value}
              id={`${id}-minutes-${minute.value}`}
              role="option"
              aria-selected={getSelectedMinutes(minute.value, selectedTime)}
              aria-disabled={disabled || undefined}
              disabled={disabled}
              selected={getSelectedMinutes(minute.value, selectedTime)}
              onClick={() => handleTimeChange('minutes')(minute.value)}
            >
              {minute.label}
            </Day>
          ))}
      </div>
      {withSeconds && (
        <div
          className={styles.column}
          ref={setSecondsContainerRef}
          role="listbox"
          aria-label={language === 'ru' ? 'Секунды' : 'Seconds'}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={handleColumnKeyDown('seconds', seconds)}
        >
          <div className={styles.columnTitle}>
            <Typography variant="Body1-Medium">сс</Typography>
          </div>
          {!infiniteTimeScroll &&
            seconds.map(second => (
              <Day
                key={second.value}
                id={`${id}-seconds-${second.value}`}
                role="option"
                aria-selected={getSelectedSeconds(second.value, selectedTime)}
                aria-disabled={disabled || undefined}
                disabled={disabled}
                selected={getSelectedSeconds(second.value, selectedTime)}
                onClick={() => handleTimeChange('seconds')(second.value)}
              >
                {second.label}
              </Day>
            ))}
          {infiniteTimeScroll && (
            <InfiniteContainer
              values={seconds}
              disabled={disabled}
              selectedTime={selectedTime}
              handleTimeClick={handleTimeChange('seconds')}
              container={secondsContainerRef}
              getSelected={getSelectedSeconds}
            />
          )}
        </div>
      )}
    </div>
  );
};

TimeSelector.displayName = 'TimeSelector';

export default TimeSelector;
