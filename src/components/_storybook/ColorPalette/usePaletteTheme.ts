import { useSyncExternalStore } from 'react';

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const getTheme = () => document.documentElement.dataset.theme === 'dark-theme';

export const usePaletteTheme = () => useSyncExternalStore(subscribe, getTheme, () => false);
