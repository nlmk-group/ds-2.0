import { act, renderHook } from '@testing-library/react';

import { useExamplePalette } from './useExamplePalette';

const mockListeners = new Map<string, Set<() => void>>();
const mockHistory = new Map<string, unknown[]>();

jest.mock(
  'storybook/internal/core-events',
  () => ({
    GLOBALS_UPDATED: 'globalsUpdated',
    SET_GLOBALS: 'setGlobals',
    UPDATE_GLOBALS: 'updateGlobals'
  }),
  { virtual: true }
);
jest.mock(
  'storybook/preview-api',
  () => ({
    addons: {
      getChannel: () => ({
        last: (event: string) => mockHistory.get(event),
        on: (event: string, listener: () => void) => {
          if (!mockListeners.has(event)) mockListeners.set(event, new Set());
          mockListeners.get(event)!.add(listener);
        },
        off: (event: string, listener: () => void) => mockListeners.get(event)?.delete(listener)
      })
    }
  }),
  { virtual: true }
);

it('показывает акцентную палитру до первого события Storybook', () => {
  mockHistory.clear();
  const { result } = renderHook(useExamplePalette);
  expect(result.current).toBe(true);
});

it('читает новые globals после обновления кэша канала Storybook', async () => {
  mockHistory.clear();
  mockHistory.set('globalsUpdated', [{ globals: { colorPalette: 'default' } }]);
  const { result, unmount } = renderHook(useExamplePalette);
  expect(result.current).toBe(false);
  for (const palette of ['accent', 'default', 'accent', 'default']) {
    await act(async () => {
      // Реальный Channel вызывает слушателей перед записью last(event).
      mockListeners.get('globalsUpdated')?.forEach(listener => listener());
      mockHistory.set('globalsUpdated', [{ globals: { colorPalette: palette } }]);
      await Promise.resolve();
    });
    expect(result.current).toBe(palette === 'accent');
  }
  unmount();
  expect(mockListeners.get('globalsUpdated')?.size).toBe(0);
});
