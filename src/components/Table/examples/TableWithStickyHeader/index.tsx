import React from 'react';

import { Cell, Row, Table, Tbody, Thead, Top } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

import styles from '../Example.module.scss';

import { defaultColumns, defaultData } from '../constants';
import { getCellProps } from '../utils';

const TableWithStickyHeader = () => {
  const table = useReactTable({
    data: defaultData,
    columns: defaultColumns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <Scrollbar className={`${styles.tableContainer} ${styles.stickyTable}`}>
      <Table horizontalBorders verticalBorders>
        <Thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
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
              {row.getVisibleCells().map((cell, index) => (
                <Cell key={cell.id} align={index === 0 ? 'left' : undefined} {...getCellProps(cell)} />
              ))}
            </Row>
          ))}
        </Tbody>
      </Table>
    </Scrollbar>
  );
};

export default TableWithStickyHeader;
