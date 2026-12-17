import React from 'react';

import { useThemeSwitcher } from '@components/Theme/hooks';
import ThemeSwitcher from '@components/ThemeSwitcher';
import { act, fireEvent, render, renderHook } from '@testing-library/react';
import { readFileSync } from 'node:fs';

import { Themes } from '../types';

describe('useThemeSwitcher', () => {
  // Мокаем глобальные объекты, которые используются в хуке
  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();
  });

  test('should initialize with light theme by default', () => {
    const { result } = renderHook(() => useThemeSwitcher());
    expect(result.current.theme).toBe(Themes.LIGHT);
  });

  test('should initialize with theme from sessionStorage', () => {
    sessionStorage.setItem('theme', Themes.DARK);
    const { result } = renderHook(() => useThemeSwitcher());
    expect(result.current.theme).toBe(Themes.DARK);
  });

  test('should initialize with custom theme if provided', () => {
    const { result } = renderHook(() => useThemeSwitcher(Themes.DARK));
    expect(result.current.theme).toBe(Themes.DARK);
  });

  test('should prioritize customTheme over sessionStorage', () => {
    sessionStorage.setItem('theme', Themes.DARK);
    const { result } = renderHook(() => useThemeSwitcher(Themes.LIGHT));
    expect(result.current.theme).toBe(Themes.LIGHT);
  });

  test('should toggle theme', () => {
    const { result } = renderHook(() => useThemeSwitcher());
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe(Themes.DARK);
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe(Themes.LIGHT);
  });

  test('should set theme in sessionStorage', () => {
    const { result } = renderHook(() => useThemeSwitcher());
    act(() => {
      result.current.toggleTheme();
    });
    expect(sessionStorage.getItem('theme')).toBe(Themes.DARK);
  });

  test('should persist theme after toggle and re-initialization', () => {
    const { result: firstRender } = renderHook(() => useThemeSwitcher());

    act(() => {
      firstRender.current.toggleTheme();
    });
    expect(firstRender.current.theme).toBe(Themes.DARK);

    const { result: secondRender } = renderHook(() => useThemeSwitcher());

    expect(secondRender.current.theme).toBe(Themes.DARK);
  });
});

test('local preference survives remount and can return to system mode', () => {
  localStorage.clear();
  const first = renderHook(() => useThemeSwitcher(undefined, 'local'));
  act(() => first.result.current.toggleTheme());
  first.unmount();
  const second = renderHook(() => useThemeSwitcher(undefined, 'local'));
  expect(second.result.current.theme).toBe(Themes.DARK);
  act(() => second.result.current.resetToSystem());
  expect(localStorage.getItem('theme')).toBeNull();
  expect(second.result.current.isSystem).toBe(true);
  expect(second.result.current.theme).toBe(Themes.LIGHT);
});

test('ThemeSwitcher меняет акцентную палитру на html и внутри приложения без Storybook', () => {
  sessionStorage.clear();
  const root = document.documentElement;
  const css = document.createElement('style');
  css.textContent = readFileSync('public/css/tokens/accent-tokens.css', 'utf8');
  document.head.appendChild(css);
  const app = document.createElement('div');
  app.className = 'accent-palette';
  document.body.appendChild(app);
  const view = render(<ThemeSwitcher />);
  const toggle = view.getByRole('checkbox', { name: 'Тёмная тема' });
  const color = (element: HTMLElement) =>
    getComputedStyle(element).getPropertyValue('--ds-accent-button-brand-secondary-background').trim();
  try {
    expect(color(root)).toBe('');
    expect(color(app)).toBe('#AAC6F6');
    fireEvent.click(toggle);
    expect(root).toHaveAttribute('data-ds-theme', 'dark');
    expect(root).not.toHaveAttribute('data-theme');
    expect(color(root)).toBe('');
    expect(color(app)).toBe('#283D61');
    root.classList.add('accent-palette');
    expect(color(root)).toBe('#283D61');
    fireEvent.click(toggle);
    expect(root).not.toHaveAttribute('data-ds-theme');
    expect(color(root)).toBe('#AAC6F6');
    expect(color(app)).toBe('#AAC6F6');
  } finally {
    view.unmount();
    root.classList.remove('accent-palette');
    css.remove();
    app.remove();
    sessionStorage.clear();
  }
});

test('тёмная тема действует до отключения последнего хука и не перезаписывает data-theme приложений', () => {
  const root = document.documentElement;
  root.dataset.theme = 'mes-theme-dark';
  try {
    const first = renderHook(() => useThemeSwitcher(Themes.DARK));
    const second = renderHook(() => useThemeSwitcher(Themes.DARK));
    expect(document.querySelectorAll('style#dark')).toHaveLength(1);
    expect(root.dataset.dsTheme).toBe('dark');
    expect(root.dataset.theme).toBe('mes-theme-dark');
    first.unmount();
    expect(root.dataset.dsTheme).toBe('dark');
    expect(root.dataset.theme).toBe('mes-theme-dark');
    second.unmount();
    expect(root.dataset.dsTheme).toBeUndefined();
    expect(root.dataset.theme).toBe('mes-theme-dark');
    expect(document.querySelector('style#dark')).toBeNull();
  } finally {
    delete root.dataset.theme;
    delete root.dataset.dsTheme;
  }
});
