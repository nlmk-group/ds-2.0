import React from 'react';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { IAutocompleteValue } from './types';

import Autocomplete from '.';

const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null
});
window.IntersectionObserver = mockIntersectionObserver;

describe('src/components/Autocomplete', () => {
  const mockItems: IAutocompleteValue[] = [
    { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
    { id: 2, value: 'converter', label: 'Конвертер' },
    { id: 3, value: 'rolling_mill', label: 'Прокатный стан', disabled: true }
  ];

  const setup = (props = {}) => {
    return render(
      <Autocomplete
        items={mockItems}
        nameGetter={(item: IAutocompleteValue): string => item.label || ''}
        onChange={jest.fn()}
        {...props}
      />
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it.each([false, true])('Tab закрывает список и сохраняет выбор (shift=%s)', async shift => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    setup({ onChange, selected: mockItems[0] });
    const input = screen.getByRole('textbox');
    await user.click(input);
    expect(screen.getAllByRole('option')).toHaveLength(3);
    await user.tab({ shift });
    expect(screen.queryByRole('option')).toBeNull();
    expect(input).toHaveValue('Доменная печь');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('стрелки пропускают недоступные пункты, Enter не выбирает их', async () => {
    const onChange = jest.fn();
    const { rerender } = setup({ items: [mockItems[2]], onChange });
    await userEvent.click(screen.getByRole('textbox'));
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).not.toHaveBeenCalled();
    rerender(
      <Autocomplete items={[mockItems[2], mockItems[1]]} nameGetter={item => item.label!} onChange={onChange} />
    );
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledWith(mockItems[1]);
  });

  it('различает пункты по id, если у них нет value', async () => {
    const items = [
      { id: 1, label: 'Сталь' },
      { id: 2, label: 'Медь' }
    ];
    const onChange = jest.fn();
    setup({ items, selected: items[0], onChange });
    await userEvent.click(screen.getByRole('textbox'));
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledWith(items[1]);
  });

  it('очищает старые варианты при получении null', async () => {
    const { rerender } = setup();
    await userEvent.click(screen.getByRole('textbox'));
    rerender(<Autocomplete items={null} nameGetter={item => item.label!} onChange={jest.fn()} />);
    expect(screen.queryByRole('option')).toBeNull();
  });

  it('renders without crashing', () => {
    setup();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('displays items when input is clicked', async () => {
    setup();
    const input = screen.getByRole('textbox');

    await userEvent.click(input);

    await waitFor(() => {
      expect(screen.getByText('Доменная печь')).toBeInTheDocument();
      expect(screen.getByText('Конвертер')).toBeInTheDocument();
      expect(screen.getByText('Прокатный стан')).toBeInTheDocument();
    });
  });

  it('calls onChange when selecting an item', async () => {
    const onChangeMock = jest.fn();
    setup({ onChange: onChangeMock });

    const input = screen.getByRole('textbox');
    await userEvent.click(input);

    await waitFor(() => {
      expect(screen.getByText('Доменная печь')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Доменная печь'));
    expect(onChangeMock).toHaveBeenCalledWith(mockItems[0]);
  });

  it('shows helper text', () => {
    const helperText = 'Тестовый вспомогательный текст';
    setup({ helperText });
    expect(screen.getByText(helperText)).toBeInTheDocument();
  });

  it('disables the input when disabled prop is true', () => {
    setup({ disabled: true });
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('handles keyboard navigation', async () => {
    window.HTMLElement.prototype.scrollIntoView = jest.fn();

    setup();
    const input = screen.getByTestId('AUTOCOMPLETE_INPUT');
    await userEvent.click(input);

    fireEvent.keyDown(input, { key: 'ArrowDown' });

    await waitFor(() => {
      const options = screen.getAllByRole('option');
      expect(options[0]).toHaveClass('highlighted');
    });
  });

  it('closes dropdown on Escape', async () => {
    setup();

    const input = screen.getByRole('textbox');
    await userEvent.click(input);

    await waitFor(() => {
      expect(screen.getByText('Доменная печь')).toBeInTheDocument();
    });

    fireEvent.keyDown(input, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByText('Доменная печь')).not.toBeInTheDocument();
    });
  });

  it('handles disabled options', async () => {
    const onChangeMock = jest.fn();
    setup({ onChange: onChangeMock });

    const input = screen.getByRole('textbox');
    await userEvent.click(input);

    await waitFor(() => {
      expect(screen.getByText('Прокатный стан')).toBeInTheDocument();
    });

    await userEvent.click(screen.getByText('Прокатный стан'));
    expect(onChangeMock).not.toHaveBeenCalled();
  });

  it('shows no results message', async () => {
    setup({
      items: [],
      noResultsText: 'Ничего не найдено'
    });

    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.type(input, 'xyz');

    await waitFor(() => {
      expect(screen.getByText('Ничего не найдено')).toBeInTheDocument();
    });
  });

  it('handles load more functionality', async () => {
    const onLoadMoreMock = jest.fn();
    setup({ onLoadMore: onLoadMoreMock });

    const input = screen.getByRole('textbox');
    await userEvent.click(input);

    await waitFor(() => {
      expect(mockIntersectionObserver).toHaveBeenCalled();
    });
  });
});
