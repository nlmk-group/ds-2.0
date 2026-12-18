export const COLLAPSE_TEXTS = {
  ru: {
    back: 'Назад',
    collapse: 'Свернуть',
    expand: 'Развернуть'
  },
  en: {
    back: 'Back',
    collapse: 'Collapse',
    expand: 'Expand'
  }
} as const;

/**
 * Брейкпоинт (px), ниже которого Sidebar переключается в адаптивный режим.
 * Значение и семантика «строго меньше» повторяют $bp-md и миксин down()
 * из src/components/_adaptive.scss.
 */
export const SIDEBAR_ADAPTIVE_BREAKPOINT = 768;

// Минимальная ширина для одновременного показа меню и подменю.
export const SIDEBAR_TWO_PANEL_WIDTH = 240 + 363;
