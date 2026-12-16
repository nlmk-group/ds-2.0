import React, { useEffect, useSyncExternalStore } from 'react';

import { MoonIcon, SunIcon } from '@storybook/icons';
import { Button } from 'storybook/internal/components';
import { addons, types, useGlobals, useStorybookApi } from 'storybook/manager-api';

import { ToolbarSegments } from '../src/components/_storybook/ToolbarSegments';
import { storybookDarkTheme, storybookLightTheme } from './storybookTheme';

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'data-theme-preference']
  });
  return () => observer.disconnect();
};
const getSnapshot = () =>
  `${document.documentElement.dataset.themePreference ?? 'system'}:${document.documentElement.dataset.theme ?? 'light-theme'}`;

function ThemeToolbar() {
  const api = useStorybookApi();
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => 'system:light-theme');
  const [preference, theme] = snapshot.split(':');
  useEffect(() => {
    api.setOptions({ theme: theme === 'dark-theme' ? storybookDarkTheme : storybookLightTheme });
    const updatePreview = () => {
      const iframe = document.getElementById('storybook-preview-iframe') as HTMLIFrameElement | null;
      iframe?.contentWindow?.postMessage({ type: 'nlmk-theme-preference', preference }, window.location.origin);
    };
    const observer = new MutationObserver(updatePreview);
    observer.observe(document.body, { childList: true, subtree: true });
    updatePreview();
    return () => observer.disconnect();
  }, [api, preference, theme]);
  const target = theme === 'dark-theme' ? 'light' : 'dark';
  const label = target === 'light' ? 'Светлая тема' : 'Тёмная тема';
  const Icon = target === 'light' ? SunIcon : MoonIcon;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => window.dispatchEvent(new CustomEvent('nlmk-theme-preference', { detail: target }))}
      style={{
        display: 'grid',
        placeItems: 'center',
        width: 32,
        height: 32,
        margin: '0 8px',
        border: '1px solid transparent',
        borderRadius: 4,
        background: 'transparent',
        color: 'inherit',
        cursor: 'pointer'
      }}
    >
      <Icon width={18} height={18} aria-hidden="true" />
    </button>
  );
}

function FactoryIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <path d="M1.5 14.5V2h2.6l.6 6 4.8-3v3l5-3v9.5z" />
      <path d="M4 10.5v2m4-2v2m4-2v2" />
    </svg>
  );
}

function PaletteIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <path
        fill="none"
        stroke="currentColor"
        d="M8 1.5a6.5 6.5 0 0 0 0 13c1.4 0 2-1.3 1.2-2.4-.9-1.3-.2-2.6 1.3-2.6h1a3 3 0 0 0 3-3c0-2.7-3-5-6.5-5Z"
      />
      <circle cx="4.3" cy="8.5" r="1" />
      <circle cx="5.6" cy="5.4" r="1" />
      <circle cx="8.8" cy="4.4" r="1" />
      <circle cx="11.6" cy="6.3" r="1" />
    </svg>
  );
}

const palettes = [
  { id: 'low', label: 'Для цехов', name: 'Палитра для цехов', icon: FactoryIcon },
  { id: 'high', label: 'Акцентная', name: 'Акцентная палитра', icon: PaletteIcon }
];

function PaletteToolbar() {
  const [globals, updateGlobals] = useGlobals();
  return (
    <ToolbarSegments role="group" aria-label="Цветовая палитра">
      {palettes.map(({ id, label, name, icon: Icon }) => {
        const active = (globals.colorPalette ?? 'low') === id;
        return (
          <Button
            key={id}
            variant="ghost"
            size="small"
            active={active}
            aria-pressed={active}
            ariaLabel={name}
            tooltip={name}
            onClick={() => updateGlobals({ colorPalette: id })}
          >
            <Icon />
            <span>{label}</span>
          </Button>
        );
      })}
    </ToolbarSegments>
  );
}

addons.register('nlmk/system-theme', () => {
  addons.add('nlmk/color-palette', {
    title: 'Цветовая палитра',
    type: types.TOOL,
    match: () => true,
    render: () => <PaletteToolbar />
  });
  addons.add('nlmk/theme-icons', {
    title: 'Тема оформления',
    type: types.TOOLEXTRA,
    match: () => true,
    render: () => <ThemeToolbar />
  });
});
