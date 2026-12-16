import React, { useEffect, useSyncExternalStore } from 'react';

import { MoonIcon, SunIcon } from '@storybook/icons';
import { addons, types, useGlobals, useStorybookApi } from 'storybook/manager-api';
import { styled } from 'storybook/theming';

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

const PaletteSelect = styled.select(({ theme }) => ({
  'height': 32,
  'margin': '0 8px',
  'padding': '0 8px',
  'maxWidth': 200,
  'borderRadius': theme.appBorderRadius,
  'border': '1px solid color-mix(in srgb, currentColor 60%, transparent)',
  'font': 'inherit',
  'cursor': 'pointer',
  'colorScheme': theme.base,
  'color': theme.color.defaultText,
  'backgroundColor': theme.background.app,
  '&:hover, &:focus-visible': { borderColor: 'var(--brand-sapphire-60)' },
  '&:focus-visible': { outline: '2px solid var(--brand-sapphire-60)', outlineOffset: 1 },
  // Нативное меню может не отрисовать фон выбранной строки. Сохраняем читаемый текст на обеих.
  '& option': { color: theme.color.defaultText, backgroundColor: theme.background.app },
  '& option:checked': {
    backgroundColor: 'color-mix(in srgb, var(--brand-sapphire-60) 16%, ' + theme.background.app + ')'
  }
}));

function PaletteToolbar() {
  const [globals, updateGlobals] = useGlobals();
  return (
    <PaletteSelect
      aria-label="Цветовая палитра"
      value={globals.colorPalette ?? 'low'}
      onChange={event => updateGlobals({ colorPalette: event.target.value })}
    >
      <option value="low">Палитра для цехов</option>
      <option value="high">Акцентная палитра</option>
    </PaletteSelect>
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
