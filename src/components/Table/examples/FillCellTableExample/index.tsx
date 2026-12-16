import React, { FC, useId, useRef, useState } from 'react';

import { Button, Row, Table, Tbody, Thead, Top, Typography } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import clsx from 'clsx';

import styles from './FillCell.module.scss';

import { DAY_KEYS, DAY_LABELS, initialData, IPlanRow } from './constants';

interface ICellPos {
  rowIdx: number;
  colIdx: number;
}

interface IRange {
  startRow: number;
  endRow: number;
  startCol: number;
  endCol: number;
}

const inRange = (pos: ICellPos, r: IRange) =>
  pos.rowIdx >= r.startRow && pos.rowIdx <= r.endRow && pos.colIdx >= r.startCol && pos.colIdx <= r.endCol;

const getFarCorner = (range: IRange, source: ICellPos): ICellPos => ({
  rowIdx: source.rowIdx === range.startRow ? range.endRow : range.startRow,
  colIdx: source.colIdx === range.startCol ? range.endCol : range.startCol
});

const getHandleCornerClass = (range: IRange | null, source: ICellPos | null): string => {
  if (!range || !source) return styles.fillHandleBottomRight;
  const isSingleRow = range.startRow === range.endRow;
  const isSingleCol = range.startCol === range.endCol;
  const atTop = !isSingleRow && source.rowIdx === range.endRow;
  const atLeft = !isSingleCol && source.colIdx === range.endCol;
  if (atTop && atLeft) return styles.fillHandleTopLeft;
  if (atTop) return styles.fillHandleTopRight;
  if (atLeft) return styles.fillHandleBottomLeft;
  return styles.fillHandleBottomRight;
};

const initialSelection: ICellPos = { rowIdx: 0, colIdx: 0 };

const FillCellTableExample: FC = () => {
  const titleId = useId();
  const hintId = useId();
  const [data, setData] = useState<IPlanRow[]>(initialData);
  const [selected, setSelected] = useState<ICellPos>(initialSelection);
  const [dragRange, setDragRange] = useState<IRange | null>(null);
  const hasChanges = data.some((row, index) => DAY_KEYS.some(day => row[day] !== initialData[index][day]));
  const activePointer = useRef<number | null>(null);

  const rangeTo = (source: ICellPos, end: ICellPos): IRange => ({
    startRow: Math.min(source.rowIdx, end.rowIdx),
    endRow: Math.max(source.rowIdx, end.rowIdx),
    startCol: Math.min(source.colIdx, end.colIdx),
    endCol: Math.max(source.colIdx, end.colIdx)
  });

  const fill = (range: IRange, source: ICellPos) => {
    if (range.startRow === range.endRow && range.startCol === range.endCol) return;
    setData(previous => {
      const value = previous[source.rowIdx][DAY_KEYS[source.colIdx]];
      return previous.map((row, index) => {
        if (index < range.startRow || index > range.endRow) return row;
        const next = { ...row };
        for (let col = range.startCol; col <= range.endCol; col++) next[DAY_KEYS[col]] = value;
        return next;
      });
    });
  };

  const pointerRange = (event: React.PointerEvent<HTMLTableCellElement>) => {
    if (event.pointerId !== activePointer.current) return null;
    const hit = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLTableCellElement>('td[data-fill-row]');
    if (!hit || hit.closest('table') !== event.currentTarget.closest('table')) return null;
    return rangeTo(selected, { rowIdx: Number(hit.dataset.fillRow), colIdx: Number(hit.dataset.fillCol) });
  };

  const cancelFill = () => {
    activePointer.current = null;
    setDragRange(null);
  };

  const onCellKey = (event: React.KeyboardEvent<HTMLTableCellElement>, source: ICellPos) => {
    if (event.key === 'Escape') {
      cancelFill();
      return;
    }
    if (event.key === 'Enter' && dragRange) {
      fill(dragRange, selected);
      cancelFill();
      return;
    }
    const offsets: Record<string, [number, number]> = {
      ArrowDown: [1, 0],
      ArrowUp: [-1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const end = event.shiftKey && dragRange ? getFarCorner(dragRange, source) : source;
    const rowIdx = Math.max(0, Math.min(data.length - 1, end.rowIdx + offset[0]));
    const colIdx = Math.max(0, Math.min(DAY_KEYS.length - 1, end.colIdx + offset[1]));
    if (event.shiftKey) {
      setDragRange(rangeTo(source, { rowIdx, colIdx }));
    } else {
      cancelFill();
      event.currentTarget
        .closest('table')
        ?.querySelector<HTMLTableCellElement>(`[data-fill-row="${rowIdx}"][data-fill-col="${colIdx}"]`)
        ?.focus();
    }
  };

  return (
    <section className={styles.example} aria-labelledby={titleId}>
      <div className={styles.heading}>
        <h3 id={titleId}>
          <Typography variant="Heading3">План выпуска на неделю, т</Typography>
        </h3>
        <Button
          type="button"
          size="s"
          variant="secondary"
          disabled={!hasChanges}
          onClick={() => {
            setData(initialData);
            setSelected(initialSelection);
            cancelFill();
          }}
        >
          Сбросить изменения
        </Button>
      </div>
      <Scrollbar className={styles.tableContainer}>
        <Table
          horizontalBorders
          verticalBorders
          className={styles.plan}
          aria-labelledby={titleId}
          aria-describedby={hintId}
        >
          <Thead>
            <Row>
              <Top title="Бригада" scope="col" size="s" className={styles.teamHeading} />
              {DAY_KEYS.map(k => (
                <Top key={k} title={DAY_LABELS[k]} scope="col" size="s" right className={styles.dayHeading} />
              ))}
            </Row>
          </Thead>
          <Tbody>
            {data.map((r, rowIdx) => (
              <Row key={r.id}>
                <th scope="row" className={styles.team}>
                  <Typography variant="Body1Table-Medium" color="var(--steel-90)">
                    {r.brigade}
                  </Typography>
                </th>
                {DAY_KEYS.map((key, colIdx) => {
                  const pos: ICellPos = { rowIdx, colIdx };
                  const isSelected = selected.rowIdx === rowIdx && selected.colIdx === colIdx;
                  const inside = dragRange ? inRange(pos, dragRange) : false;
                  const showSelectedOutline = isSelected;
                  const showRangeEdges = inside;
                  const showRangeTint = inside && !isSelected;
                  const farCorner = dragRange ? getFarCorner(dragRange, selected) : null;
                  const isFarCornerCell = !!farCorner && rowIdx === farCorner.rowIdx && colIdx === farCorner.colIdx;
                  const showHandle = (!dragRange && isSelected) || isFarCornerCell;
                  const handleCornerClass = getHandleCornerClass(dragRange, selected);
                  return (
                    <td
                      key={key}
                      data-fill-row={rowIdx}
                      data-fill-col={colIdx}
                      className={clsx(
                        styles.cell,
                        showSelectedOutline && styles.selected,
                        showRangeTint && styles.inRange,
                        showRangeEdges && rowIdx === dragRange!.startRow && styles.rangeTop,
                        showRangeEdges && rowIdx === dragRange!.endRow && styles.rangeBottom,
                        showRangeEdges && colIdx === dragRange!.startCol && styles.rangeLeft,
                        showRangeEdges && colIdx === dragRange!.endCol && styles.rangeRight
                      )}
                      tabIndex={isSelected ? 0 : -1}
                      onFocus={() => setSelected(pos)}
                      onClick={event => event.currentTarget.focus()}
                      onKeyDown={event => onCellKey(event, pos)}
                      onBlur={cancelFill}
                      onPointerMove={event => {
                        if (event.pointerId === activePointer.current) setDragRange(pointerRange(event));
                      }}
                      onPointerUp={event => {
                        if (event.pointerId !== activePointer.current) return;
                        const range = pointerRange(event);
                        if (range) fill(range, selected);
                        cancelFill();
                      }}
                      onLostPointerCapture={cancelFill}
                      onPointerCancel={cancelFill}
                    >
                      <Typography variant="Body1Table-Medium" color="var(--steel-90)">
                        {r[key]}
                      </Typography>
                      {showHandle && (
                        <span
                          className={clsx(styles.fillHandle, handleCornerClass)}
                          data-fill-handle
                          onPointerDown={event => {
                            if (!event.isPrimary || event.button !== 0) return;
                            event.preventDefault();
                            const cell = event.currentTarget.closest('td');
                            if (!cell) return;
                            cell.focus();
                            cell.setPointerCapture(event.pointerId);
                            activePointer.current = event.pointerId;
                            setDragRange(rangeTo(selected, selected));
                          }}
                        />
                      )}
                    </td>
                  );
                })}
              </Row>
            ))}
          </Tbody>
        </Table>
      </Scrollbar>
      <div className={styles.footer}>
        <div id={hintId} className={styles.hint} aria-live="polite">
          <Typography variant="Body2" className={dragRange ? styles.reservedHint : undefined}>
            Потяните за угол выделенной ячейки, чтобы скопировать значение.
          </Typography>
          {dragRange && (
            <Typography variant="Body2">
              Значение {data[selected.rowIdx][DAY_KEYS[selected.colIdx]]} т · диапазон{' '}
              {dragRange.endRow - dragRange.startRow + 1} × {dragRange.endCol - dragRange.startCol + 1}
            </Typography>
          )}
        </div>
        <details className={styles.keys}>
          <summary>С клавиатуры</summary>
          <p>Стрелки выбирают ячейку. Shift + стрелки выделяют диапазон. Enter применяет, Esc отменяет.</p>
        </details>
      </div>
    </section>
  );
};

export default FillCellTableExample;
