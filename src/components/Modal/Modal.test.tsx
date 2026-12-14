import React from 'react';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import Modal from './index';

describe('src/components/Modal', () => {
  it('returns focus to the opener when a child uses autoFocus', async () => {
    function Example() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Открыть</button>
          {open && (
            <Modal isOpen onClose={() => setOpen(false)}>
              <input autoFocus aria-label="Название" />
            </Modal>
          )}
        </>
      );
    }

    render(
      <React.StrictMode>
        <Example />
      </React.StrictMode>
    );
    const trigger = screen.getByRole('button', { name: 'Открыть' });
    trigger.focus();
    fireEvent.click(trigger);
    await waitFor(() => expect(screen.getByRole('textbox')).toHaveFocus());
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('It should renders and closes on onClose', () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose}>
        <div>Test Content</div>
      </Modal>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Закрыть окно' }));
    expect(handleClose).toHaveBeenCalled();
  });

  it('It should renders draggable element when isDraggable is true', () => {
    render(
      <Modal isOpen isDraggable onClose={() => {}}>
        <div>Draggable Content</div>
      </Modal>
    );

    expect(screen.getByText('Draggable Content')).toBeInTheDocument();
    // Дополнительные проверки для функциональности перетаскивания
  });

  it('It should applies resizable styles when isResizable is true', () => {
    const { container } = render(
      <Modal isOpen isResizable onClose={() => {}}>
        <div>Resizable Content</div>
      </Modal>
    );

    const modal = container.querySelector('.modal'); // Предполагается, что модальное окно имеет класс 'modal'
    expect(modal).toHaveClass('resizable');
  });

  it('It should calls onEscapeDown when Escape key is pressed', () => {
    const handleEscapeDown = jest.fn();
    render(
      <Modal isOpen onEscapeDown={handleEscapeDown} onClose={() => {}}>
        <div>Content</div>
      </Modal>
    );

    fireEvent.keyDown(window, { key: 'Escape', code: 'Escape' });
    expect(handleEscapeDown).toHaveBeenCalled();
  });

  it('It should apply custom className', () => {
    const { container } = render(
      <Modal isOpen className="custom-class" onClose={() => {}}>
        <div>Content</div>
      </Modal>
    );
    expect(container.querySelector('.modalInner > div')).toHaveClass('custom-class');
  });

  it('It should close on backdrop click', () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose}>
        <div>Content</div>
      </Modal>
    );

    const backdrop = document.querySelector('.backdrop');
    if (backdrop) {
      fireEvent.click(backdrop);
      expect(handleClose).toHaveBeenCalled();
    } else {
      throw new Error('Backdrop element not found');
    }
  });

  it('It should not render when isOpen is false', () => {
    const onClose = jest.fn();
    render(
      <Modal isOpen={false} onClose={onClose}>
        <div>Test Content</div>
      </Modal>
    );

    expect(screen.queryByText('Test Content')).not.toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('keeps the page locked until the last scroll-locking modal closes', () => {
    const first = render(
      <Modal isOpen disablePageScroll onClose={jest.fn()}>
        First
      </Modal>
    );
    const second = render(
      <Modal isOpen disablePageScroll onClose={jest.fn()}>
        Second
      </Modal>
    );
    first.unmount();
    expect(document.body).toHaveClass('no-scroll');
    second.unmount();
    expect(document.body).not.toHaveClass('no-scroll');
  });

  it('focuses the supplied initialFocusRef target inside the dialog', async () => {
    function Example() {
      const initialFocusRef = React.useRef<HTMLButtonElement>(null);
      return (
        <Modal isOpen onClose={jest.fn()} initialFocusRef={initialFocusRef}>
          <input aria-label="Первое поле" />
          <button ref={initialFocusRef} type="button">
            Целевая кнопка
          </button>
        </Modal>
      );
    }

    render(<Example />);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Целевая кнопка' })).toHaveFocus());
  });
});
