import React, { forwardRef, useId, useState } from 'react';

import { locale } from '@components/DatePicker/helpers';
import { Footer, PeriodPicker, ShiftSelector } from '@components/DatePicker/subcomponents';
import { useLocale } from '@components/DatePicker/utils';
import IconCalendarOutlined24 from '@components/Icon/IconsDirectory/System/CalendarOutlined/24';
import IconScheduleTimeWatchOutlined24 from '@components/Icon/IconsDirectory/System/ScheduleTimeWatchOutlined/24';
import { Divider, Typography } from '@components/index';
import { useSelectViewport } from '@components/SelectAdaptive/useSelectViewport';
import Tabs from '@components/Tabs';
import clsx from 'clsx';

import { ICommonCalendarProps } from './types';

import styles from './CommonCalendar.module.scss';

export const CommonCalendar = forwardRef<HTMLDivElement, ICommonCalendarProps>(
  (
    {
      disableContentOfPeriodPicker,
      showFooter,
      onDecline,
      onAccept,
      onRightClick,
      onLeftClick,
      onContentClick,
      children,
      period,
      timeSlot,
      shiftTo,
      shiftFrom,
      shiftLength,
      onChangeShiftFrom,
      onChangeShiftTo,
      withSeconds,
      disableChange,
      showShiftsSelector,
      isHideYear,
      selectedPanel,
      ...props
    },
    ref
  ) => {
    const language = useLocale();
    const { mobile } = useSelectViewport();
    const [mobileView, setMobileView] = useState<'date' | 'time'>('date');
    const viewId = useId();
    const isNextStep = mobile && Boolean(timeSlot) && mobileView === 'date';
    const nextLabel = language === 'ru' ? 'Далее' : 'Next';

    return (
      <div
        ref={ref}
        data-ui-datepicker-mode={selectedPanel}
        className={clsx(styles.root, Boolean(timeSlot) && styles.withTime, Boolean(withSeconds) && styles.withSeconds)}
        {...props}
      >
        {mobile && timeSlot && (
          <div className={styles.viewSwitcher}>
            <Tabs>
              <Tabs.Tab
                id={`${viewId}-date`}
                label={<IconCalendarOutlined24 aria-hidden="true" />}
                aria-label={language === 'ru' ? 'Календарь' : 'Date'}
                title={language === 'ru' ? 'Календарь' : 'Date'}
                active={mobileView === 'date'}
                aria-controls={`${viewId}-panel`}
                onClick={() => setMobileView('date')}
              />
              <Tabs.Tab
                id={`${viewId}-time`}
                label={<IconScheduleTimeWatchOutlined24 aria-hidden="true" />}
                aria-label={language === 'ru' ? 'Время' : 'Time'}
                title={language === 'ru' ? 'Время' : 'Time'}
                active={mobileView === 'time'}
                aria-controls={`${viewId}-panel`}
                onClick={() => setMobileView('time')}
              />
            </Tabs>
          </div>
        )}
        <div
          id={`${viewId}-panel`}
          role={mobile && timeSlot ? 'tabpanel' : undefined}
          aria-labelledby={mobile && timeSlot ? `${viewId}-${mobileView}` : undefined}
          data-mobile-view={mobile && timeSlot ? mobileView : undefined}
          className={clsx(
            styles.calendarContent,
            timeSlot && styles.withTimeSlot,
            withSeconds && styles.withSecondsSlot
          )}
        >
          <PeriodPicker
            disableContent={disableChange || disableContentOfPeriodPicker}
            onLeftClick={onLeftClick}
            onRightClick={onRightClick}
            onContentClick={onContentClick}
            isHideYear={isHideYear}
            selectedPanel={selectedPanel}
          >
            {period}
          </PeriodPicker>
          <div className={styles.calendarPanel}>{children}</div>
          {timeSlot && <div className={styles.timePanel}>{timeSlot}</div>}
        </div>
        {showShiftsSelector && (
          <div className={styles['period-wrapper']}>
            <Divider />
            <div className={styles.period}>
              <div className={styles.periodTitle}>
                <Typography variant="Caption">{locale[language].shiftDescription}</Typography>
              </div>
              <div className={styles.periodSelectors}>
                <ShiftSelector
                  disabled={disableChange}
                  value={shiftFrom}
                  shiftLength={shiftLength}
                  onChange={onChangeShiftFrom}
                />{' '}
                —{' '}
                <ShiftSelector
                  disabled={disableChange}
                  value={shiftTo}
                  shiftLength={shiftLength}
                  onChange={onChangeShiftTo}
                />
              </div>
            </div>
          </div>
        )}
        {showFooter && (
          <Footer
            onDecline={onDecline}
            onAccept={
              isNextStep
                ? () => {
                    setMobileView('time');
                    document.getElementById(`${viewId}-time`)?.focus();
                  }
                : onAccept
            }
            acceptLabel={isNextStep ? nextLabel : undefined}
            className={styles.footer}
            disable={disableChange}
          />
        )}
      </div>
    );
  }
);

CommonCalendar.displayName = 'CommonCalendar';

export default CommonCalendar;
