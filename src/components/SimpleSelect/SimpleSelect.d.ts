import { CSSProperties, FC, ReactNode } from 'react';

import { TInputProps } from '@components/Input/types';

export enum ESelectSizes {
  /** (по умолчанию) */
  m = 'm',
  s = 's',
  xs = 'xs'
}

export enum ESelectColors {
  /** Обычное состояние (по умолчанию) */
  default = 'default',
  error = 'error',
  warning = 'warning',
  success = 'success'
}

export type TOverrideInputProps = {
  /** Текущее значение селекта */
  value?: string | number;

  /** Функция обработчик, вызывается при выборе нового значения */
  onChange?: (value: string | number) => void;

  /** Обработчик закрытия меню options */
  onBlur?: () => void;

  /** Обработчик открытия меню options */
  onFocus?: () => void;
};

export interface ISelectSpecificProps {
  /** Показывать индикатор загрузки вместо вариантов выбора */
  loading?: boolean;

  /** id рутового контейнера для создания портала */
  portalContainerId?: string;

  /** Дочерние элементы селекта (опции меню) */
  children: ReactNode;

  /** Ширина меню селекта */
  menuWidth?: string;

  /** Флаг, указывающий, должно ли меню рендериться в портале */
  withPortal?: boolean;

  /** Обработчик нажатия клавиши Enter */
  onEnterPress?: (item: string | number) => void;

  /** Количество элементов после которого включается прокрутка */
  scrollingItems?: number;

  /** Текст, отображаемый когда нет доступных опций */
  noOptionsText?: string;

  /** Флаг, указывающий, доступен ли поиск */
  searchable?: boolean;

  /** Кастомное отображаемое значение в инпуте (переопределяет автоматическое определение по label) */
  displayValue?: string;

  /** Кастомные стили для самого селекта (контейнера) */
  style?: CSSProperties;

  /** Кастомные стили для внутреннего Input компонента */
  inputStyle?: CSSProperties;

  /** Способ отображения списка: поповер, шторка или автоматически (< 600px) */
  presentation?: 'popover' | 'sheet' | 'auto';
}

export type ISelectProps = Omit<TInputProps, keyof TOverrideInputProps | 'style'> &
  TOverrideInputProps &
  ISelectSpecificProps;

declare const SimpleSelect: FC<ISelectProps>;

export default SimpleSelect;
