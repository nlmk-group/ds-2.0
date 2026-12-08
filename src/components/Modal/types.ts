import { ReactNode, RefObject, SyntheticEvent } from 'react';

export interface IModalProps {
  'isOpen': boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'onClose': (e?: SyntheticEvent) => void;
  'children': ReactNode;
  'isDraggable'?: boolean;
  'isResizable'?: boolean;
  /** Мобильное представление до 600px. По умолчанию bottom-sheet; на desktop не влияет. */
  'mobileVariant'?: 'center' | 'bottom-sheet';
  'onEscapeDown'?: () => void;
  'className'?: string;
  'disableBackdropClick'?: boolean;
  'disablePageScroll'?: boolean;
  /** Элемент начального фокуса внутри диалога. По умолчанию сам диалог. */
  'initialFocusRef'?: RefObject<HTMLElement | null>;
}
