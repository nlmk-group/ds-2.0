import type { ViewportMap } from 'storybook/viewport';

/** Preview presets, not component breakpoints. Keep responsive rules in the DS. */
export const devices = {
  desktop: { name: 'Desktop', styles: { width: '1280px', height: '100%' }, type: 'desktop' },
  tablet: { name: 'Tablet', styles: { width: '768px', height: '100%' }, type: 'tablet' },
  mobile: { name: 'Mobile', styles: { width: '375px', height: '100%' }, type: 'mobile' }
} satisfies ViewportMap;

export const defaultDevice = 'desktop';
