import React, { useLayoutEffect } from 'react';

import type { Decorator } from '@storybook/react-vite';

// Хук useThemeSwitcher управляет темой внутри истории независимо от верхнего переключателя Storybook.
export const withIndependentTheme: Decorator = Story => {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const stylesheet = document.querySelector<HTMLLinkElement>('link[href$="/dark-theme-storybook.css"]');
    const disabled = stylesheet?.disabled ?? false;
    if (stylesheet) {
      stylesheet.disabled = true;
    }

    // Убираем data-theme, который ставит sb-theme-switcher, чтобы тёмная тема Storybook
    // не включала [data-theme="dark-theme"].accent-palette поверх светлого состояния истории.
    let restoredTheme = root.getAttribute('data-theme');
    if (restoredTheme !== null) {
      root.removeAttribute('data-theme');
    }

    const observer = new MutationObserver(() => {
      const next = root.getAttribute('data-theme');
      if (next === null) return;
      restoredTheme = next;
      root.removeAttribute('data-theme');
    });
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      observer.disconnect();
      if (stylesheet) {
        stylesheet.disabled = disabled;
      }
      if (restoredTheme !== null) {
        root.setAttribute('data-theme', restoredTheme);
      }
    };
  }, []);

  return <Story />;
};
