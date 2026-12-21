/// <reference types="vite/client" />

import React from 'react';
import { BrowserRouter } from 'react-router-dom';

import 'sb-theme-switcher/preview';
import { CURRENT_STORY_WAS_SET } from 'storybook/internal/core-events';
import type { ArgTypesEnhancer } from 'storybook/internal/types';
import { addons } from 'storybook/preview-api';

import '../public/css/main.css';
import { isStyleProp } from '../src/components/_storybook/ArgumentsTable/isStyleProp';
import { useExamplePalette } from '../src/components/_storybook/ColorPalette/useExamplePalette';
import PreviewSkeleton from '../src/components/_storybook/PreviewSkeleton';
import { isDensity } from '../src/components/Density/context';
import { devices } from './devices';
import { PalettePreview, withPalette } from './PalettePreview';
import { accentThemes } from './paletteThemes';
import { storybookLightTheme } from './storybookTheme';

// При переходе в меню iframe остаётся тем же, поэтому preview-head.html повторно не выполняется.
const updateSkeleton = ({ storyId, viewMode }: { storyId: string; viewMode: string }) => {
  document.documentElement.dataset.previewSkeleton =
    viewMode === 'docs' ? 'docs' : storyId.startsWith('table-stories--') ? 'table' : 'component';
};
const channel = addons.getChannel();
channel.on(CURRENT_STORY_WAS_SET, updateSkeleton);
if (import.meta.hot) import.meta.hot.dispose(() => channel.off(CURRENT_STORY_WAS_SET, updateSkeleton));

type DocsModule = typeof import('sb-theme-switcher/docs');
const loadDocs = () => import('sb-theme-switcher/docs').then(module => ({ default: module.DocsContainer }));
const LazyDocsContainer = React.lazy(loadDocs);
if (new URLSearchParams(window.location.search).get('viewMode') === 'docs') {
  void loadDocs().catch(() => {
    /* React retries the import when rendering documentation. */
  });
}

export const argTypesEnhancers: ArgTypesEnhancer[] = [
  ({ argTypes, title }) =>
    Object.fromEntries(
      Object.entries(argTypes).map(([key, arg]) => [
        key,
        isStyleProp(key, arg, title.split('/')[1])
          ? { ...arg, control: false, table: { ...arg.table, disable: true } }
          : arg
      ])
    )
];

export const globalTypes = {
  colorPalette: { description: 'Цветовая палитра Storybook' }
};

const DocsContainer = (props: React.ComponentProps<DocsModule['DocsContainer']>) => {
  const accent = useExamplePalette();
  return (
    <PalettePreview accent={accent}>
      <React.Suspense fallback={<PreviewSkeleton kind="docs" />}>
        <LazyDocsContainer {...props} themes={accent ? accentThemes : undefined} />
      </React.Suspense>
    </PalettePreview>
  );
};

export const parameters = {
  viewport: { options: devices },
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    expanded: false,
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/
    }
  },
  knobs: {
    disable: true
  },
  layout: 'centered',
  backgrounds: {
    options: {
      default: { name: 'unique-background', value: 'var(--unique-background, #edeeef)' },
      steel10: { name: 'steel-10', value: 'var(--steel-10, #ffffff)' },
      mnemo10: { name: 'mnemo-10', value: 'var(--mnemo-10, #f2f6fb)' }
    }
  },
  docs: {
    container: DocsContainer,
    source: { type: 'code' },
    theme: storybookLightTheme
  },
  options: {
    showPanel: true,
    panelPosition: 'bottom',
    showNav: true,
    isFullscreen: false,
    isToolshown: true,
    storySort: {
      order: [
        'Introduction',
        ['Welcome', 'Changelog', 'Contributing', 'Colors', 'Theme', 'Density', '*', 'Z-Index'],
        'Table',
        'Components',
        ['*', ['Info', 'Overview', 'Stories']]
      ]
    }
  },
  // Disables Chromatic's snapshotting on a global level
  chromatic: { disableSnapshot: true }
};

const DensityDecorator = ({ density, children }: { density?: unknown; children: React.ReactNode }) => {
  React.useLayoutEffect(() => {
    const root = document.documentElement;
    if (typeof density === 'string' && isDensity(density) && density !== 'default') {
      root.dataset.density = density;
    } else {
      root.removeAttribute('data-density');
    }

    return () => {
      root.removeAttribute('data-density');
    };
  }, [density]);

  return <>{children}</>;
};

export const decorators = [
  withPalette,
  (Story: React.ComponentType, context: { globals?: { density?: unknown } }) => (
    <DensityDecorator density={context.globals?.density}>
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    </DensityDecorator>
  )
];
export const tags = ['autodocs'];

export const initialGlobals = {
  colorPalette: 'accent',
  backgrounds: {
    value: 'default'
  },
  density: 'default'
};
