import React, { useEffect, useSyncExternalStore } from 'react';

import { ContrastIcon, MoonIcon, PaintBrushIcon, SunIcon } from '@storybook/icons';
import { Button } from 'storybook/internal/components';
import { addons, types, useGlobals, useStorybookApi } from 'storybook/manager-api';
import { styled } from 'storybook/theming';

import { ToolbarSegments } from '../src/components/_storybook/DensitySegments';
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

const PaletteSegments = styled(ToolbarSegments)(({ theme }) => ({
  'colorScheme': theme.base,
  '& button': { color: theme.color.defaultText, backgroundColor: theme.background.app },
  '& button[aria-pressed="true"]': {
    color: theme.base === 'dark' ? theme.color.defaultText : 'var(--brand-sapphire-60)',
    backgroundColor: 'color-mix(in srgb, var(--brand-sapphire-60) 10%, ' + theme.background.app + ')'
  },
  '& button:hover': {
    backgroundColor: 'color-mix(in srgb, var(--brand-sapphire-60) 16%, ' + theme.background.app + ')'
  }
}));

const palettes = [
  { id: 'low', label: 'Для цехов', name: 'Палитра для цехов', icon: PaintBrushIcon },
  { id: 'high', label: 'Акцентная', name: 'Акцентная палитра', icon: ContrastIcon }
];

function PaletteToolbar() {
  const [globals, updateGlobals] = useGlobals();
  return (
    <PaletteSegments role="group" aria-label="Цветовая палитра">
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
            <Icon aria-hidden={true} />
            <span>{label}</span>
          </Button>
        );
      })}
    </PaletteSegments>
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
