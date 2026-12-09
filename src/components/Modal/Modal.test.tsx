import React from 'react';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import Modal from './index';

describe('src/components/Modal', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: jest.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn()
      }))
    });
  });

  it('keeps bottom-sheet as the default mobile variant', () => {
    const { container } = render(
      <Modal isOpen onClose={jest.fn()}>
        Content
      </Modal>
    );
    expect(container.querySelector('[data-ui-modal]')).toHaveAttribute('data-mobile-variant', 'bottom-sheet');
  });

  it('switches mobile presentation without enabling sheet swipe for a centered dialog', () => {
    const { container, rerender } = render(
      <Modal isOpen isDraggable mobileVariant="center" onClose={jest.fn()}>
        Content
      </Modal>
    );
    const wrapper = container.querySelector('[data-ui-modal]');
    expect(wrapper).toHaveClass('centered');
    expect(wrapper).not.toHaveClass('swipeable');
    rerender(
      <Modal isOpen isDraggable mobileVariant="bottom-sheet" onClose={jest.fn()}>
        Content
      </Modal>
    );
    expect(wrapper).not.toHaveClass('centered');
    expect(wrapper).toHaveClass('swipeable');
  });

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

  it('focuses the supplied initial target inside the dialog', async () => {
    function Example() {
      const initialFocusRef = React.useRef<HTMLDivElement>(null);
      return (
        <Modal isOpen onClose={jest.fn()} initialFocusRef={initialFocusRef}>
          <div ref={initialFocusRef} role="listbox" tabIndex={0} aria-label="Варианты" />
          <button>Применить</button>
        </Modal>
      );
    }
    render(<Example />);
    await waitFor(() => expect(screen.getByRole('listbox', { name: 'Варианты' })).toHaveFocus());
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
});
