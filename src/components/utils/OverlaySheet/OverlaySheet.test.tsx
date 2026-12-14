import React from 'react';

import {
  DatePicker,
  DensityProvider,
  Modal,
  MultiSelect,
  OptionItem,
  SimpleSelect,
  TimePicker
} from '@components/index';
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';

import OverlaySheet from './OverlaySheet';
import { useIsSheetPresentation } from './usePresentation';

describe('Opt-in OverlaySheet and Modal mobileVariant', () => {
  beforeAll(() => {
    if (!Element.prototype.scrollTo) {
      Element.prototype.scrollTo = jest.fn();
    }
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('Modal defaults to bottom-sheet mobileVariant and allows opt-out to center', () => {
    const { rerender } = render(
      <Modal isOpen onClose={jest.fn()} aria-label="Диалог">
        <div>Контент</div>
      </Modal>
    );

    expect(document.querySelector('[data-ui-modal]')).toHaveAttribute('data-mobile-variant', 'bottom-sheet');

    rerender(
      <Modal isOpen onClose={jest.fn()} aria-label="Диалог" mobileVariant="center" isDraggable>
        <div>Контент</div>
      </Modal>
    );

    expect(document.querySelector('[data-ui-modal]')).toHaveAttribute('data-mobile-variant', 'center');
  });

  test('SimpleSelect stays popover by default and opens OverlaySheet with presentation="sheet"', async () => {
    const handleChange = jest.fn();
    render(
      <DensityProvider density="touch">
        <SimpleSelect value="" onChange={handleChange} label="Марка стали" presentation="sheet" searchable>
          <OptionItem value="a" label="Сталь A" />
          <OptionItem value="b" label="Сталь B" />
        </SimpleSelect>
      </DensityProvider>
    );

    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    fireEvent.focus(input);

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toHaveAttribute('data-density', 'touch');
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByRole('dialog')).toHaveFocus();
      expect(screen.getByText('Марка стали', { selector: 'h2' })).toBeInTheDocument();
    });

    expect(screen.getByLabelText('Поиск')).not.toHaveFocus();

    fireEvent.click(screen.getByText('Сталь B'));
    expect(handleChange).toHaveBeenCalledWith('b');

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument();
    });
  });

  test('MultiSelect opens OverlaySheet with counter and Готово button when presentation="sheet"', async () => {
    const handleChange = jest.fn();
    render(
      <MultiSelect value={['a']} onChange={handleChange} label="Металлы" presentation="sheet">
        <OptionItem value="a" label="Сталь" />
        <OptionItem value="b" label="Алюминий" />
      </MultiSelect>
    );

    fireEvent.focus(screen.getByRole('textbox'));

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Выбрано: 1')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Алюминий'));
    expect(handleChange).toHaveBeenCalledWith(['a', 'b']);

    fireEvent.click(screen.getByRole('button', { name: 'Готово' }));
    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument();
    });
  });

  test('DatePicker opens calendar inside OverlaySheet when presentation="sheet"', async () => {
    render(
      <DensityProvider density="touch">
        <DatePicker value={new Date(2026, 4, 15)} onChange={jest.fn()} label="Дата отгрузки" presentation="sheet" />
      </DensityProvider>
    );

    const calendarIcon = document.querySelector('.calendar svg');
    expect(calendarIcon).toBeInTheDocument();
    fireEvent.click(calendarIcon as Element);

    await waitFor(() => {
      const sheet = document.querySelector('[data-ui-overlay-sheet]');
      expect(sheet).toBeInTheDocument();
      expect(sheet).toHaveAttribute('data-density', 'touch');
      expect(document.querySelector('[data-ui-datepicker-calendar-panel]')).toBeInTheDocument();
    });
  });

  test('TimePicker opens TimeSelector inside OverlaySheet when presentation="sheet"', async () => {
    const onChange = jest.fn();
    render(
      <TimePicker value={new Date(2026, 4, 15, 10, 30)} onChange={onChange} label="Время смены" presentation="sheet" />
    );

    const icon = document.querySelector('[class*="clock"]');
    expect(icon).toBeInTheDocument();
    fireEvent.click(icon as Element);

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
      expect(document.querySelector('[data-ui-time-selector]')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Отмена' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Применить' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Отмена' }));
    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument();
    });
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.click(icon as Element);
    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument();
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test('useIsSheetPresentation switches on 600px breakpoint in auto mode', () => {
    const originalMatchMedia = window.matchMedia;
    let listener: (() => void) | undefined;
    let matches = false;

    window.matchMedia = jest.fn().mockImplementation(() => ({
      get matches() {
        return matches;
      },
      addEventListener: (_: string, cb: () => void) => {
        listener = cb;
      },
      removeEventListener: jest.fn()
    }));

    const { result } = renderHook(() => useIsSheetPresentation('auto'));
    expect(result.current).toBe(false);

    act(() => {
      matches = true;
      listener?.();
    });

    expect(result.current).toBe(true);

    window.matchMedia = originalMatchMedia;
  });

  test('OverlaySheet closes on downward swipe of drag area', async () => {
    const onClose = jest.fn();

    render(
      <OverlaySheet isOpen title="Фильтр" onClose={onClose}>
        <div>Контент</div>
      </OverlaySheet>
    );

    const dragArea = document.querySelector('[data-ui-overlay-sheet-drag-area]') as HTMLElement;
    expect(dragArea).toBeInTheDocument();
    expect(document.querySelector('[data-ui-overlay-sheet-handle]')).not.toBeInTheDocument();

    fireEvent(dragArea, new MouseEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    fireEvent(dragArea, new MouseEvent('pointermove', { bubbles: true, button: 0, clientY: 260 }));
    fireEvent(dragArea, new MouseEvent('pointerup', { bubbles: true, button: 0, clientY: 260 }));

    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  test('OverlaySheet closes immediately on swipe when prefers-reduced-motion is reduce', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }));

    const onClose = jest.fn();
    render(
      <OverlaySheet isOpen title="Фильтр" onClose={onClose}>
        <div>Контент</div>
      </OverlaySheet>
    );

    const dragArea = document.querySelector('[data-ui-overlay-sheet-drag-area]') as HTMLElement;
    fireEvent(dragArea, new MouseEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    fireEvent(dragArea, new MouseEvent('pointermove', { bubbles: true, button: 0, clientY: 260 }));
    fireEvent(dragArea, new MouseEvent('pointerup', { bubbles: true, button: 0, clientY: 260 }));

    expect(onClose).toHaveBeenCalledTimes(1);
    window.matchMedia = originalMatchMedia;
  });

  test('DatePicker with presentation="sheet" and isOpenOnFocus stays open on blur and clicks inside sheet', async () => {
    render(
      <DatePicker
        value={new Date(2026, 4, 15)}
        onChange={jest.fn()}
        label="Дата отгрузки"
        presentation="sheet"
        isOpenOnFocus
      />
    );

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
    });

    fireEvent.blur(input);
    const panel = document.querySelector('[data-ui-datepicker-calendar-panel]') as HTMLElement;
    expect(panel).toBeInTheDocument();
    fireEvent.mouseDown(panel);
    fireEvent.click(panel);

    expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
  });

  test('TimePicker with presentation="sheet" and isOpenOnFocus stays open on blur and clicks inside sheet', async () => {
    const onChange = jest.fn();
    render(
      <TimePicker
        value={new Date(2026, 4, 15, 10, 30)}
        onChange={onChange}
        label="Время смены"
        presentation="sheet"
        isOpenOnFocus
      />
    );

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
    });

    fireEvent.blur(input);
    const selector = document.querySelector('[data-ui-time-selector]') as HTMLElement;
    expect(selector).toBeInTheDocument();
    fireEvent.mouseDown(selector);
    fireEvent.click(selector);

    expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Отмена' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  test('TimePicker disables Применить in sheet when disabledPanel is true', async () => {
    const onChange = jest.fn();
    render(
      <TimePicker
        value={new Date(2026, 4, 15, 10, 30)}
        onChange={onChange}
        label="Время смены"
        presentation="sheet"
        disabledPanel
      />
    );

    const icon = document.querySelector('[class*="clock"]');
    fireEvent.click(icon as Element);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Применить' })).toBeDisabled();
    });
  });

  test('SimpleSelect and MultiSelect support ArrowDown/Enter keyboard selection and reset search on close in sheet', async () => {
    const onSimpleChange = jest.fn();
    const { unmount } = render(
      <SimpleSelect value="" onChange={onSimpleChange} label="Марка стали" presentation="sheet" searchable>
        <OptionItem value="a" label="Сталь A" />
        <OptionItem value="b" label="Сталь B" />
      </SimpleSelect>
    );

    fireEvent.focus(screen.getByRole('textbox'));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());

    fireEvent.change(screen.getByLabelText('Поиск'), { target: { value: 'неизвестно' } });
    expect(screen.getByText('Ничего не найдено')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }));
    await waitFor(() => expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument());

    fireEvent.click(screen.getByRole('textbox'));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());
    expect(screen.getByLabelText('Поиск')).toHaveValue('');

    const dialog = screen.getByRole('dialog');
    fireEvent.keyDown(dialog, { key: 'ArrowDown' });
    fireEvent.keyDown(dialog, { key: 'ArrowDown' });
    fireEvent.keyDown(dialog, { key: 'Enter' });

    expect(onSimpleChange).toHaveBeenCalledWith('b');
    unmount();

    const onMultiChange = jest.fn();
    render(
      <MultiSelect value={[]} onChange={onMultiChange} label="Металлы" presentation="sheet" searchable>
        <OptionItem value="a" label="Сталь" />
        <OptionItem value="b" label="Алюминий" />
      </MultiSelect>
    );

    fireEvent.focus(screen.getByRole('textbox'));
    await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument());

    const multiDialog = screen.getByRole('dialog');
    fireEvent.keyDown(multiDialog, { key: 'ArrowDown' });
    fireEvent.keyDown(multiDialog, { key: 'Enter' });
    expect(onMultiChange).toHaveBeenCalledWith(['a']);
  });

  test('OverlaySheet snaps back without closing on pointercancel', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }));

    const onClose = jest.fn();
    render(
      <OverlaySheet isOpen title="Фильтр" onClose={onClose}>
        <div>Контент</div>
      </OverlaySheet>
    );

    const dragArea = document.querySelector('[data-ui-overlay-sheet-drag-area]') as HTMLElement;
    fireEvent(dragArea, new MouseEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    fireEvent(dragArea, new MouseEvent('pointermove', { bubbles: true, button: 0, clientY: 260 }));
    fireEvent(dragArea, new MouseEvent('pointercancel', { bubbles: true, button: 0, clientY: 260 }));

    expect(onClose).not.toHaveBeenCalled();
    window.matchMedia = originalMatchMedia;
  });

  test('Modal with mobileVariant="bottom-sheet" supports swipe without isDraggable and respects disableBackdropClick', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(max-width: 599px)' || query === '(prefers-reduced-motion: reduce)',
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }));

    const onClose = jest.fn();
    const { rerender } = render(
      <Modal isOpen onClose={onClose} aria-label="Шторка" mobileVariant="bottom-sheet">
        <div>Контент</div>
      </Modal>
    );

    const dialog = screen.getByRole('dialog');
    fireEvent(dialog, new MouseEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    fireEvent(dialog, new MouseEvent('pointermove', { bubbles: true, button: 0, clientY: 260 }));
    fireEvent(dialog, new MouseEvent('pointerup', { bubbles: true, button: 0, clientY: 260 }));
    expect(onClose).toHaveBeenCalledTimes(1);

    onClose.mockClear();
    rerender(
      <Modal isOpen onClose={onClose} aria-label="Шторка" mobileVariant="bottom-sheet" disableBackdropClick>
        <div>Контент</div>
      </Modal>
    );

    const lockedDialog = screen.getByRole('dialog');
    fireEvent(lockedDialog, new MouseEvent('pointerdown', { bubbles: true, button: 0, clientY: 100 }));
    fireEvent(lockedDialog, new MouseEvent('pointermove', { bubbles: true, button: 0, clientY: 260 }));
    fireEvent(lockedDialog, new MouseEvent('pointerup', { bubbles: true, button: 0, clientY: 260 }));
    expect(onClose).not.toHaveBeenCalled();

    window.matchMedia = originalMatchMedia;
  });

  test('DatePicker with type="time" in sheet switches between date and time tabs via Далее', async () => {
    const onChange = jest.fn();
    render(
      <DatePicker
        type="time"
        value={new Date(2026, 4, 15, 14, 30)}
        onChange={onChange}
        label="Дата и время"
        presentation="sheet"
      />
    );

    const calendarIcon = document.querySelector('.calendar svg');
    fireEvent.click(calendarIcon as Element);

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: 'Календарь' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('tab', { name: 'Время' })).toHaveAttribute('aria-selected', 'false');
      expect(screen.getByRole('button', { name: 'Далее' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Далее' }));

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: 'Время' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByRole('button', { name: 'Применить' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Применить' }));
    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument();
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test('Components default to auto presentation: sheet on < 600px, popover when explicitly opted out', async () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(max-width: 599px)',
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }));

    const { rerender } = render(
      <SimpleSelect value="" onChange={jest.fn()} label="Марка стали">
        <OptionItem value="a" label="Сталь A" />
      </SimpleSelect>
    );

    fireEvent.focus(screen.getByRole('textbox'));
    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).toBeInTheDocument();
    });

    rerender(
      <SimpleSelect value="" onChange={jest.fn()} label="Марка стали" presentation="popover">
        <OptionItem value="a" label="Сталь A" />
      </SimpleSelect>
    );

    await waitFor(() => {
      expect(document.querySelector('[data-ui-overlay-sheet]')).not.toBeInTheDocument();
    });

    window.matchMedia = originalMatchMedia;
  });
});
