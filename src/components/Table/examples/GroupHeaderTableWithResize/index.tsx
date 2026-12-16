import React, { useLayoutEffect, useRef, useState } from 'react';

import { Cell, Row, Table, Tbody, Thead, Top, Typography } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

import styles from '../Example.module.scss';
import local from './GroupHeaderTableWithResize.module.scss';

import { getCellProps } from '../utils';
import { columns, data } from './constants';

const GroupHeaderTableWithResizeExample = () => {
  const drag = useRef<{ pointerId: number; startX: number; columns: { id: string; width: number }[] } | null>(null);

  const container = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(0);

  useLayoutEffect(() => {
    const element = container.current!;
    const measure = () => setAvailableWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    enableColumnResizing: true,
    defaultColumn: {
      minSize: 30,
      maxSize: 800
    }
  });

  const leaves = table.getVisibleLeafColumns();
  const sizing = table.getState().columnSizing;
  const baseWidth = leaves.reduce((sum, column) => sum + column.columnDef.size!, 0);
  const scale = Math.max(1, availableWidth / baseWidth);
  const widths = Object.fromEntries(
    leaves.map(column => [column.id, sizing[column.id] ?? column.columnDef.size! * scale])
  );
  const totalWidth = Object.values(widths).reduce((sum, width) => sum + width, 0);
  if (totalWidth < availableWidth) {
    const filler = [...leaves].reverse().find(column => sizing[column.id] === undefined) ?? leaves[leaves.length - 1];
    widths[filler.id] += availableWidth - totalWidth;
  }

  return (
    <Scrollbar ref={container} className={styles.tableContainer} style={{ maxHeight: 500 }}>
      <Table
        verticalBorders
        horizontalBorders
        style={{ tableLayout: 'fixed', width: Math.max(availableWidth, totalWidth) }}
      >
        <colgroup>
          {leaves.map(column => (
            <col key={column.id} style={{ width: widths[column.id] }} />
          ))}
        </colgroup>
        <Thead>
          {table.getHeaderGroups().map(headerGroup => (
            <Row key={headerGroup.id}>
              {headerGroup.headers.map(header => {
                if (!header || !header.column) return null;

                const columnRelativeDepth = header.depth - header.column.depth;
                if (columnRelativeDepth > 1 && header.id === header.column.id) {
                  return null;
                }

                let rowSpan = 1;
                if (header.isPlaceholder) {
                  const leafs = header.getLeafHeaders();
                  rowSpan = leafs[leafs.length - 1].depth - header.depth;
                }

                const metaRowSpan = header.column.columnDef.meta?.rowSpan;
                if (metaRowSpan) {
                  rowSpan = metaRowSpan;
                }

                const title = flexRender(header.column.columnDef.header, header.getContext());
                const grouped = header.colSpan > 1;
                const leafColumns = header.column.getLeafColumns();
                const resize = (widths: { id: string; width: number }[], delta: number) => {
                  const total = widths.reduce((sum, column) => sum + column.width, 0);
                  table.setColumnSizing(previous => {
                    const next = { ...previous };
                    for (const column of widths) {
                      next[column.id] = Math.max(30, Math.min(800, column.width + (delta * column.width) / total));
                    }
                    return next;
                  });
                };
                const startWidths = () => leafColumns.map(column => ({ id: column.id, width: widths[column.id] }));
                return (
                  <Top
                    key={header.id}
                    colSpan={header.colSpan}
                    rowSpan={rowSpan}
                    scope={grouped ? 'colgroup' : 'col'}
                    title={grouped ? undefined : title}
                    right={header.column.columnDef.meta?.isNumeric && header.column.id !== 'id'}
                  >
                    {grouped && (
                      <Typography variant="Body2-Medium" color="var(--steel-70)">
                        {title}
                      </Typography>
                    )}
                    <div
                      role="separator"
                      aria-label={`Ширина: ${header.column.columnDef.header}`}
                      aria-orientation="vertical"
                      aria-valuenow={Math.round(leafColumns.reduce((sum, column) => sum + widths[column.id], 0))}
                      aria-valuemin={30 * leafColumns.length}
                      aria-valuemax={800 * leafColumns.length}
                      tabIndex={0}
                      className={local.grip}
                      onPointerDown={event => {
                        if (!event.isPrimary || event.button !== 0) return;
                        event.preventDefault();
                        event.currentTarget.setPointerCapture(event.pointerId);
                        drag.current = { pointerId: event.pointerId, startX: event.clientX, columns: startWidths() };
                      }}
                      onPointerMove={event => {
                        const active = drag.current;
                        if (
                          active?.pointerId === event.pointerId &&
                          event.currentTarget.hasPointerCapture(event.pointerId)
                        ) {
                          resize(active.columns, event.clientX - active.startX);
                        }
                      }}
                      onPointerUp={event => {
                        if (drag.current?.pointerId === event.pointerId) drag.current = null;
                      }}
                      onLostPointerCapture={() => {
                        drag.current = null;
                      }}
                      onPointerCancel={() => {
                        drag.current = null;
                      }}
                      onDoubleClick={() => leafColumns.forEach(column => column.resetSize())}
                      onKeyDown={event => {
                        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                        event.preventDefault();
                        resize(startWidths(), event.key === 'ArrowRight' ? 16 : -16);
                      }}
                    />
                  </Top>
                );
              })}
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

export default GroupHeaderTableWithResizeExample;
