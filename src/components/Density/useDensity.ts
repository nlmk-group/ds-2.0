import { useCallback, useEffect, useState } from 'react';

import { IUseDensityOptions, IUseDensityResult, TDensity, TDensityStorage } from './types';

import { isDensity } from './context';
import { EDensity } from './enums';

const DEFAULT_STORAGE_KEY = 'ds-density';

const getStorage = (mode: TDensityStorage): Storage | null => {
  if (typeof window === 'undefined') return null;
  return mode === 'local' ? window.localStorage : window.sessionStorage;
};

const readStoredDensity = (storage: TDensityStorage | undefined, key: string): TDensity | null => {
  if (!storage) return null;
  try {
    const saved = getStorage(storage)?.getItem(key);
    return isDensity(saved) ? saved : null;
  } catch {
    return null;
  }
};

/**
 * Управляет глобальным атрибутом data-density на корневом элементе html
 * с опциональным сохранением выбора в localStorage или sessionStorage.
 */
export const useDensity = (options: IUseDensityOptions = {}): IUseDensityResult => {
  const { defaultDensity = EDensity.default, storage, storageKey = DEFAULT_STORAGE_KEY } = options;

  const [density, setDensityState] = useState<TDensity>(() => readStoredDensity(storage, storageKey) ?? defaultDensity);

  useEffect(() => {
    setDensityState(readStoredDensity(storage, storageKey) ?? defaultDensity);
  }, [defaultDensity, storage, storageKey]);

  useEffect(() => {
    if (!storage || typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if ((event.key === storageKey || event.key === null) && event.storageArea === getStorage(storage)) {
        setDensityState(readStoredDensity(storage, storageKey) ?? defaultDensity);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [defaultDensity, storage, storageKey]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const prev = root.getAttribute('data-density');
    return () => {
      if (prev === null) {
        root.removeAttribute('data-density');
      } else {
        root.setAttribute('data-density', prev);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.density = density;
  }, [density]);

  const setDensity = useCallback(
    (next: TDensity) => {
      setDensityState(next);
      if (!storage) return;
      try {
        getStorage(storage)?.setItem(storageKey, next);
      } catch {
        return;
      }
    },
    [storage, storageKey]
  );

  const toggleDensity = useCallback(() => {
    setDensity(density === EDensity.touch ? EDensity.default : EDensity.touch);
  }, [density, setDensity]);

  const resetDensity = useCallback(() => {
    setDensityState(defaultDensity);
    if (!storage) return;
    try {
      getStorage(storage)?.removeItem(storageKey);
    } catch {
      return;
    }
  }, [defaultDensity, storage, storageKey]);

  return {
    density,
    setDensity,
    toggleDensity,
    resetDensity
  };
};
