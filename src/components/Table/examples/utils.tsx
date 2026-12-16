import React from 'react';

import IconBlockCloseOutlined16 from '@components/Icon/IconsDirectory/System/BlockCloseOutlined/16';
import IconDoneCheckOutlined16 from '@components/Icon/IconsDirectory/System/DoneCheckOutlined/16';
import IconScheduleTimeWatchOutlined16 from '@components/Icon/IconsDirectory/System/ScheduleTimeWatchOutlined/16';
import StaticIcon from '@components/Icon/StaticIcon';
import Status from '@components/Status';
import { solidIconColors } from '@components/Status/iconColors';
import ProcessStatusIcon from '@components/Status/ProcessStatusIcon';
import type { IStatusProps } from '@components/Status/types';
import Typography from '@components/Typography';
import { flexRender } from '@tanstack/react-table';

import { ECellStatus } from '../Cell/types';
import { statusLabels } from './constants';

type TableStatusColor = Extract<IStatusProps['color'], 'success' | 'warning' | 'error' | 'default'>;

const statusColors: Partial<Record<string, TableStatusColor>> = {
  'Принято': 'success',
  'Подтверждён': 'success',
  'В наличии': 'success',
  'Активен': 'success',
  'На проверке': 'warning',
  'Ограничено': 'warning',
  'Заканчивается': 'warning',
  'Больничный': 'warning',
  'Отклонено': 'error',
  'Нет в наличии': 'error'
};

const statusIcons = {
  success: IconDoneCheckOutlined16,
  warning: IconScheduleTimeWatchOutlined16,
  error: IconBlockCloseOutlined16
} as const;

export const getCellProps = (cell: any) => {
  const value = cell.getValue();

  if (value instanceof Date) {
    const date = new Date(value);
    if (!isNaN(date.getTime())) {
      return { text: date.toLocaleDateString('ru-RU') };
    }
  }

  if (typeof value === 'number') {
    return { number: value };
  }

  if (typeof value === 'string') {
    if (cell.column.id === 'status') {
      const label = Object.prototype.hasOwnProperty.call(statusLabels, value)
        ? statusLabels[value as ECellStatus]
        : value;
      const color = statusColors[label] ?? 'default';
      return {
        children: (
          <Status
            size="s"
            fill="solid"
            color={color}
            icon={
              color === 'default' ? (
                <ProcessStatusIcon />
              ) : (
                <StaticIcon glyph={statusIcons[color]} containerSize={16} htmlColor={solidIconColors[color]} />
              )
            }
          >
            {label}
          </Status>
        )
      };
    }
    return { text: value };
  }

  return {
    children: (
      <Typography variant="Body1-Medium" color="var(--steel-90)">
        {flexRender(cell.column.columnDef.cell, cell.getContext())}
      </Typography>
    )
  };
};
