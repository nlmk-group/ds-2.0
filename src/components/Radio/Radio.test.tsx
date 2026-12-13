import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import Radio from '.';

describe('src/components/Radio', () => {
  const { container } = render(<Radio />);
  const radio = container.getElementsByTagName('input')[0];

  // Check render button at DOM
  test('Проверка отображения радиокнопки в DOM дереве', () => {
    expect(radio).toBeInTheDocument();
  });

  // Check enable (default) state for radio
  test('Проверка доступности радиокнопки для взаимодействия', () => {
    expect(radio).toBeEnabled();
  });

  // Check disabled (default) state for radio
  test('Проверка отключённого состояния радиокнопки (disabled)', () => {
    const { container } = render(<Radio disabled />);
    const radio = container.getElementsByTagName('input')[0];
    expect(radio).toBeDisabled();
    expect(radio).toHaveAttribute('disabled');
  });

  // Check checked state for radio
  test('Проверка отмеченного состояния радиокнопки', () => {
    const { container } = render(<Radio checked />);
    const checkedRadio = container.getElementsByTagName('input')[0];
    expect(checkedRadio).toBeChecked();
  });

  test('Проверка значения свойства label', () => {
    const testLabel = 'Hello world!';
    render(<Radio label={testLabel} />);
    expect(screen.getByTestId('radio-label')).toHaveTextContent(testLabel);
  });

  test('clicking the option text selects the radio input', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Radio name="site" value="lipetsk" label="lipetsk" onChange={onChange} />);
    const input = getByTestId('radio-label').querySelector<HTMLInputElement>('input[type="radio"]');
    if (!input) throw new Error('Radio input was not found');
    screen.getByText('lipetsk').click();
    expect(onChange).toHaveBeenCalled();
    expect(input).toBeChecked();
  });

  test('clicking the row outside the text selects the radio input', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Radio name="site" value="lipetsk" label="lipetsk" onChange={onChange} />);

    fireEvent.click(getByTestId('radio-label'), { clientX: 1000, clientY: 1000 });

    expect(onChange).toHaveBeenCalled();
  });

  test('disabled Radio cannot be selected by clicking its text or row', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<Radio name="site" value="lipetsk" label="lipetsk" disabled onChange={onChange} />);
    const row = getByTestId('radio-label');
    const input = row.querySelector('input[type="radio"]');

    screen.getByText('lipetsk').click();
    fireEvent.click(row, { clientX: 1000, clientY: 1000 });

    expect(input).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
    expect(input).not.toHaveFocus();
  });

  test('renders Radio without a text label and keeps the input id', () => {
    const { container, queryByTestId } = render(<Radio id="standalone-radio" />);
    const input = container.querySelector('input[type="radio"]');

    expect(input).toHaveAttribute('id', 'standalone-radio');
    expect(queryByTestId('radio-label')).not.toBeInTheDocument();
    expect(container.querySelector('label label')).not.toBeInTheDocument();
  });

  test('preserves uncontrolled checked behavior', () => {
    const { getByTestId } = render(<Radio label="Uncontrolled" checked />);
    const input = getByTestId('radio-label').querySelector('input[type="radio"]');

    expect(input).toBeChecked();
  });

  test('preserves controlled checked behavior and input props', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(
      <Radio id="controlled-radio" name="shift" value="day" label="Day" checked={false} onChange={onChange} />
    );
    const input = getByTestId('radio-label').querySelector<HTMLInputElement>('input[type="radio"]');
    if (!input) throw new Error('Radio input was not found');

    expect(input).not.toBeChecked();
    expect(input).toHaveAttribute('id', 'controlled-radio');
    expect(input).toHaveAttribute('name', 'shift');
    expect(input).toHaveAttribute('value', 'day');

    fireEvent.click(input);

    expect(onChange).toHaveBeenCalled();
    expect(input).not.toBeChecked();
  });

  test('long label text remains present in the flexible label span', () => {
    const longLabel = 'A'.repeat(300);
    const { getByTestId } = render(<Radio label={longLabel} />);
    const row = getByTestId('radio-label');
    const textLabel = row.querySelector('[data-ui-radio-label]');

    expect(textLabel).toHaveTextContent(longLabel);
    expect(textLabel).toHaveClass('label');
  });
});
