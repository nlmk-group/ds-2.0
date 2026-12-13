import React from 'react';

import {
  DensityProvider,
  Dropdown,
  DropdownMenuItem,
  EDensity,
  isDensity,
  MultiSelect,
  OptionItem,
  resolvePortalDensity,
  SimpleSelect,
  useDensity,
  useDensityContext
} from '@components/index';
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';

describe('src/components/Density', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-density');
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  test('isDensity validates allowed density modes', () => {
    expect(isDensity('default')).toBe(true);
    expect(isDensity('touch')).toBe(true);
    expect(isDensity('auto')).toBe(true);
    expect(isDensity('large')).toBe(false);
    expect(isDensity(null)).toBe(false);
    expect(isDensity(undefined)).toBe(false);
  });

  test('DensityProvider sets data-density attribute and provides context value', () => {
    const Reader = () => {
      const density = useDensityContext();
      return <span data-testid="density-value">{density ?? 'none'}</span>;
    };

    const { container } = render(
      <DensityProvider density={EDensity.touch}>
        <Reader />
      </DensityProvider>
    );

    const wrapper = container.querySelector('[data-density="touch"]');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper).toHaveStyle({ display: 'contents' });
    expect(screen.getByTestId('density-value')).toHaveTextContent('touch');
  });

  test('DensityProvider supports bidirectional nesting', () => {
    const Reader = ({ id }: { id: string }) => <span data-testid={id}>{useDensityContext() ?? 'none'}</span>;

    render(
      <DensityProvider density="touch">
        <Reader id="outer" />
        <DensityProvider density="default">
          <Reader id="inner" />
          <DensityProvider density="auto">
            <Reader id="deep" />
          </DensityProvider>
        </DensityProvider>
      </DensityProvider>
    );

    expect(screen.getByTestId('outer')).toHaveTextContent('touch');
    expect(screen.getByTestId('inner')).toHaveTextContent('default');
    expect(screen.getByTestId('deep')).toHaveTextContent('auto');
  });

  test('useDensity sets data-density on documentElement and restores previous value on unmount', () => {
    document.documentElement.setAttribute('data-density', 'auto');

    const { result, unmount } = renderHook(() => useDensity({ defaultDensity: 'touch' }));
    expect(result.current.density).toBe('touch');
    expect(document.documentElement.dataset.density).toBe('touch');

    act(() => {
      result.current.toggleDensity();
    });
    expect(result.current.density).toBe('default');
    expect(document.documentElement.dataset.density).toBe('default');

    act(() => {
      result.current.setDensity('auto');
    });
    expect(result.current.density).toBe('auto');
    expect(document.documentElement.dataset.density).toBe('auto');

    unmount();
    expect(document.documentElement.getAttribute('data-density')).toBe('auto');
  });

  test('useDensity persists preference in storage and resets cleanly', () => {
    window.localStorage.setItem('ds-density', 'touch');

    const { result, unmount } = renderHook(() => useDensity({ defaultDensity: 'default', storage: 'local' }));
    expect(result.current.density).toBe('touch');
    expect(document.documentElement.dataset.density).toBe('touch');

    act(() => {
      result.current.resetDensity();
    });
    expect(result.current.density).toBe('default');
    expect(window.localStorage.getItem('ds-density')).toBeNull();

    act(() => {
      result.current.setDensity('auto');
    });
    expect(window.localStorage.getItem('ds-density')).toBe('auto');

    unmount();
    expect(document.documentElement.getAttribute('data-density')).toBeNull();
  });

  test('resolvePortalDensity resolves local container attribute and ignores documentElement', () => {
    document.documentElement.setAttribute('data-density', 'touch');
    const plain = document.createElement('div');
    document.body.appendChild(plain);
    expect(resolvePortalDensity(undefined, plain)).toBeUndefined();
    expect(resolvePortalDensity('default', plain)).toBe('default');

    const scoped = document.createElement('section');
    scoped.setAttribute('data-density', 'touch');
    const child = document.createElement('input');
    scoped.appendChild(child);
    document.body.appendChild(scoped);
    expect(resolvePortalDensity(undefined, child)).toBe('touch');
    expect(resolvePortalDensity('default', child)).toBe('touch');

    plain.remove();
    scoped.remove();
  });

  test('SimpleSelect propagates local DensityProvider density into portal menu', async () => {
    render(
      <DensityProvider density="touch">
        <SimpleSelect value="" onChange={jest.fn()} withPortal>
          <OptionItem value="a" label="Вариант A" />
        </SimpleSelect>
      </DensityProvider>
    );

    fireEvent.focus(screen.getByRole('textbox'));

    await waitFor(() => {
      const options = document.querySelector('[data-ui-select-options]');
      expect(options).toHaveAttribute('data-density', 'touch');
    });
  });

  test('MultiSelect propagates local data-density attribute into portal menu', async () => {
    render(
      <div data-density="touch">
        <MultiSelect value={[]} onChange={jest.fn()} withPortal>
          <OptionItem value="a" label="Вариант A" />
        </MultiSelect>
      </div>
    );

    fireEvent.focus(screen.getByRole('textbox'));

    await waitFor(() => {
      const options = document.querySelector('[data-ui-multi-select-options]');
      expect(options).toHaveAttribute('data-density', 'touch');
    });
  });

  test('Dropdown propagates local DensityProvider density into portal menu', async () => {
    render(
      <DensityProvider density="touch">
        <Dropdown buttonChildren="Меню" withPortal>
          <DropdownMenuItem value="a">Пункт A</DropdownMenuItem>
        </Dropdown>
      </DensityProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Меню' }));

    await waitFor(() => {
      const menu = document.querySelector('[data-ui-dropdown-menu-portal]');
      expect(menu).toHaveAttribute('data-density', 'touch');
    });
  });
});
