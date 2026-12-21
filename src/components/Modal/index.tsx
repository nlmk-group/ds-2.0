import React, { FC, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';

import Button from '@components/Button';
import { EButtonSize } from '@components/Button/enums';
import IconCloseOutlined24 from '@components/Icon/IconsDirectory/System/CloseOutlined/24';
import { useSheetThemeColor, useSwipeToClose } from '@components/utils/OverlaySheet';
import { useDialogFocus } from '@components/utils/useDialogFocus';
import { FloatingFocusManager } from '@floating-ui/react';
import clsx from 'clsx';

import { IModalProps } from './types';

import styles from './Modal.module.scss';

let scrollLocks = 0;

/**
 * Компонент Modal для отображения модального окна.
 * @component
 * @param {Object} props - Свойства компонента Modal.
 * @param {boolean} props.isOpen - Состояние открытия/закрытия модального окна.
 * @param {() => void} props.onClose - Функция для закрытия модального окна.
 * @param {ReactNode} props.children - Содержимое модального окна.
 * @param {boolean} [props.isDraggable=false] - Возможность перетаскивания модального окна.
 * @param {boolean} [props.isResizable=false] - Возможность изменения размеров модального окна.
 * @param {() => void} [props.onEscapeDown] - Функция для обработки нажатия клавиши Escape.
 * @param {string} [props.className] - Дополнительные CSS классы для модального окна.
 * @param {boolean} [props.disableBackdropClick=false] - Отключает закрытие модального окна по клику вне его области.
 * @returns {ReactElement | null} Компонент Modal.
 */

const Modal: FC<IModalProps> = ({
  children,
  isOpen,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  onClose,
  onEscapeDown,
  isDraggable = false,
  isResizable = false,
  mobileVariant = 'bottom-sheet',
  disableBackdropClick = false,
  disablePageScroll = false,
  initialFocusRef,
  className
}) => {
  const {
    panel: modalRef,
    setPanel,
    context,
    opener,
    onFocusCapture
  } = useDialogFocus(isOpen, () => {
    onEscapeDown?.();
    onClose();
  });
  const dragHandleRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const isBottomSheet = mobileVariant === 'bottom-sheet';
  const isSwipeableSheet = isBottomSheet && !disableBackdropClick;

  const swipeHandlers = useSwipeToClose({
    isOpen,
    enabled: isSwipeableSheet,
    panelRef: modalRef,
    backdropRef,
    onClose,
    onlyMobile: true
  });
  const getSurfaceElement = useCallback(
    () => (modalRef.current?.firstElementChild as HTMLElement | null) ?? null,
    [modalRef]
  );
  useSheetThemeColor(isOpen && isBottomSheet, getSurfaceElement);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const panel = modalRef.current;
      if (!isDragging || !panel) return;
      const bounds = panel.getBoundingClientRect();
      const close = panel.lastElementChild!.getBoundingClientRect();
      const dx = Math.max(
        -bounds.left,
        Math.min(e.clientX - pointer.current.x, window.innerWidth - Math.max(bounds.right, close.right))
      );
      const dy = Math.max(
        -Math.min(bounds.top, close.top),
        Math.min(e.clientY - pointer.current.y, window.innerHeight - bounds.bottom)
      );
      panel.style.left = `${(parseFloat(panel.style.left) || 0) + dx}px`;
      panel.style.top = `${(parseFloat(panel.style.top) || 0) + dy}px`;
      pointer.current = { x: e.clientX, y: e.clientY };
    },
    [isDragging]
  );

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isDraggable || e.target !== dragHandleRef.current) return;
      setIsDragging(true);
      pointer.current = { x: e.clientX, y: e.clientY };
    },
    [isDraggable]
  );

  const handleBackdropClick = (e: SyntheticEvent) => {
    if (!disableBackdropClick) {
      onClose(e);
    }
  };

  useEffect(() => {
    if (!isOpen || !disablePageScroll) return;
    scrollLocks += 1;
    document.body.classList.add(styles['no-scroll']);

    return () => {
      scrollLocks -= 1;
      if (scrollLocks === 0) document.body.classList.remove(styles['no-scroll']);
    };
  }, [isOpen, disablePageScroll]);

  useEffect(() => {
    if (!isOpen || !isBottomSheet || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(max-width: 599px)');
    const resetOffset = () => {
      if (media.matches && modalRef.current) {
        modalRef.current.style.left = '';
        modalRef.current.style.top = '';
      }
    };
    resetOffset();
    media.addEventListener('change', resetOffset);
    return () => media.removeEventListener('change', resetOffset);
  }, [isOpen, isBottomSheet]);

  useEffect(() => {
    if (!isOpen) return;
    if (isDraggable) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isOpen, isDraggable, handleMouseMove, handleMouseUp]);

  if (!isOpen) return null;

  const modalClasses = clsx(
    styles.modal,
    {
      [styles.resizable]: isResizable,
      [styles.topPadding]: !isDraggable
    },
    className
  );
  const dragHandleClasses = clsx(styles.dragHandle, {
    [styles.draggable]: isDraggable
  });

  return (
    <>
      <div
        ref={backdropRef}
        className={clsx(styles.backdrop, isBottomSheet && styles.bottomSheetBackdrop)}
        onClick={handleBackdropClick}
        data-ui-modal-backdrop
      />
      <div
        className={clsx(styles.modalWrapper, isBottomSheet && styles.bottomSheet, isSwipeableSheet && styles.swipeable)}
        data-ui-modal
        data-mobile-variant={mobileVariant}
      >
        <FloatingFocusManager context={context} returnFocus={opener} restoreFocus initialFocus={initialFocusRef}>
          <div
            role="dialog"
            tabIndex={-1}
            aria-modal="true"
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            className={styles.modalInner}
            ref={setPanel}
            onFocusCapture={onFocusCapture}
            onMouseDown={handleMouseDown}
            {...swipeHandlers}
          >
            <div className={modalClasses}>
              {isDraggable && <div ref={dragHandleRef} className={dragHandleClasses} />}
              {children}
            </div>
            <Button
              type="button"
              iconButton={<IconCloseOutlined24 htmlColor="var(--unique-white)" />}
              color="ghost"
              variant="secondary"
              className={styles.modalClose}
              aria-label="Закрыть окно"
              onClick={e => onClose(e)}
              size={EButtonSize.s}
              data-ui-modal-button
            />
          </div>
        </FloatingFocusManager>
      </div>
    </>
  );
};

export { Modal };
export default Modal;
