import React, { ButtonHTMLAttributes, ClassAttributes, ReactNode } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import Dropdown from './index';
import DropdownMenuItem from './subcomponents/DropdownMenuItem';

jest.mock('@components/Button', () => {
  const MockButton = (
    props: React.JSX.IntrinsicAttributes &
      ClassAttributes<HTMLButtonElement> &
      ButtonHTMLAttributes<HTMLButtonElement> & {
        startIcon?: React.ReactNode;
        endIcon?: React.ReactNode;
        startBadge?: string | number;
        endBadge?: string | number;
        iconButton?: React.ReactNode;
      }
  ) => {
    const {
      startIcon: _startIcon,
      endIcon: _endIcon,
      startBadge: _startBadge,
      endBadge: _endBadge,
      iconButton: _iconButton,
      ...buttonProps
    } = props;
    return <button {...buttonProps} />;
  };
  MockButton.displayName = 'MockButton';
  return MockButton;
});

jest.mock('@components/ClickAwayListener', () => {
  const MockClickAwayListener = (props: { onClickAway: () => void; children: ReactNode }) => {
    const { onClickAway, children } = props;
    return (
      <div onClick={onClickAway} data-testid="click-away">
        {children}
      </div>
    );
  };
  MockClickAwayListener.displayName = 'MockClickAwayListener';
  return MockClickAwayListener;
});

describe('src/components/Dropdown', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  test('подсказка пункта использует текст, учитывает hint и его отключение', () => {
    render(
      <Dropdown buttonChildren="Меню">
        <DropdownMenuItem value="1">Документ</DropdownMenuItem>
        <DropdownMenuItem value="2" hint="Открыть заявку">
          Заявка
        </DropdownMenuItem>
        <DropdownMenuItem value="3" hint="">
          Отмена
        </DropdownMenuItem>
      </Dropdown>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Меню' }));
    expect(screen.getByRole('menuitem', { name: 'Документ' })).toHaveAttribute('title', 'Документ');
    expect(screen.getByRole('menuitem', { name: 'Заявка' })).toHaveAttribute('title', 'Открыть заявку');
    expect(screen.getByRole('menuitem', { name: 'Отмена' })).toHaveAttribute('title', '');
  });

  test.each([false, true])('Tab между полями не закрывает Dropdown, withPortal=%s', withPortal => {
    render(
      <>
        <Dropdown buttonChildren="Фильтры" withPortal={withPortal}>
          <input tabIndex={-1} aria-label="Служебное поле" />
          <input aria-label="От" />
          <input aria-label="До" />
        </Dropdown>
        <button>Далее</button>
      </>
    );
    const trigger = screen.getByRole('button', { name: 'Фильтры' });
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: 'Tab' });
    const first = screen.getByLabelText('От');
    const last = screen.getByLabelText('До');
    expect(first).toHaveFocus();
    expect(fireEvent.keyDown(first, { key: 'Tab' })).toBe(true);
    fireEvent.blur(first, { relatedTarget: last });
    expect(last).toBeInTheDocument();
    fireEvent.blur(last, { relatedTarget: screen.getByText('Далее') });
    expect(last).not.toBeInTheDocument();
  });

  test('should open and close menu on button click', () => {
    render(
      <Dropdown disabled={false} buttonChildren="Dropdown Button">
        <div>Menu Item</div>
      </Dropdown>
    );

    const buttonElement = screen.getByText(/Dropdown Button/i);
    fireEvent.click(buttonElement);

    expect(screen.getByText(/Menu Item/i)).toBeInTheDocument();

    fireEvent.click(buttonElement);

    expect(screen.queryByText(/Menu Item/i)).not.toBeInTheDocument();
  });

  test('should close menu when clicking away', () => {
    render(
      <Dropdown disabled={false} buttonChildren="Dropdown Button">
        <div>Menu Item</div>
      </Dropdown>
    );

    const buttonElement = screen.getByText(/Dropdown Button/i);
    fireEvent.click(buttonElement);

    expect(screen.getByText(/Menu Item/i)).toBeInTheDocument();

    const clickAwayElement = screen.getByTestId('click-away');
    fireEvent.click(clickAwayElement);

    act(() => {
      jest.runAllTimers();
    });

    expect(screen.queryByText(/Menu Item/i)).not.toBeInTheDocument();
  });

  test('should close menu when menu item is clicked', () => {
    render(
      <Dropdown disabled={false} buttonChildren="Dropdown Button">
        <div>Menu Item</div>
      </Dropdown>
    );

    const buttonElement = screen.getByText(/Dropdown Button/i);
    fireEvent.click(buttonElement);

    expect(screen.getByText(/Menu Item/i)).toBeInTheDocument();

    const menuItemElement = screen.getByText(/Menu Item/i);
    fireEvent.click(menuItemElement);

    act(() => {
      jest.runAllTimers();
    });

    expect(screen.queryByText(/Menu Item/i)).not.toBeInTheDocument();
  });

  afterEach(() => {
    jest.useRealTimers();
  });
});
