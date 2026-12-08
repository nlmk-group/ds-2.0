import { useEffect, useState } from 'react';

/** DS breakpoints: md=768, lg=992. Coarse pointers keep touch targets in landscape. */
export function useSelectViewport() {
  const [mode, setMode] = useState({ mobile: false, touch: false });
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mobile = window.matchMedia('(max-width: 767px)');
    const tablet = window.matchMedia('(max-width: 991px), (any-pointer: coarse)');
    if (!mobile || !tablet) return;
    const update = () => setMode({ mobile: mobile.matches, touch: tablet.matches });
    update();
    mobile.addEventListener('change', update);
    tablet.addEventListener('change', update);
    return () => {
      mobile.removeEventListener('change', update);
      tablet.removeEventListener('change', update);
    };
  }, []);
  return mode;
}
