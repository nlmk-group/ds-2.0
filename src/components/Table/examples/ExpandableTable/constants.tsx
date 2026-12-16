import { ECellStatus } from '@components/Table/Cell/types';
import { ColumnDef } from '@tanstack/react-table';

import { IExpandableData } from './types';

export const columns: ColumnDef<IExpandableData>[] = [
  { accessorKey: 'name', header: 'Материал' },
  { accessorKey: 'weight', header: 'Масса, кг' },
  { accessorKey: 'status', header: 'Приёмка', enableSorting: false }
];

export const data: IExpandableData[] = [
  {
    batch: 'М-2418',
    name: 'Сталь 45',
    weight: 1450,
    status: ECellStatus.SUCCESS,
    note: 'Маркировка сверена с сертификатом. Партия передана на склад.'
  },
  {
    batch: 'М-2419',
    name: 'Чугун СЧ20',
    weight: 1200,
    status: ECellStatus.WARNING,
    note: 'Отобраны образцы. Лаборатория проверяет химический состав.'
  },
  {
    batch: 'М-2420',
    name: 'Сплав Д16',
    weight: 660,
    status: ECellStatus.DEFAULT,
    note: 'Документы зарегистрированы. Партия ожидает входного осмотра.'
  },
  {
    batch: 'М-2421',
    name: 'Латунь ЛС59-1',
    weight: 880,
    status: ECellStatus.ERROR,
    note: 'Маркировка расходится с накладной. Поставщику направлен акт.'
  }
];
