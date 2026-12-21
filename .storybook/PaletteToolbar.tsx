import React, { useLayoutEffect } from 'react';

import { Button } from 'storybook/internal/components';
import { addons, types, useGlobals, useStorybookApi, useStorybookState } from 'storybook/manager-api';

import { ToolbarSegments } from '../src/components/_storybook/ToolbarSegments';
import { managerTheme } from './paletteThemes';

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
  { id: 'default', label: 'Для цехов', name: 'Палитра для цехов', icon: FactoryIcon },
  { id: 'accent', label: 'Акцентная', name: 'Акцентная палитра', icon: PaletteIcon }
];

function PaletteToolbar() {
  const [globals, updateGlobals] = useGlobals();
  const api = useStorybookApi();
  const { theme } = useStorybookState();
  const selected = globals.colorPalette ?? (root.classList.contains('accent-palette') ? 'accent' : 'default');
  const accent = selected === 'accent';
  const paletteTheme = managerTheme(theme.base === 'dark', accent);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('accent-palette', accent);
    api.setOptions({ theme: paletteTheme });
  }, [api, accent, paletteTheme]);

  return (
    <ToolbarSegments role="group" aria-label="Цветовая палитра">
      {palettes.map(({ id, label, name, icon: Icon }) => {
        const active = selected === id;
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

// Первая отрисовка навигации происходит до монтирования панели инструментов.
const root = document.documentElement;
addons.setConfig({ theme: managerTheme(root.dataset.theme === 'dark-theme', root.classList.contains('accent-palette')) });

addons.register('nlmk/palette', () => {
  addons.add('nlmk/color-palette', {
    title: 'Цветовая палитра',
    type: types.TOOL,
    match: () => true,
    render: () => <PaletteToolbar />
  });
});
