import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import OptionItem from '.';

describe('OptionItem', () => {
  test('подсказка сохраняет полный label при сокращённом содержимом и обновляется вместе с ним', () => {
    const { rerender } = render(
      <OptionItem value="1" label="Высокопрочная низколегированная сталь">
        <span>Сталь</span>
      </OptionItem>
    );
    const option = screen.getByRole('option', { name: 'Сталь' });
    expect(option).toHaveAttribute('title', 'Высокопрочная низколегированная сталь');
    rerender(<OptionItem value="1" label="Сталь листовая" />);
    expect(option).toHaveAttribute('title', 'Сталь листовая');
  });

  test('недоступный пункт сохраняет подсказку и не вызывает выбор', () => {
    const onSelect = jest.fn();
    render(<OptionItem value="2" label="Медь" title="Нет на складе" disabled onSelect={onSelect} />);
    const option = screen.getByRole('option');
    expect(option).toHaveAttribute('aria-disabled', 'true');
    expect(option).toHaveAttribute('title', 'Нет на складе');
    fireEvent.click(option);
    expect(onSelect).not.toHaveBeenCalled();
  });
});
