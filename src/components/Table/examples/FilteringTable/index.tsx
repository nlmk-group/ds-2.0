import React, { useState } from 'react';

import IconArrowDownOutlined16 from '@components/Icon/IconsDirectory/System/ArrowDownOutlined/16';
import IconArrowUpOutlined16 from '@components/Icon/IconsDirectory/System/ArrowUpOutlined/16';
import IconUnfoldMore16 from '@components/Icon/IconsDirectory/System/UnfoldMore/16';
import { Button, Cell, Filter, Row, Table, Tbody, Thead, Top, Typography } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import { getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';

import { IFilterValue } from './types';

import styles from '../Example.module.scss';
import local from './FilteringTable.module.scss';

import { getCellProps } from '../utils';
import { amountOperations, columns, stock, textOperations } from './constants';

const minWidth = 150;
const maxWidth = 600;
const arrows = { asc: IconArrowUpOutlined16, desc: IconArrowDownOutlined16 };
const directions = { asc: 'ascending', desc: 'descending' } as const;
const placeholders: Record<string, string> = { name: 'Например, лист', amount: 'Количество', status: 'Все статусы' };

const FilterableTableExample = () => {
  const [filterVersion, setFilterVersion] = useState(0);
  const table = useReactTable({
    data: stock,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    enableMultiSort: false,
    enableSortingRemoval: false,
    columnResizeMode: 'onChange',
    defaultColumn: {
      minSize: minWidth,
      maxSize: maxWidth,
      sortDescFirst: false,
      filterFn: (row, id, filter: IFilterValue) => {
        const includes = row.getValue<string>(id).toLowerCase().includes(String(filter.value).toLowerCase());
        return filter.type === 'contains' ? includes : !includes;
      }
    }
  });
  const rows = table.getRowModel().rows;
  const reset = () => {
    table.resetColumnFilters();
    table.resetSorting();
    table.resetColumnSizing();
    setFilterVersion(version => version + 1);
  };

  return (
    <section className={styles.compactExample} style={{ width: table.getTotalSize() + 2, maxWidth: '100%' }}>
      <header className={local.header}>
        <Typography variant="Subheading3-Medium">Остатки на складе</Typography>
        <Button type="button" size="s" variant="secondary" onClick={reset}>
          Сбросить настройки
        </Button>
      </header>
      <Typography variant="Body2-Medium" color="var(--steel-70)">
        Введите «лист» в фильтр материала и нажмите Enter. Для сортировки нажмите название столбца. Чтобы изменить
        ширину, потяните правую границу заголовка.
      </Typography>
      <Scrollbar className={styles.tableContainer}>
        <Table
          verticalBorders
          aria-label="Остатки на складе"
          style={{ tableLayout: 'fixed', width: table.getTotalSize(), minWidth: 0 }}
        >
          <Thead>
            <Row>
              {table.getLeafHeaders().map(header => {
                const { column, id } = header;
                const title = String(column.columnDef.header);
                const sorted = column.getIsSorted();
                const SortIcon = sorted ? arrows[sorted] : IconUnfoldMore16;
                const numeric = id === 'amount';
                const operations = numeric ? amountOperations : textOperations;
                const width = column.getSize();
                const options = Array.from(
                  new Set(stock.map(item => String(item[id as keyof (typeof stock)[number]])))
                );
                return (
                  <Top
                    key={id}
                    scope="col"
                    right={numeric}
                    data-numeric={numeric || undefined}
                    style={{ width }}
                    filtered={column.getIsFiltered()}
                    aria-sort={sorted ? directions[sorted] : undefined}
                    title={
                      <button
                        type="button"
                        className={local.sort}
                        aria-label={`Сортировать по столбцу «${title}»`}
                        onClick={column.getToggleSortingHandler()}
                      >
                        {title}
                        <SortIcon htmlColor="currentColor" aria-hidden="true" />
                      </button>
                    }
                  >
                    <Filter
                      key={filterVersion}
                      withPortal
                      align={numeric ? 'right' : 'left'}
                      aria-label={`Фильтр по столбцу «${title}»`}
                      placeholder={placeholders[id]}
                      filterTypeOptions={operations}
                      defaultFilterType={operations[0].value}
                      filterValueOptions={options.map(value => ({ value, label: value }))}
                      onFilterChange={(value, type) => column.setFilterValue(value ? { value, type } : undefined)}
                    />
                    <div
                      role="separator"
                      tabIndex={0}
                      aria-orientation="vertical"
                      aria-label={`Ширина столбца «${title}»`}
                      aria-valuenow={width}
                      aria-valuemin={minWidth}
                      aria-valuemax={maxWidth}
                      aria-valuetext={`${width} пикселей`}
                      className={local.grip}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      onKeyDown={event => {
                        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                        event.preventDefault();
                        const next = Math.max(
                          minWidth,
                          Math.min(maxWidth, width + (event.key === 'ArrowRight' ? 16 : -16))
                        );
                        table.setColumnSizing(previous => ({ ...previous, [id]: next }));
                      }}
                    />
                  </Top>
                );
              })}
            </Row>
          </Thead>
          <Tbody>
            {rows.map(row => (
              <Row key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <Cell key={cell.id} {...getCellProps(cell)} />
                ))}
              </Row>
            ))}
            {!rows.length && (
              <Row>
                <Cell colSpan={columns.length} text="По этим фильтрам ничего не найдено" />
              </Row>
            )}
          </Tbody>
        </Table>
      </Scrollbar>
      <Typography variant="Caption-Medium" color="var(--steel-70)" role="status">
        Показано строк: {rows.length} из {stock.length}
      </Typography>
    </section>
  );
};

export default FilterableTableExample;
