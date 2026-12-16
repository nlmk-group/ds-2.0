import React, { useLayoutEffect } from 'react';

import type { Decorator } from '@storybook/react-vite';

interface IPalettePreviewProps {
  canvasElement: HTMLElement;
  standalone: boolean;
  accent: boolean;
  background?: string;
  children: React.ReactNode;
}

const paletteClass = 'accent-palette';

export const PalettePreview = ({ canvasElement, standalone, accent, background, children }: IPalettePreviewProps) => {
  useLayoutEffect(() => {
    if (!accent) return;
    // В Canvas включаем и порталы. В Docs ограничиваем палитру областью одного примера.
    const scope = standalone
      ? canvasElement.ownerDocument.documentElement
      : (canvasElement.closest('.docs-story') ?? canvasElement);
    if (scope.classList.contains(paletteClass)) return;
    scope.classList.add(paletteClass);
    return () => scope.classList.remove(paletteClass);
  }, [canvasElement, standalone, accent]);

  useLayoutEffect(() => {
    if (!standalone) return;
    const root = canvasElement.ownerDocument.documentElement;
    const previous = root.dataset.sbSurface;
    root.dataset.sbSurface = background ?? 'default';
    return () => {
      if (previous === undefined) delete root.dataset.sbSurface;
      else root.dataset.sbSurface = previous;
    };
  }, [canvasElement, standalone, background]);

  // Прямые дети #storybook-root получают ограничения ширины на мобильных экранах.
  return <>{children}</>;
};

export const withPalette: Decorator = (Story, { canvasElement, viewMode, globals, args }) => (
  <PalettePreview
    canvasElement={canvasElement}
    standalone={viewMode === 'story'}
    accent={(globals.colorPalette ?? args.colorPalette) === 'accent'}
    background={globals.backgrounds?.value}
  >
    <Story />
  </PalettePreview>
);
