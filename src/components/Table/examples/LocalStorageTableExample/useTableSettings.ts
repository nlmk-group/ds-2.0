import { useCallback } from 'react';

import { ColumnOrderState, ColumnPinningState, ColumnSizingState, VisibilityState } from '@tanstack/react-table';

export type TableSettings = {
  columnVisibility: VisibilityState;
  columnOrder: ColumnOrderState;
  columnPinning: ColumnPinningState;
  columnSizing?: ColumnSizingState;
};

type UseTableSettingsProps = {
  storageKey?: string;
  defaultSettings: TableSettings;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function readIds(value: unknown, fallback: string[] = []) {
  return Array.isArray(value) && value.every((id): id is string => typeof id === 'string')
    ? Array.from(new Set(value))
    : fallback;
}

export const useTableSettings = ({ storageKey, defaultSettings }: UseTableSettingsProps) => {
  const key = storageKey && `table-settings-${storageKey}`;
  const loadSettings = useCallback((): TableSettings => {
    if (!key) return defaultSettings;
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return defaultSettings;
      const parsed: unknown = JSON.parse(stored);
      if (!isRecord(parsed)) return defaultSettings;

      const visibility = { ...defaultSettings.columnVisibility };
      const sizing = { ...defaultSettings.columnSizing };
      if (isRecord(parsed.columnVisibility)) {
        for (const [id, value] of Object.entries(parsed.columnVisibility)) {
          if (typeof value === 'boolean') visibility[id] = value;
        }
      }
      if (isRecord(parsed.columnSizing)) {
        for (const [id, value] of Object.entries(parsed.columnSizing)) {
          if (typeof value === 'number' && Number.isFinite(value) && value >= 0) sizing[id] = value;
        }
      }
      const order = readIds(parsed.columnOrder);
      const pinned = isRecord(parsed.columnPinning) ? parsed.columnPinning : {};
      return {
        columnVisibility: visibility,
        columnSizing: sizing,
        columnOrder: order.length ? order : defaultSettings.columnOrder,
        columnPinning: {
          left: readIds(pinned.left, defaultSettings.columnPinning.left),
          right: readIds(pinned.right, defaultSettings.columnPinning.right)
        }
      };
    } catch {
      return defaultSettings;
    }
  }, [key, defaultSettings]);

  const saveSettings = useCallback(
    (settings: TableSettings) => {
      if (!key) return;
      try {
        localStorage.setItem(key, JSON.stringify(settings));
      } catch {
        // The table keeps the settings for the current session when storage is unavailable.
      }
    },
    [key]
  );

  const clearSettings = useCallback(() => {
    if (!key) return;
    try {
      localStorage.removeItem(key);
    } catch {
      // Storage can be disabled by the browser.
    }
  }, [key]);

  return { loadSettings, saveSettings, clearSettings };
};
