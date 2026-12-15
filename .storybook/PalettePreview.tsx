import React, { useEffect, useMemo, useRef } from 'react';

import type { Decorator } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';

import { getPreviewPaletteTokens } from '../src/components/_storybook/ColorPalette/figmaPalette';
import { usePaletteTheme } from '../src/components/_storybook/ColorPalette/usePaletteTheme';

type PalettePreviewProps = {
  high: boolean;
  canvas: boolean;
  background: string;
  children: React.ReactNode;
};

const backgrounds: Record<string, string> = {
  default: 'var(--unique-background, #edeeef)',
  steel10: 'var(--steel-10)',
  mnemo10: 'var(--mnemo-10)'
};

const PalettePreview = ({ high, canvas, background, children }: PalettePreviewProps) => {
  const wrapper = useRef<HTMLDivElement>(null);
  const dark = usePaletteTheme();
  const variables = useMemo<Record<string, string>>(
    () => {
      const previewSurface = high && canvas && background !== 'default' ? backgrounds[background] : undefined;
      return {
        ...(high ? getPreviewPaletteTokens(dark) : {}),
        ...(previewSurface
          ? {
              '--unique-background': previewSurface,
              '--sb-example-surface': previewSurface,
              '--background-default': previewSurface
            }
          : {
              '--sb-example-surface': 'var(--unique-background)',
              '--background-default': 'var(--unique-background)'
            })
      };
    },
    [background, canvas, high, dark]
  );

  // Canvas overrides also reach Modal/Drawer portals. Docs stay scoped to each example.
  useEffect(() => {
    if (!canvas || !high) return;
    const root = document.documentElement;
    const previous = Object.keys(variables).map(key => [
      key,
      root.style.getPropertyValue(key),
      root.style.getPropertyPriority(key)
    ]);
    Object.entries(variables).forEach(([key, value]) => root.style.setProperty(key, value));
    return () =>
      previous.forEach(([key, value, priority]) => {
        if (value) root.style.setProperty(key, value, priority);
        else root.style.removeProperty(key);
      });
  }, [canvas, high, variables]);

  useEffect(() => {
    if (!canvas) return;
    const color = backgrounds[background];
    if (!color) return;
    const elements = [document.documentElement, document.body];
    const previous = elements.map(
      element =>
        [
          element,
          element.style.getPropertyValue('background-color'),
          element.style.getPropertyPriority('background-color')
        ] as const
    );
    elements.forEach(element => element.style.setProperty('background-color', color, 'important'));
    return () =>
      previous.forEach(([element, value, priority]) => {
        if (value) element.style.setProperty('background-color', value, priority);
        else element.style.removeProperty('background-color');
      });
  }, [background, canvas]);

  useEffect(() => {
    if (canvas || !wrapper.current) return;
    // The padded Docs canvas is an ancestor of the token scope, so it cannot
    // inherit the selected palette's background from the story wrapper.
    const surface = wrapper.current.closest<HTMLElement>('.docs-story');
    if (!surface) return;
    const previous = surface.style.getPropertyValue('background-color');
    const priority = surface.style.getPropertyPriority('background-color');
    const background = getComputedStyle(wrapper.current).getPropertyValue('--unique-background').trim();
    surface.style.setProperty('background-color', background, 'important');
    return () => {
      if (previous) surface.style.setProperty('background-color', previous, priority);
      else surface.style.removeProperty('background-color');
    };
  }, [canvas, variables, dark]);

  return (
    <div ref={wrapper} style={{ display: 'contents', ...variables }}>
      {children}
    </div>
  );
};

export const withPalette: Decorator = (Story, context) => {
  const [globals] = useGlobals();
  const { colorPalette, ...args } = context.args;
  return (
    <PalettePreview
      high={(globals.colorPalette ?? colorPalette) === 'high'}
      canvas={context.viewMode === 'story'}
      background={globals.backgrounds?.value ?? 'default'}
    >
      <Story args={args} />
    </PalettePreview>
  );
};
