import React, { FC, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';

import { EButtonSize } from '@components/Button/enums';
import IconCloseOutlined24 from '@components/Icon/IconsDirectory/System/CloseOutlined/24';
import { Button } from '@components/index';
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
  const pointer = useRef({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const swipe = useRef<
    { id: number; start: number; offset: number; last: number; time: number; velocity: number } | undefined
  >(undefined);
  const stopSettling = useRef<(() => void) | undefined>(undefined);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => stopSettling.current?.(), [isOpen]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      mobileVariant !== 'bottom-sheet' ||
      !isDraggable ||
      !event.isPrimary ||
      event.button !== 0 ||
      !window.matchMedia('(max-width: 600px)').matches
    )
      return;
    if (
      (event.target as HTMLElement).closest(
        'button, input, textarea, select, a, [contenteditable="true"], [role="button"], [data-no-drag]'
      )
    )
      return;
    const panel = modalRef.current;
    if (!panel) return;
    const offset = new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42;
    stopSettling.current?.();
    panel.style.transition = 'none';
    if (backdropRef.current) backdropRef.current.style.transition = 'none';
    panel.style.transform = `translateY(${offset}px)`;
    swipe.current = {
      id: event.pointerId,
      start: event.clientY - offset,
      offset,
      last: event.clientY,
      time: event.timeStamp,
      velocity: 0
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = swipe.current;
    const panel = modalRef.current;
    if (!gesture || gesture.id !== event.pointerId || !panel) return;
    const delta = event.clientY - gesture.start;
    gesture.offset = delta < 0 ? delta * 0.2 : delta;
    gesture.velocity = (event.clientY - gesture.last) / Math.max(1, event.timeStamp - gesture.time);
    gesture.last = event.clientY;
    gesture.time = event.timeStamp;
    panel.style.transform = `translateY(${gesture.offset}px)`;
    if (backdropRef.current)
      backdropRef.current.style.opacity = `${0.6 * (1 - Math.min(1, Math.max(0, gesture.offset) / panel.offsetHeight))}`;
  };

  const finishSwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = swipe.current;
    const panel = modalRef.current;
    if (!gesture || gesture.id !== event.pointerId || !panel) return;
    swipe.current = undefined;
    const dismiss =
      event.type !== 'pointercancel' &&
      (gesture.offset > panel.offsetHeight * 0.4 ||
        (gesture.offset > 20 && gesture.velocity > 0.5 && event.timeStamp - gesture.time < 100));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup = () => {
      panel.removeEventListener('transitionend', done);
      stopSettling.current = undefined;
    };
    const done = (e: TransitionEvent) => {
      if (e.target !== panel || e.propertyName !== 'transform') return;
      cleanup();
      if (dismiss) onClose();
    };
    stopSettling.current = cleanup;
    if (dismiss && reduced) {
      cleanup();
      onClose();
      return;
    }
    panel.addEventListener('transitionend', done);
    panel.style.transition = `transform ${reduced ? 1 : 200}ms cubic-bezier(0.32, 0.72, 0, 1)`;
    panel.style.transform = `translateY(${dismiss ? window.innerHeight : 0}px)`;
    if (backdropRef.current) {
      backdropRef.current.style.transition = `opacity ${reduced ? 1 : 200}ms ease-out`;
      backdropRef.current.style.opacity = dismiss ? '0' : '0.6';
    }
  };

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
      if (window.matchMedia('(max-width: 600px)').matches) return;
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
    if (!isOpen || mobileVariant !== 'bottom-sheet' || !window.matchMedia('(max-width: 600px)').matches) return;
    const panel = modalRef.current?.firstElementChild;
    if (!panel) return;
    const previous = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    const updateColor = () => {
      meta.content = getComputedStyle(panel).backgroundColor;
    };
    updateColor();
    // Safari uses the first matching theme-color entry.
    document.head.insertBefore(meta, previous || document.head.firstChild);
    // A theme can change while either a Modal or a SelectSheet is open.
    const observer = new MutationObserver(updateColor);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    return () => {
      observer.disconnect();
      meta.remove();
    };
  }, [isOpen, mobileVariant]);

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
      <div ref={backdropRef} className={styles.backdrop} onClick={handleBackdropClick} data-ui-modal-backdrop />
      <div
        className={clsx(styles.modalWrapper, {
          [styles.centered]: mobileVariant === 'center',
          [styles.swipeable]: isDraggable && mobileVariant === 'bottom-sheet'
        })}
        data-ui-modal
        data-mobile-variant={mobileVariant}
      >
        <FloatingFocusManager
          context={context}
          returnFocus={opener}
          restoreFocus
          initialFocus={initialFocusRef ?? modalRef}
        >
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
          >
            <div
              className={modalClasses}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishSwipe}
              onPointerCancel={finishSwipe}
            >
              <div ref={dragHandleRef} className={dragHandleClasses} />
              {children}
            </div>
            <Button
              type="button"
              iconButton={<IconCloseOutlined24 htmlColor="var(--steel-60)" />}
              color="ghost"
              variant="secondary"
              className={styles.modalClose}
              aria-label="Закрыть окно"
              onClick={e => onClose(e)}
              size={EButtonSize.xs}
              data-ui-modal-button
            />
          </div>
        </FloatingFocusManager>
      </div>
    </>
  );
};

export default Modal;
