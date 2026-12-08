import { FC, ReactNode, RefObject } from 'react';

/**
 * Интерфейс свойств компонента Modal.
 */
export interface IModalProps {
  /** Состояние открытия/закрытия модального окна */
  isOpen: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** Функция для закрытия модального окна */
  onClose: () => void;
  /** Содержимое модального окна */
  children: ReactNode;
  /** Возможность перетаскивания модального окна */
  isDraggable?: boolean;
  /** Возможность изменения размеров модального окна */
  isResizable?: boolean;
  /** Мобильное представление до 600px. По умолчанию bottom-sheet; на desktop не влияет. */
  mobileVariant?: 'center' | 'bottom-sheet';
  /** Функция для обработки нажатия клавиши Escape */
  onEscapeDown?: () => void;
  /** Дополнительные CSS классы для модального окна */
  className?: string;
  /** Отключает закрытие модального окна по клику вне его области */
  disableBackdropClick?: boolean;
  /** Элемент начального фокуса внутри диалога. По умолчанию сам диалог. */
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Компонент Modal для отображения модального окна.
 */
declare const Modal: FC<IModalProps>;

export default Modal;
