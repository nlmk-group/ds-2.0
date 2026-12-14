import { useEffect } from 'react';

const MOBILE_MEDIA_QUERY = '(max-width: 599px)';

/**
 * Синхронизирует `meta[name="theme-color"]` с фоном открытой нижней шторки на мобильном экране,
 * чтобы iOS Safari окрашивал нижнюю область под тулбаром в тон шторки без резкого шва.
 */
export function useSheetThemeColor(isOpen: boolean, getSurfaceElement: () => HTMLElement | null): void {
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined' || typeof document === 'undefined') return;
    if (typeof window.matchMedia !== 'function') return;

    const media = window.matchMedia(MOBILE_MEDIA_QUERY);
    let meta: HTMLMetaElement | null = null;
    let observer: MutationObserver | null = null;

    const cleanup = () => {
      observer?.disconnect();
      observer = null;
      meta?.remove();
      meta = null;
    };

    const updateColor = () => {
      const surface = getSurfaceElement();
      if (!surface || !meta) return;
      const bg = getComputedStyle(surface).backgroundColor;
      if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
        meta.content = bg;
      }
    };

    const sync = () => {
      if (!media.matches) {
        cleanup();
        return;
      }
      if (!meta) {
        const previous = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
        meta = document.createElement('meta');
        meta.name = 'theme-color';
        // Safari берёт первый тег meta[name="theme-color"] в <head>
        document.head.insertBefore(meta, previous || document.head.firstChild);
      }
      updateColor();
      if (!observer && typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(updateColor);
        const options: MutationObserverInit = { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] };
        observer.observe(document.documentElement, options);
        if (document.body) observer.observe(document.body, options);
      }
    };

    sync();
    media.addEventListener?.('change', sync);

    return () => {
      media.removeEventListener?.('change', sync);
      cleanup();
    };
  }, [isOpen, getSurfaceElement]);
}
