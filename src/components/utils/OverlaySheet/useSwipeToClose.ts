import React, { RefObject, useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'button, input, textarea, select, a, label, summary, [contenteditable="true"], [role="button"], [role="tab"], [role="option"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"], [data-no-drag]';
const DRAG_THRESHOLD_PX = 8;

const hasScrolledAncestor = (target: EventTarget | null, boundary: HTMLElement): boolean => {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== boundary) {
    if (node.scrollTop > 0 && node.scrollHeight > node.clientHeight) {
      return true;
    }
    node = node.parentElement;
  }
  return boundary.scrollTop > 0 && boundary.scrollHeight > boundary.clientHeight;
};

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
    | {
        id: number;
        target: HTMLDivElement;
        startX: number;
        startY: number;
        start: number;
        offset: number;
        last: number;
        time: number;
        velocity: number;
        active: boolean;
      }
    | undefined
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
    if (!panel || hasScrolledAncestor(event.target, panel)) return;

    const pointerId = event.pointerId ?? 0;
    swipe.current = {
      id: pointerId,
      target: event.currentTarget,
      startX: event.clientX,
      startY: event.clientY,
      start: event.clientY,
      offset: 0,
      last: event.clientY,
      time: event.timeStamp,
      velocity: 0,
      active: false
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const gesture = swipe.current;
    const panel = panelRef.current;
    const pointerId = event.pointerId ?? 0;
    if (!gesture || gesture.id !== pointerId || !panel) return;

    if (!gesture.active) {
      const dx = event.clientX - gesture.startX;
      const dy = event.clientY - gesture.startY;
      if (dy <= DRAG_THRESHOLD_PX) {
        if (dy < -DRAG_THRESHOLD_PX || Math.abs(dx) > DRAG_THRESHOLD_PX) {
          swipe.current = undefined;
        }
        return;
      }
      if (Math.abs(dx) > dy || hasScrolledAncestor(event.target, panel)) {
        swipe.current = undefined;
        return;
      }

      const initialOffset =
        typeof DOMMatrixReadOnly !== 'undefined' ? new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42 : 0;
      stopSettling.current?.();
      panel.style.animation = 'none';
      panel.style.transition = 'none';
      if (backdropRef.current) {
        backdropRef.current.style.animation = 'none';
        backdropRef.current.style.transition = 'none';
      }
      gesture.active = true;
      gesture.start = gesture.startY - initialOffset;
      gesture.target.setPointerCapture?.(pointerId);
    }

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

  const finishSwipe = (event: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const gesture = swipe.current;
    const panel = panelRef.current;
    const pointerId = event.pointerId ?? 0;
    if (!gesture || gesture.id !== pointerId || !panel) return;
    swipe.current = undefined;
    if (!gesture.active) return;

    const recentVelocity = event.timeStamp - gesture.time < 100 ? gesture.velocity : 0;
    const dismiss =
      !cancelled &&
      (gesture.offset > Math.min(120, Math.max(panel.offsetHeight * 0.3, 60)) ||
        (gesture.offset > 0 && recentVelocity > 0.5));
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
    onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => finishSwipe(event, false),
    onPointerCancel: (event: React.PointerEvent<HTMLDivElement>) => finishSwipe(event, true)
  };
};
