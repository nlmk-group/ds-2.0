import React, { RefObject, useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'button, input, textarea, select, a, [contenteditable="true"], [role="button"], [data-no-drag]';

export interface IUseSwipeToCloseOptions {
  isOpen: boolean;
  enabled: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  backdropRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onlyMobile?: boolean;
}

export const useSwipeToClose = ({
  isOpen,
  enabled,
  panelRef,
  backdropRef,
  onClose,
  onlyMobile = false
}: IUseSwipeToCloseOptions) => {
  const swipe = useRef<
    { id: number; start: number; offset: number; last: number; time: number; velocity: number } | undefined
  >(undefined);
  const stopSettling = useRef<(() => void) | undefined>(undefined);

  useEffect(() => () => stopSettling.current?.(), [isOpen]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.isPrimary === false || event.button !== 0 || typeof window === 'undefined') {
      return;
    }
    if (onlyMobile && !window.matchMedia?.('(max-width: 599px)').matches) {
      return;
    }
    if ((event.target as HTMLElement).closest(INTERACTIVE_SELECTOR)) {
      return;
    }
    const panel = panelRef.current;
    if (!panel) return;

    const pointerId = event.pointerId ?? 0;
    const offset =
      typeof DOMMatrixReadOnly !== 'undefined' ? new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42 : 0;
    stopSettling.current?.();
    panel.style.transition = 'none';
    if (backdropRef.current) backdropRef.current.style.transition = 'none';
    panel.style.transform = `translateY(${offset}px)`;
    swipe.current = {
      id: pointerId,
      start: event.clientY - offset,
      offset,
      last: event.clientY,
      time: event.timeStamp,
      velocity: 0
    };
    event.currentTarget.setPointerCapture?.(pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = swipe.current;
    const panel = panelRef.current;
    const pointerId = event.pointerId ?? 0;
    if (!gesture || gesture.id !== pointerId || !panel) return;
    const delta = event.clientY - gesture.start;
    gesture.offset = delta < 0 ? delta * 0.2 : delta;
    gesture.velocity = (event.clientY - gesture.last) / Math.max(1, event.timeStamp - gesture.time);
    gesture.last = event.clientY;
    gesture.time = event.timeStamp;
    panel.style.transform = `translateY(${gesture.offset}px)`;
    if (backdropRef.current && panel.offsetHeight > 0) {
      backdropRef.current.style.opacity = `${0.6 * (1 - Math.min(1, Math.max(0, gesture.offset) / panel.offsetHeight))}`;
    }
  };

  const finishSwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = swipe.current;
    const panel = panelRef.current;
    const pointerId = event.pointerId ?? 0;
    if (!gesture || gesture.id !== pointerId || !panel) return;
    swipe.current = undefined;
    const dismiss = gesture.offset > Math.min(120, Math.max(panel.offsetHeight * 0.3, 60)) || gesture.velocity > 0.5;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const duration = reducedMotion ? 0 : 200;

    if (duration === 0) {
      panel.style.transition = '';
      if (backdropRef.current) backdropRef.current.style.transition = '';
      if (dismiss) {
        onClose();
        return;
      }
      panel.style.transform = '';
      if (backdropRef.current) backdropRef.current.style.opacity = '';
      return;
    }

    panel.style.transition = `transform ${duration}ms cubic-bezier(0, 0, 0.2, 1)`;
    if (backdropRef.current) backdropRef.current.style.transition = `opacity ${duration}ms ease-out`;

    if (dismiss) {
      panel.style.transform = `translateY(${panel.offsetHeight || 300}px)`;
      if (backdropRef.current) backdropRef.current.style.opacity = '0';
      const timer = window.setTimeout(() => onClose(), duration);
      stopSettling.current = () => window.clearTimeout(timer);
      return;
    }

    panel.style.transform = '';
    if (backdropRef.current) backdropRef.current.style.opacity = '';
    const timer = window.setTimeout(() => {
      panel.style.transition = '';
      if (backdropRef.current) backdropRef.current.style.transition = '';
    }, duration);
    stopSettling.current = () => window.clearTimeout(timer);
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: finishSwipe,
    onPointerCancel: finishSwipe
  };
};
