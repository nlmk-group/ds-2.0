import { ReactNode } from 'react';

import { EDensity } from './enums';

export type TDensity = `${EDensity}`;

export type TDensityStorage = 'session' | 'local';

export interface IDensityProviderProps {
  /** Режим плотности контролов для вложенного поддерева */
  density: TDensity;
  /** Дочерние элементы */
  children: ReactNode;
}

export interface IUseDensityOptions {
  /** Начальный режим плотности при отсутствии сохранённого значения */
  defaultDensity?: TDensity;
  /** Хранилище для сохранения выбора между перезагрузками */
  storage?: TDensityStorage;
  /** Ключ в хранилище */
  storageKey?: string;
}

export interface IUseDensityResult {
  /** Текущий режим плотности */
  density: TDensity;
  /** Установить режим плотности */
  setDensity: (density: TDensity) => void;
  /** Переключить между default и touch */
  toggleDensity: () => void;
  /** Сбросить сохранённый выбор к начальному режиму */
  resetDensity: () => void;
}
