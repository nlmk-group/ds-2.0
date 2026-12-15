import { useSyncExternalStore } from 'react';

import { GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

const readPalette = () => {
  const channel = addons.getChannel();
  const events: unknown = channel.last(GLOBALS_UPDATED) ?? channel.last(SET_GLOBALS);
  const payload: unknown = Array.isArray(events) ? events[0] : undefined;
  if (!payload || typeof payload !== 'object' || !('globals' in payload)) return false;
  const globals = payload.globals;
  return !!globals && typeof globals === 'object' && 'colorPalette' in globals && globals.colorPalette === 'high';
};

const subscribe = (notify: () => void) => {
  const channel = addons.getChannel();
  let active = true;
  // Channel сохраняет last(event) после вызова слушателей. Читаем snapshot
  // в микрозадаче, когда кэш уже содержит новые globals, а не предыдущие.
  const handleUpdate = () =>
    queueMicrotask(() => {
      if (active) notify();
    });
  channel.on(GLOBALS_UPDATED, handleUpdate);
  channel.on(SET_GLOBALS, handleUpdate);
  return () => {
    active = false;
    channel.off(GLOBALS_UPDATED, handleUpdate);
    channel.off(SET_GLOBALS, handleUpdate);
  };
};

/** React-live examples are outside story decorators and subscribe to the shared palette. */
export const useExamplePalette = () => useSyncExternalStore(subscribe, readPalette, () => false);

/** Вкладки страницы «Цвета» меняют тот же global, что и селект в toolbar. */
export const setExamplePalette = (high: boolean) => {
  addons.getChannel().emit(UPDATE_GLOBALS, { globals: { colorPalette: high ? 'high' : 'low' } });
};
