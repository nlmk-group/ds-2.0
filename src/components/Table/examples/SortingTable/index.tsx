import React, { useState } from 'react';

import { Cell, Row, Table, Tbody, Thead, Top } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import {
  ColumnResizeMode,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from '@tanstack/react-table';

import styles from '../Example.module.scss';

import { getCellProps } from '../utils';
import { columns, data } from './constants';

const SortableTableExample = () => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnResizeMode] = useState<ColumnResizeMode>('onChange');

  const table = useReactTable({
    data: data,
    columns: columns,
    state: {
      sorting
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    columnResizeMode,
    enableColumnResizing: true,
    defaultColumn: {
      minSize: 100,
      maxSize: 800,
      size: 150
    }
  });

  const totalWidth = table.getCenterTotalSize();

  return (
    <Scrollbar className={styles.tableContainer}>
      <Table
        horizontalBorders
        verticalBorders
        style={{
          tableLayout: 'fixed',
          width: totalWidth
        }}
      >
        <Thead>
          {table.getHeaderGroups().map(headerGroup => (
            <Row key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => {
                const canSort = header.column.getCanSort();
                const isSorted = header.column.getIsSorted();

                return (
                  <Top
                    key={header.id}
                    disable={!canSort}
                    data-ui-table-static-heading={!canSort || undefined}
                    sort={canSort}
                    sortDirection={isSorted}
                    style={{
                      width: header.getSize()
                    }}
                    drag={true}
                    onMouseDown={header.getResizeHandler()}
                    onTouchStart={header.getResizeHandler()}
                    onClick={() => {
                      if (canSort) {
                        header.column.toggleSorting();
                      }
                    }}
                    title={flexRender(header.column.columnDef.header, header.getContext())}
                    right={header.column.columnDef.meta?.isNumeric && index !== 0}
                  />
                );
              })}
            </Row>
          ))}
        </Thead>

        <Tbody>
          {table.getRowModel().rows.map(row => (
            <Row key={row.id}>
              {row.getVisibleCells().map((cell, index) => {
                const rowStatus = row.original.status;

                return (
                  <Cell
                    key={cell.id}
                    color={rowStatus}
                    align={index === 0 ? 'left' : undefined}
                    {...getCellProps(cell)}
                    style={{
                      width: cell.column.getSize()
                    }}
                  />
                );
              })}
            </Row>
          ))}
        </Tbody>
      </Table>
    </Scrollbar>
  );
};

export default SortableTableExample;
