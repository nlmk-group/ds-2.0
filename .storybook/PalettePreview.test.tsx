import React from 'react';

import '@testing-library/jest-dom';
import { render } from '@testing-library/react';

import { PalettePreview } from './PalettePreview';

test.each(['story', 'docs'])('в режиме %s палитра применяется ко всей странице и порталам', mode => {
  const root = document.documentElement;
  const canvas = document.createElement('div');
  document.body.append(canvas);
  const content = (accent: boolean) => (
    <PalettePreview accent={accent} background={mode === 'story' ? 'steel10' : undefined}>
      <button>Сохранить</button>
    </PalettePreview>
  );
  const view = render(content(true), { container: canvas });
  expect(canvas.firstElementChild).toBe(view.getByRole('button'));
  expect(root).toHaveClass('accent-palette');
  if (mode === 'story') expect(root).toHaveAttribute('data-sb-surface', 'steel10');
  else expect(root).not.toHaveAttribute('data-sb-surface');
  view.rerender(content(false));
  expect(root).not.toHaveClass('accent-palette');
  view.rerender(content(true));
  view.unmount();
  expect(root).toHaveClass('accent-palette');
  expect(root).not.toHaveAttribute('data-sb-surface');
  root.classList.remove('accent-palette');
  canvas.remove();
});
