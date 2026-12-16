import React from 'react';

import { Cell, Row, Table, Tbody, Thead, Top } from '@components/Table';
import { ICellProps } from '@components/Table/Cell/types';

const states = [
  ['default', 'Обычная'],
  ['selected', 'Выбрана'],
  ['active', 'Активна'],
  ['disabled', 'Недоступна']
] as const;

const statuses = [
  ['default', 'Без статуса'],
  ['success', 'Успех'],
  ['warning', 'Предупреждение'],
  ['error', 'Ошибка']
] as const;

export default function TableComponentsExample({ size = 'm' }: Pick<ICellProps, 'size'>) {
  return (
    <Table horizontalBorders verticalBorders aria-label="Состояния ячеек">
      <Thead>
        <Row>
          <Top size={size} title="Состояние" scope="col" />
          {statuses.map(([color, title]) => (
            <Top key={color} size={size} title={title} scope="col" right />
          ))}
        </Row>
      </Thead>
      <Tbody>
        {states.map(([state, title]) => (
          <Row key={state}>
            <Cell size={size} text={title} disableHover />
            {statuses.map(([color]) => (
              <Cell key={color} size={size} color={color} state={state} number={128} />
            ))}
          </Row>
        ))}
      </Tbody>
    </Table>
  );
}
