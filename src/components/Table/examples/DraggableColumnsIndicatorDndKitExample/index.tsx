import React, { FC, MouseEvent, TouchEvent, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { Cell, Row, Table, Tbody, Thead, Top } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import {
  DndContext,
  DragEndEvent,
  DragMoveEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  pointerWithin,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  ColumnOrderState,
  ColumnResizeMode,
  flexRender,
  getCoreRowModel,
  Header,
  useReactTable
} from '@tanstack/react-table';
import clsx from 'clsx';

import styles from './DraggableColumnsIndicator.module.scss';

import { getCellProps } from '../utils';
import { initialColumns, initialData, IShiftRow } from './constants';

interface IIndicator {
  overColumnId: string;
  position: 'before' | 'after';
  lineX: number;
}

interface IDraggableHeaderProps {
  header: Header<IShiftRow, unknown>;
  isActive: boolean;
  index: number;
  headerRefs: React.MutableRefObject<Map<string, HTMLTableCellElement>>;
}

const DraggableHeader: FC<IDraggableHeaderProps> = ({ header, isActive, index, headerRefs }) => {
  const resizingRef = useRef(false);
  const { column } = header;
  const columnId = column.id;

  const {
    setNodeRef: setDragRef,
    attributes,
    listeners
  } = useDraggable({
    id: columnId,
    disabled: resizingRef.current
  });
  const { setNodeRef: setDropRef } = useDroppable({ id: columnId });

  const composedRef = (node: HTMLTableCellElement | null) => {
    setDragRef(node);
    setDropRef(node);
    if (!node) {
      headerRefs.current.delete(columnId);
      return;
    }
    headerRefs.current.set(columnId, node);
  };

  const resizeMouseDown = (e: MouseEvent) => {
    resizingRef.current = true;
    header.getResizeHandler()(e);
    const onUp = () => {
      resizingRef.current = false;
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mouseup', onUp);
  };

  const resizeTouchStart = (e: TouchEvent) => {
    resizingRef.current = true;
    header.getResizeHandler()(e);
    const onEnd = () => {
      resizingRef.current = false;
      document.removeEventListener('touchend', onEnd);
    };
    document.addEventListener('touchend', onEnd);
  };

  return (
    <Top
      ref={composedRef}
      title={flexRender(column.columnDef.header, header.getContext())}
      right={column.columnDef.meta?.isNumeric && index !== 0}
      drag
      onMouseDown={resizeMouseDown}
      onTouchStart={resizeTouchStart}
      className={clsx(styles.header, isActive && styles.ghost)}
      style={{ width: header.getSize() }}
      {...attributes}
      {...listeners}
    />
  );
};

interface IDragOverlayPreviewProps {
  label: string;
  right: boolean;
  width: number;
  height: number;
}

const DragOverlayPreview: FC<IDragOverlayPreviewProps> = ({ label, right, width, height }) => (
  <div aria-hidden="true" data-drag-preview className={styles.dragPreview} style={{ width, height }}>
    <Table className={styles.dragPreviewTable}>
      <Thead>
        <Row>
          <Top title={label} right={right} style={{ width }} />
        </Row>
      </Thead>
    </Table>
  </div>
);

const DraggableColumnsIndicatorDndKitExample: FC = () => {
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(initialColumns.map(c => c.id as string));
  const [columnResizeMode] = useState<ColumnResizeMode>('onChange');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<IIndicator | null>(null);
  const indicatorRef = useRef<IIndicator | null>(null);
  const sourceSize = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRefs = useRef<Map<string, HTMLTableCellElement>>(new Map());

  const grabOffset = useRef(0);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    setActiveId(id);
    const node = headerRefs.current.get(id);
    if (node) {
      const rect = node.getBoundingClientRect();
      grabOffset.current =
        event.activatorEvent instanceof PointerEvent ? event.activatorEvent.clientX - rect.left : rect.width / 2;
      sourceSize.current = { width: rect.width, height: rect.height };
    }
  };

  const updateIndicator = (next: IIndicator | null) => {
    indicatorRef.current = next;
    setIndicator(next);
  };

  const handleDragMove = (event: DragMoveEvent) => {
    const { active, over } = event;
    if (!over || over.id === active.id || !active.rect.current.translated || !containerRef.current) {
      updateIndicator(null);
      return;
    }
    const activeRect = active.rect.current.translated;
    const hoveredRect = over.rect;
    const containerRect = containerRef.current.getBoundingClientRect();
    const pointerX = activeRect.left + grabOffset.current;
    const hoveredMiddleX = hoveredRect.left + hoveredRect.width / 2;
    const position: 'before' | 'after' = pointerX < hoveredMiddleX ? 'before' : 'after';
    const lineX =
      (position === 'before' ? hoveredRect.left : hoveredRect.right) -
      containerRect.left +
      containerRef.current.scrollLeft -
      containerRef.current.clientLeft;
    updateIndicator({ overColumnId: String(over.id), position, lineX });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active } = event;
    const ind = indicatorRef.current;
    setActiveId(null);
    updateIndicator(null);
    if (!ind || !event.over || event.over.id === active.id) return;
    const sourceId = String(active.id);
    const { overColumnId, position } = ind;
    if (sourceId === overColumnId) return;
    setColumnOrder(order => {
      const fromIdx = order.indexOf(sourceId);
      const toIdx = order.indexOf(overColumnId);
      if (fromIdx === -1 || toIdx === -1) return order;
      let insertIdx = position === 'before' ? toIdx : toIdx + 1;
      if (insertIdx > fromIdx) insertIdx -= 1;
      if (insertIdx === fromIdx) return order;
      const next = [...order];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(insertIdx, 0, moved);
      return next;
    });
  };

  const handleDragCancel = () => {
    setActiveId(null);
    updateIndicator(null);
  };

  const table = useReactTable({
    data: initialData,
    columns: initialColumns,
    state: { columnOrder },
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    enableColumnResizing: true,
    columnResizeMode,
    defaultColumn: { minSize: 80, maxSize: 500, size: 140 }
  });

  const activeHeader = activeId ? initialColumns.find(c => c.id === activeId) : null;
  const activeLabel = activeHeader && typeof activeHeader.header === 'string' ? activeHeader.header : (activeId ?? '');

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragOver={handleDragMove}
      onDragMove={handleDragMove}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <Scrollbar ref={containerRef} className={styles.tableContainer}>
        <Table horizontalBorders verticalBorders style={{ tableLayout: 'fixed', width: table.getCenterTotalSize() }}>
          <Thead>
            {table.getHeaderGroups().map(hg => (
              <Row key={hg.id}>
                {hg.headers.map((header, idx) => (
                  <DraggableHeader
                    key={header.id}
                    header={header}
                    isActive={header.column.id === activeId}
                    index={idx}
                    headerRefs={headerRefs}
                  />
                ))}
              </Row>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map(row => (
              <Row key={row.id}>
                {row.getVisibleCells().map((cell, idx) => (
                  <Cell
                    key={cell.id}
                    align={idx === 0 ? 'left' : undefined}
                    {...getCellProps(cell)}
                    style={{ width: cell.column.getSize() }}
                  />
                ))}
              </Row>
            ))}
          </Tbody>
        </Table>
        {indicator && (
          <div aria-hidden="true" data-insert-line className={styles.insertLine} style={{ left: indicator.lineX }} />
        )}
      </Scrollbar>
      {createPortal(
        <DragOverlay dropAnimation={null}>
          {activeHeader ? (
            <DragOverlayPreview
              label={activeLabel}
              right={activeId !== columnOrder[0] && Boolean(activeHeader.meta?.isNumeric)}
              width={sourceSize.current.width}
              height={sourceSize.current.height}
            />
          ) : null}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};

export default DraggableColumnsIndicatorDndKitExample;
