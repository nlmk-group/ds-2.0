import React, { useLayoutEffect } from 'react';

import type { Decorator } from '@storybook/react-vite';

interface IPalettePreviewProps {
  accent: boolean;
  background?: string;
  children: React.ReactNode;
}

export const PalettePreview = ({ accent, background, children }: IPalettePreviewProps) => {
  useLayoutEffect(() => {
    // Палитра принадлежит всему iframe, в том числе экрану загрузки между двумя историями.
    document.documentElement.classList.toggle('accent-palette', accent);
  }, [accent]);

  useLayoutEffect(() => {
    if (!background) return;
    const root = document.documentElement;
    root.dataset.sbSurface = background;
    return () => {
      delete root.dataset.sbSurface;
    };
  }, [background]);

  // Прямые дети #storybook-root получают ограничения ширины на мобильных экранах.
  return <>{children}</>;
};

// В Docs классом управляет общий контейнер страницы, включая примеры и порталы.
export const withPalette: Decorator = (Story, { viewMode, globals }) =>
  viewMode === 'story' ? (
    <PalettePreview accent={globals.colorPalette !== 'default'} background={globals.backgrounds?.value ?? 'default'}>
      <Story />
    </PalettePreview>
  ) : (
    <Story />
  );
