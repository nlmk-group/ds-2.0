import React from 'react';

import { Cell, Row, Table, Tbody, Thead, Top } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import { CellContext, ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

import styles from '../Example.module.scss';

import { defaultColumns, defaultData } from '../constants';
import { IData } from '../types';
import { getCellProps } from '../utils';

const CustomCell = ({ row }: CellContext<IData, unknown>) => (
  <div style={{ width: '100%', height: '100%', background: 'var(--spectrum-green-20)' }}>{row.original.name}</div>
);

const columns: ColumnDef<IData>[] = [
  ...defaultColumns,
  {
    header: 'Custom Name',
    id: 'custom',
    cell: CustomCell,
    meta: {
      getCellClassName: () => styles.fullWidthCell
    }
  }
];

export const TableWithCustomCellExample = () => {
  const table = useReactTable({
    data: defaultData,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <Scrollbar className={styles.tableContainer}>
      <Table horizontalBorders verticalBorders>
        <Thead>
          {table.getHeaderGroups().map(headerGroup => (
            <Row key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => (
                <Top
                  key={header.id}
                  className={styles.notSortable}
                  title={flexRender(header.column.columnDef.header, header.getContext())}
                  right={header.column.columnDef.meta?.isNumeric && index !== 0}
                />
              ))}
            </Row>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map(row => (
            <Row key={row.id}>
              {row.getVisibleCells().map((cell, index) => {
                const isCustomCell = cell.column.id === 'custom';
                return (
                  <Cell
                    key={cell.id}
                    align={index === 0 ? 'left' : undefined}
                    size="xs"
                    title={cell.renderValue<string>()}
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      width: cell.column.getSize()
                    }}
                    className={cell.column.columnDef.meta?.getCellClassName?.(row)}
                    {...(isCustomCell
                      ? { children: flexRender(cell.column.columnDef.cell, cell.getContext()) }
                      : getCellProps(cell))}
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
