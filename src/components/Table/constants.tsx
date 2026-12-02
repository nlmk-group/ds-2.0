import React from 'react';

import IconEqualsSign24 from '@components/Icon/IconsDirectory/Filters/EqualsSign/24';
import IconExceptionContains24 from '@components/Icon/IconsDirectory/Filters/ExceptionContains/24';
import IconFinishingContains24 from '@components/Icon/IconsDirectory/Filters/FinishingContains/24';
import IconGreater24 from '@components/Icon/IconsDirectory/Filters/Greater/24';
import IconGreaterOrEqual24 from '@components/Icon/IconsDirectory/Filters/GreaterOrEqual/24';
import IconLess24 from '@components/Icon/IconsDirectory/Filters/Less/24';
import IconLessOrEqual24 from '@components/Icon/IconsDirectory/Filters/LessOrEqual/24';
import IconNotEqualSign24 from '@components/Icon/IconsDirectory/Filters/NotEqualSign/24';
import IconSelectionContains24 from '@components/Icon/IconsDirectory/Filters/SelectionContains/24';
import IconStartingContains24 from '@components/Icon/IconsDirectory/Filters/StartingContains/24';
import { FilterFn, Row } from '@tanstack/react-table';

import { IFilterValue, TData } from './examples/FilteringTable/types';

export const tableFilterOperations = [
  {
    value: 'contains',
    label: 'Содержит',
    icon: <IconSelectionContains24 />
  },
  {
    value: 'not_contains',
    label: 'Не содержит',
    icon: <IconExceptionContains24 />
  },
  {
    value: 'starts_with',
    label: 'Начинается с...',
    icon: <IconStartingContains24 />
  },
  {
    value: 'ends_with',
    label: 'Заканчивается на...',
    icon: <IconFinishingContains24 />
  },
  {
    value: 'equals',
    label: 'Равно',
    icon: <IconEqualsSign24 />,
    disabled: true
  },
  {
    value: 'not_equals',
    label: 'Не равно',
    icon: <IconNotEqualSign24 />
  },
  {
    value: 'greater',
    label: 'Больше',
    icon: <IconGreater24 />,
    disabled: true
  },
  {
    value: 'greater_or_equal',
    label: 'Больше или равно',
    icon: <IconGreaterOrEqual24 />
  },
  {
    value: 'less',
    label: 'Меньше',
    icon: <IconLess24 />
  },
  {
    value: 'less_or_equal',
    label: 'Меньше или равно',
    icon: <IconLessOrEqual24 />
  }
];
export const basicFilterFunctions: Record<string, FilterFn<TData>> = {
  contains: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    const cellValue = String(row.getValue(columnId)).toLowerCase();
    return cellValue.includes(String(value.value).toLowerCase());
  },
  not_contains: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    const cellValue = String(row.getValue(columnId)).toLowerCase();
    return !cellValue.includes(String(value.value).toLowerCase());
  },
  starts_with: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    const cellValue = String(row.getValue(columnId)).toLowerCase();
    return cellValue.startsWith(String(value.value).toLowerCase());
  },
  ends_with: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    const cellValue = String(row.getValue(columnId)).toLowerCase();
    return cellValue.endsWith(String(value.value).toLowerCase());
  },
  equals: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    if (columnId === 'lastUpdate') {
      const rowDate = new Date(row.getValue(columnId));
      const filterDate = new Date(value.value);
      return rowDate.toDateString() === filterDate.toDateString();
    }
    return row.getValue(columnId) === value.value;
  },
  not_equals: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    if (columnId === 'lastUpdate') {
      const rowDate = new Date(row.getValue(columnId));
      const filterDate = new Date(value.value);
      return rowDate.toDateString() !== filterDate.toDateString();
    }

    const cellValue = String(row.getValue(columnId)).toLowerCase();
    const filterValue = String(value.value).toLowerCase();
    return cellValue !== filterValue;
  },
  greater: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    if (columnId === 'lastUpdate') {
      const rowDate = new Date(row.getValue(columnId));
      const filterDate = new Date(value.value);
      return rowDate > filterDate;
    }
    const cellValue = Number(row.getValue(columnId));
    return cellValue > Number(value.value);
  },
  greater_or_equal: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    if (columnId === 'lastUpdate') {
      const rowDate = new Date(row.getValue(columnId));
      const filterDate = new Date(value.value);
      return rowDate >= filterDate;
    }
    const cellValue = Number(row.getValue(columnId));
    return cellValue >= Number(value.value);
  },
  less: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    if (columnId === 'lastUpdate') {
      const rowDate = new Date(row.getValue(columnId));
      const filterDate = new Date(value.value);
      return rowDate < filterDate;
    }
    const cellValue = Number(row.getValue(columnId));
    return cellValue < Number(value.value);
  },
  less_or_equal: (row: Row<TData>, columnId: string, value: IFilterValue) => {
    if (columnId === 'lastUpdate') {
      const rowDate = new Date(row.getValue(columnId));
      const filterDate = new Date(value.value);
      return rowDate <= filterDate;
    }
    const cellValue = Number(row.getValue(columnId));
    return cellValue <= Number(value.value);
  }
};

export const tableCustomFilterFn: FilterFn<TData> = (row, columnId, filterValue, addMeta) => {
  if (!filterValue) return true;
  const { type, value } = filterValue as IFilterValue;
  if (!value) return true;
  return basicFilterFunctions[type](row, columnId, { type, value }, addMeta);
};
