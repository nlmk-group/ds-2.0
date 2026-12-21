import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import Avatar from '.';
import { IconDoneCheckFilled24 } from '..';
import { EAvatarSize } from './enums';

const defaultProps = {
  size: EAvatarSize.m
};

describe('src/components/Avatar', () => {
  test('Avatar renders with default props', () => {
    render(<Avatar {...defaultProps} />);
    const avatar = screen.getByTestId('AVATAR');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveStyle({ width: '40px', height: '40px' });
    expect(screen.getByTestId('AVATAR_ICON')).toBeInTheDocument();
  });

  test('Avatar applies explicit pixel sizes for small avatar and number indicator', () => {
    render(<Avatar size={EAvatarSize.s} numberIndicator={8} />);
    expect(screen.getByTestId('AVATAR')).toHaveStyle({ width: '32px', height: '32px' });
    expect(screen.getByTestId('AVATAR_INDICATOR_NUMBER')).toHaveStyle({ minWidth: '16px', height: '16px' });
  });

  test("Avatar renders user's image", () => {
    render(<Avatar {...defaultProps} imageSrc={'fake/url'} />);
    expect(screen.getByTestId('AVATAR_IMAGE')).toBeInTheDocument();
  });

  test('показывает инициалы при ошибке и загружает новую фотографию при смене адреса', () => {
    const person = { userName: 'Антон', userSurname: 'Валуев' };
    const { rerender } = render(<Avatar {...person} />);
    rerender(<Avatar {...person} imageSrc="first.jpg" />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('АВ')).toBeVisible();
    rerender(<Avatar {...person} imageSrc="second.jpg" />);
    expect(screen.getByRole('img')).toHaveAttribute('src', 'second.jpg');
    rerender(<Avatar {...person} />);
    expect(screen.getByText('АВ')).toBeVisible();
  });

  test("Avatar renders user's letters", () => {
    render(<Avatar {...defaultProps} userName="Антон" userSurname="Валуев" />);
    expect(screen.getByTestId('AVATAR_LETTERS')).toBeInTheDocument();
    expect(screen.getByText('АВ')).toBeInTheDocument();
  });

  test('показывает кнопку смены фото только у редактируемого Avatar размера 3xl', () => {
    const onEdit = jest.fn();
    const { rerender } = render(<Avatar size={EAvatarSize.xxxl} imageSrc="photo.jpg" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(<Avatar size="m" onEdit={onEdit} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(<Avatar size={EAvatarSize.xxxl} onEdit={onEdit} editLabel="Загрузить фото" />);
    fireEvent.click(screen.getByRole('button', { name: 'Загрузить фото' }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  test('Avatar renders online indicator', () => {
    render(<Avatar {...defaultProps} online />);
    expect(screen.getByTestId('AVATAR_INDICATOR_ONLINE')).toBeInTheDocument();
  });

  test('Avatar renders numbers indicator', () => {
    render(<Avatar {...defaultProps} numberIndicator={8} />);
    expect(screen.getByTestId('AVATAR_INDICATOR_NUMBER')).toBeInTheDocument();
  });

  test('Avatar renders default badge', () => {
    render(<Avatar {...defaultProps} badgeIconName={<IconDoneCheckFilled24 />} />);
    expect(screen.getByTestId('AVATAR_BADGE_DEFAULT')).toBeInTheDocument();
  });

  test('Avatar renders special badge', () => {
    render(<Avatar {...defaultProps} badgeIconName={<IconDoneCheckFilled24 />} badgeSpecialIcon />);
    expect(screen.getByTestId('AVATAR_BADGE_SPECIAL')).toBeInTheDocument();
  });
});
