import { ReactNode, RefObject, SyntheticEvent } from 'react';

export type TModalMobileVariant = 'center' | 'bottom-sheet';

export interface IModalProps {
  'isOpen': boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'onClose': (e?: SyntheticEvent) => void;
  'children': ReactNode;
  'isDraggable'?: boolean;
  'isResizable'?: boolean;
  /** Вариант отображения окна на узких экранах (< 600px). По умолчанию 'bottom-sheet'. */
  'mobileVariant'?: TModalMobileVariant;
  'onEscapeDown'?: () => void;
  'className'?: string;
  'disableBackdropClick'?: boolean;
  'disablePageScroll'?: boolean;
  /** Элемент начального фокуса внутри диалога (по умолчанию — первый фокусируемый элемент). */
  'initialFocusRef'?: RefObject<HTMLElement | null>;
}
