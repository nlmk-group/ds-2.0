import React from 'react';

import '@testing-library/jest-dom';
import { render } from '@testing-library/react';

import { PalettePreview } from './PalettePreview';

const renderExample = (canvas: HTMLElement, high: boolean, mode: 'docs' | 'story') => (
  <PalettePreview canvasElement={canvas} standalone={mode === 'story'} high={high} background="steel10">
    <button>Сохранить</button>
  </PalettePreview>
);

test('история остаётся прямым ребёнком корня, палитра доступна порталам и снимается при переключении', () => {
  const root = document.documentElement;
  const canvas = document.createElement('div');
  canvas.id = 'storybook-root';
  document.body.append(canvas);
  const view = render(renderExample(canvas, true, 'story'), { container: canvas });
  expect(canvas.firstElementChild).toBe(view.getByRole('button'));
  expect(root).toHaveClass('high-contrast-palette');
  expect(root).toHaveAttribute('data-sb-surface', 'steel10');
  expect(root.style.length).toBe(0);
  view.rerender(renderExample(canvas, false, 'story'));
  expect(root).not.toHaveClass('high-contrast-palette');
  expect(canvas.firstElementChild).toBe(view.getByRole('button'));
  view.unmount();
  expect(root).not.toHaveAttribute('data-sb-surface');
});

test('в Docs класс получает только контейнер примера', () => {
  const surface = document.createElement('div');
  surface.className = 'docs-story';
  const canvas = surface.appendChild(document.createElement('div'));
  document.body.append(surface);
  const view = render(renderExample(canvas, true, 'docs'), { container: canvas });
  expect(surface).toHaveClass('high-contrast-palette');
  expect(document.documentElement).not.toHaveClass('high-contrast-palette');
  expect(canvas.firstElementChild).toBe(view.getByRole('button'));
  expect(surface.style.length).toBe(0);
  view.unmount();
  expect(surface).not.toHaveClass('high-contrast-palette');
  surface.remove();
});
