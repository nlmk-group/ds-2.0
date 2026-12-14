import { CSSProperties, ReactNode } from 'react';

export interface IOptionsProps {
  /** Дочерние элементы */
  children: ReactNode;

  /** Показывать индикатор загрузки вместо вариантов выбора */
  loading?: boolean;

  /** Дополнительные стили для меню */
  menuStyle?: CSSProperties;
}
