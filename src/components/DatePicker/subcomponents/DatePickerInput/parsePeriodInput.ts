import { dateFormatByLevel, LEVEL_MAPPING_ENUM, quarterMonthKeys } from '@components/DatePicker/helpers';
import { TLevel } from '@components/DatePicker/types';
import { isValid, parse } from 'date-fns';

export type DateInputResult = [Date | null, Date | null | undefined, number | undefined, number | undefined];

export function parsePeriodInput(
  text: string,
  level: TLevel,
  withShift?: boolean,
  valueFrom?: Date,
  valueTo?: Date
): DateInputResult {
  const [startPart = '', endPart = ''] = text.split(' — ');
  const parseEndpoint = (part: string) => {
    const [text, shift] = withShift ? part.split('/') : [part];
    const shiftValue = shift && /^\d+$/.test(shift) ? Number(shift) : undefined;
    let date: Date | null = null;
    if (text && !text.includes('_')) {
      if (level === LEVEL_MAPPING_ENUM.quarter) {
        const [quarter, , year] = text.split(' ');
        const month = quarterMonthKeys[Number(quarter) as keyof typeof quarterMonthKeys];
        date = new Date(Number(year), month);
      } else {
        date = parse(text, dateFormatByLevel[level], new Date());
      }
    }
    return { date, shift: shiftValue };
  };
  const start = parseEndpoint(startPart);
  const end = parseEndpoint(endPart);
  if ((start.date && !isValid(start.date)) || (end.date && !isValid(end.date))) {
    return [valueFrom ?? null, valueTo ?? null, start.shift, end.shift];
  }
  if (start.date && end.date && start.date > end.date) {
    return [end.date, start.date, end.shift, start.shift];
  }
  return [start.date, end.date, start.shift, end.shift];
}
