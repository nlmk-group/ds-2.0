import React, { KeyboardEventHandler, ReactNode, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import Button from '@components/Button';
import Input from '@components/Input';
import Modal from '@components/Modal';

import styles from './SelectSheet.module.scss';

export interface SelectSheetProps {
  listId: string;
  activeId?: string;
  title?: ReactNode;
  searchable?: boolean;
  search: string;
  onSearch: (value: string) => void;
  onClose: () => void;
  onKeyDown: KeyboardEventHandler<HTMLDivElement>;
  children: ReactNode;
  onApply?: () => void;
  count?: number;
}

/** Shared presentation only: selection and filtering remain owned by each Select. */
export function SelectSheet({
  listId,
  activeId,
  title,
  searchable,
  search,
  onSearch,
  onClose,
  onKeyDown,
  children,
  onApply,
  count
}: SelectSheetProps) {
  const id = useId();
  const contentRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<number>();
  useEffect(() => {
    const visual = window.visualViewport;
    const wrapper = contentRef.current?.closest<HTMLElement>('[data-ui-modal]');
    const update = () => {
      const height = visual?.height ?? window.innerHeight;
      setViewport(height * 0.9);
      if (wrapper) {
        wrapper.style.top = `${visual?.offsetTop ?? 0}px`;
        wrapper.style.height = `${height}px`;
      }
    };
    update();
    visual?.addEventListener('resize', update);
    visual?.addEventListener('scroll', update);
    return () => {
      visual?.removeEventListener('resize', update);
      visual?.removeEventListener('scroll', update);
    };
  }, []);
  return createPortal(
    <Modal isOpen onClose={onClose} disablePageScroll initialFocusRef={searchable ? searchRef : listRef} aria-labelledby={id} className={styles.sheet}>
      <div
        ref={contentRef}
        className={styles.content}
        onKeyDown={event => {
          // Native buttons and checkboxes keep their Enter/Space activation.
          if ((event.target as HTMLElement).closest('button, input[type="checkbox"]')) return;
          onKeyDown(event);
        }}
        style={{ maxHeight: viewport }}
      >
        <header className={styles.header}>
          <h2 id={id}>{title || 'Выберите значение'}</h2>
        </header>
        {searchable && (
          <div className={styles.search}>
            <Input
              inputRef={searchRef}
              label="Поиск"
              value={search}
              onChange={e => onSearch(e.target.value)}
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={activeId}
            />
          </div>
        )}
        <div
          id={listId}
          ref={listRef}
          className={styles.list}
          role="listbox"
          tabIndex={0}
          aria-activedescendant={activeId}
          aria-multiselectable={!!onApply}
          aria-label="Варианты выбора"
        >
          {children}
        </div>
        {onApply && (
          <footer className={styles.footer}>
            <span aria-live="polite">Выбрано: {count}</span>
            <Button type="button" onClick={onApply}>
              Применить
            </Button>
          </footer>
        )}
      </div>
    </Modal>,
    document.body
  );
}
