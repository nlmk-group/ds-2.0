import { useEffect, useState } from 'react';

import { TOverlayPresentation } from './types';

const MOBILE_SHEET_MEDIA_QUERY = '(max-width: 599px)';

export const useIsSheetPresentation = (presentation: TOverlayPresentation = 'popover'): boolean => {
  const [isNarrow, setIsNarrow] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(MOBILE_SHEET_MEDIA_QUERY).matches
      : false
  );

  useEffect(() => {
    if (presentation !== 'auto' || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const media = window.matchMedia(MOBILE_SHEET_MEDIA_QUERY);
    const sync = () => setIsNarrow(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [presentation]);

  if (presentation === 'sheet') return true;
  if (presentation === 'auto') return isNarrow;
  return false;
};
