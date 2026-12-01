import { tableFilterOperations } from '@components/Table/constants';
import { ColumnDef } from '@tanstack/react-table';

import { IFilterValue, TData } from './types';

export const generateData = (count: number) => {
  const statuses = ['В наличии', 'Заканчивается', 'Нет в наличии', 'Под заказ'];
  const categories = ['Металлы', 'Сплавы', 'Драгоценные металлы', 'Редкие металлы'];
  const materials = [
    'Сталь',
    'Медь',
    'Алюминий',
    'Титан',
    'Золото',
    'Серебро',
    'Платина',
    'Никель',
    'Цинк',
    'Свинец',
    'Олово',
    'Хром',
    'Вольфрам',
    'Молибден'
  ];
  const today = new Date();
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: materials[Math.floor(Math.random() * materials.length)],
    amount: Math.floor(Math.random() * 1000) + 1,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    price: Math.floor(Math.random() * 10000) + 100,
    lastUpdate: new Date(thirtyDaysAgo.getTime() + Math.random() * (today.getTime() - thirtyDaysAgo.getTime())),
    supplier: `Поставщик ${Math.floor(Math.random() * 20) + 1}`,
    quality: Math.floor(Math.random() * 100) + 1
  }));
};

export const data: TData[] = generateData(100);

type StockItem = Pick<TData, 'name' | 'amount' | 'status'>;

export const stock: StockItem[] = [
  { name: 'Лист горячекатаный', amount: 84, status: 'В наличии' },
  { name: 'Рулон оцинкованный', amount: 36, status: 'В наличии' },
  { name: 'Лист холоднокатаный', amount: 12, status: 'Заканчивается' },
  { name: 'Прокат сортовой', amount: 58, status: 'В наличии' },
  { name: 'Лист оцинкованный', amount: 0, status: 'Под заказ' },
  { name: 'Полоса стальная', amount: 9, status: 'Заканчивается' }
];

export const textOperations = tableFilterOperations.filter(op => ['contains', 'not_contains'].includes(op.value));
export const amountOperations = tableFilterOperations.filter(op =>
  ['greater_or_equal', 'less_or_equal'].includes(op.value)
);

export const columns: ColumnDef<StockItem>[] = [
  { accessorKey: 'name', header: 'Материал', size: 300 },
  {
    accessorKey: 'amount',
    header: 'Остаток, т',
    size: 180,
    filterFn: (row, id, filter: IFilterValue) => {
      const amount = row.getValue<number>(id);
      return filter.type === 'greater_or_equal' ? amount >= Number(filter.value) : amount <= Number(filter.value);
    }
  },
  { accessorKey: 'status', header: 'Статус', size: 240 }
];
