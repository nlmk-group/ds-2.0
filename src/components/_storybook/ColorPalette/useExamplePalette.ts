import { useSyncExternalStore } from 'react';

import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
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
  channel.on(GLOBALS_UPDATED, notify);
  channel.on(SET_GLOBALS, notify);
  return () => {
    channel.off(GLOBALS_UPDATED, notify);
    channel.off(SET_GLOBALS, notify);
  };
};

/** React-live examples are outside story decorators and subscribe to the shared palette. */
export const useExamplePalette = () => useSyncExternalStore(subscribe, readPalette, () => false);
