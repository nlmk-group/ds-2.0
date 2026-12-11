import { createContext, useContext } from 'react';

import { TDensity } from './types';

import { EDensity } from './enums';

const DENSITY_VALUES = new Set<string>(Object.values(EDensity));

/** Проверяет, является ли строка допустимым значением плотности. */
export const isDensity = (value: string | null | undefined): value is TDensity =>
  typeof value === 'string' && DENSITY_VALUES.has(value);

export const DensityContext = createContext<TDensity | undefined>(undefined);

/** Возвращает локальный режим плотности из ближайшего DensityProvider. */
export const useDensityContext = (): TDensity | undefined => useContext(DensityContext);

/**
 * Определяет локальный режим плотности для портального меню:
 * берёт значение из DensityProvider или ближайшего контейнера с data-density,
 * кроме корневого html (его порталы наследуют автоматически).
 */
export const resolvePortalDensity = (
  contextDensity: TDensity | undefined,
  anchorElement: Element | null
): TDensity | undefined => {
  if (contextDensity) return contextDensity;
  if (!anchorElement || typeof document === 'undefined') return undefined;

  const container = anchorElement.closest('[data-density]');
  if (!container || container === document.documentElement) return undefined;

  const attr = container.getAttribute('data-density');
  return isDensity(attr) ? attr : undefined;
};
