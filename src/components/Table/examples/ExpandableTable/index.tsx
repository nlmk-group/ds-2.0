import React, { Fragment, useId, useState } from 'react';

import IconChevronArrowRightOutlined16 from '@components/Icon/IconsDirectory/System/ChevronArrowRightOutlined/16';
import { Badge, Cell, Row, Table, Tbody, Thead, Top, Typography } from '@components/index';
import Scrollbar from '@components/Scrollbar';
import { ECellStatus } from '@components/Table/Cell/types';
import { ExpandedState, getCoreRowModel, getSortedRowModel, SortingState, useReactTable } from '@tanstack/react-table';

import styles from '../Example.module.scss';
import local from './ExpandableTable.module.scss';

import { statusLabels } from '../constants';
import { columns, data } from './constants';

const ExpandableTableExample = () => {
  const prefix = useId();
  const [expanded, setExpanded] = useState<ExpandedState>({ [data[0].batch]: true });
  const [sorting, setSorting] = useState<SortingState>([]);
  const table = useReactTable({
    columns,
    data,
    state: { expanded, sorting },
    getRowId: row => row.batch,
    getRowCanExpand: () => true,
    onExpandedChange: setExpanded,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  return (
    <div className={styles.compactExample}>
      <Scrollbar className={styles.tableContainer}>
        <Table horizontalBorders aria-label="Входной контроль материалов">
          <Thead>
            <Row>
              {table.getLeafHeaders().map(({ id, column }) => {
                const title = String(column.columnDef.header);
                const sorted = column.getIsSorted();
                return (
                  <Top
                    key={id}
                    size="s"
                    scope="col"
                    right={id === 'weight'}
                    aria-sort={sorted ? ({ asc: 'ascending', desc: 'descending' } as const)[sorted] : undefined}
                    sort={Boolean(sorted)}
                    sortDirection={sorted}
                    title={
                      column.getCanSort() ? (
                        <button type="button" className={local.sort} onClick={column.getToggleSortingHandler()}>
                          {title}
                        </button>
                      ) : (
                        title
                      )
                    }
                  />
                );
              })}
            </Row>
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map(row => {
              const { batch, name, weight, status, note } = row.original;
              const detailsId = prefix + batch;
              const isExpanded = row.getIsExpanded();
              return (
                <Fragment key={row.id}>
                  <Row>
                    <Cell disableHover>
                      <button
                        type="button"
                        className={local.disclosure}
                        onClick={row.getToggleExpandedHandler()}
                        aria-expanded={isExpanded}
                        aria-controls={isExpanded ? detailsId : undefined}
                      >
                        <IconChevronArrowRightOutlined16 htmlColor="currentColor" aria-hidden="true" />
                        {name}
                      </button>
                    </Cell>
                    <Cell disableHover align="right" text={weight.toLocaleString('ru-RU')} />
                    <Cell disableHover>
                      <Badge size="l" color={status === ECellStatus.DEFAULT ? 'grey' : status}>
                        {statusLabels[status]}
                      </Badge>
                    </Cell>
                  </Row>
                  {isExpanded && (
                    <Row id={detailsId}>
                      <Cell colSpan={columns.length} disableHover className={local.detailCell}>
                        <div className={local.detail}>
                          <Typography variant="Body2-Bold">Партия {batch}</Typography>
                          <Typography variant="Body2-Medium">{note}</Typography>
                        </div>
                      </Cell>
                    </Row>
                  )}
                </Fragment>
              );
            })}
          </Tbody>
        </Table>
      </Scrollbar>
    </div>
  );
};

export default ExpandableTableExample;
