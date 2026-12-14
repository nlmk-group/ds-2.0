import React, { FC, ReactNode, useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { EButtonSize } from '@components/Button/enums';
import { TDensity } from '@components/Density';
import IconCloseOutlined24 from '@components/Icon/IconsDirectory/System/CloseOutlined/24';
import { Button } from '@components/index';
import { useDialogFocus } from '@components/utils/useDialogFocus';
import { FloatingFocusManager } from '@floating-ui/react';
import clsx from 'clsx';

import styles from './OverlaySheet.module.scss';

import { useSheetThemeColor } from './useSheetThemeColor';
import { useSwipeToClose } from './useSwipeToClose';

export interface IOverlaySheetProps {
  isOpen: boolean;
  title?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  density?: TDensity;
  portalContainerId?: string;
  bodyClassName?: string;
  fixedHeight?: boolean;
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
}

let sheetScrollLocks = 0;

const OverlaySheet: FC<IOverlaySheetProps> = ({
  isOpen,
  title,
  onClose,
  children,
  footer,
  density,
  portalContainerId,
  bodyClassName,
  fixedHeight = false,
  onKeyDown
}) => {
  const titleId = useId();
  const backdropRef = useRef<HTMLDivElement>(null);
  const [viewportStyle, setViewportStyle] = useState<{ top: number; height: number } | null>(null);
  const { panel: sheetRef, setPanel, context, opener, onFocusCapture } = useDialogFocus(isOpen, onClose);
  const swipeHandlers = useSwipeToClose({
    isOpen,
    enabled: true,
    panelRef: sheetRef,
    backdropRef,
    onClose
  });
  const getSurfaceElement = useCallback(() => sheetRef.current, [sheetRef]);
  useSheetThemeColor(isOpen, getSurfaceElement);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    sheetScrollLocks += 1;
    document.body.classList.add(styles['no-scroll']);

    return () => {
      sheetScrollLocks -= 1;
      if (sheetScrollLocks === 0) {
        document.body.classList.remove(styles['no-scroll']);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setViewportStyle(null);
      return;
    }
    if (typeof window === 'undefined' || !window.visualViewport) return;
    const visual = window.visualViewport;
    const sync = () => setViewportStyle({ top: visual.offsetTop, height: visual.height });
    sync();
    visual.addEventListener('resize', sync);
    visual.addEventListener('scroll', sync);
    return () => {
      visual.removeEventListener('resize', sync);
      visual.removeEventListener('scroll', sync);
    };
  }, [isOpen]);

  if (!isOpen || typeof document === 'undefined') return null;

  const target = (portalContainerId && document.getElementById(portalContainerId)) || document.body;

  return createPortal(
    <div data-density={density} data-ui-overlay-sheet>
      <div ref={backdropRef} className={styles.backdrop} onClick={onClose} data-ui-overlay-sheet-backdrop />
      <div
        className={styles.wrapper}
        style={viewportStyle ? { top: `${viewportStyle.top}px`, height: `${viewportStyle.height}px` } : undefined}
      >
        <FloatingFocusManager context={context} initialFocus={sheetRef} returnFocus={opener} restoreFocus>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-label={title ? undefined : 'Выбор значения'}
            tabIndex={-1}
            ref={setPanel}
            onFocusCapture={onFocusCapture}
            onKeyDown={onKeyDown}
            className={clsx(styles.sheet, fixedHeight && styles.sheetFixed)}
            style={viewportStyle ? { maxHeight: `${Math.round(viewportStyle.height * 0.9)}px` } : undefined}
            data-ui-overlay-sheet-dialog
          >
            <div className={styles.dragArea} {...swipeHandlers} data-ui-overlay-sheet-drag-area>
              <header className={styles.header}>
                {title && (
                  <h2 id={titleId} className={styles.title}>
                    {title}
                  </h2>
                )}
                <Button
                  type="button"
                  iconButton={<IconCloseOutlined24 />}
                  color="ghost"
                  variant="secondary"
                  size={EButtonSize.s}
                  aria-label="Закрыть"
                  onClick={onClose}
                  className={styles.close}
                  data-ui-overlay-sheet-close
                />
              </header>
            </div>
            <div className={clsx(styles.body, bodyClassName)} data-ui-overlay-sheet-body>
              {children}
            </div>
            {footer && (
              <footer className={styles.footer} data-ui-overlay-sheet-footer>
                {footer}
              </footer>
            )}
          </div>
        </FloatingFocusManager>
      </div>
    </div>,
    target
  );
};

export default OverlaySheet;
