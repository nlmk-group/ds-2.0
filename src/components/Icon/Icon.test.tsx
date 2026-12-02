import React from 'react';

import { iconsSizesMapping } from '@components/declaration/enums/iconSizesMapping';
import { TIconName } from '@components/Icon/IconsDirectory/unionType';
import { render, waitFor } from '@testing-library/react';

import { TIconProps } from './types';

import { Icon } from './index';

describe('src/components/Icon', () => {
  // Check render button at DOM
  test('Render icon', () => {
    const { container } = render(<Icon name={'IconBunkerOutlined24'} />);
    const icon = container.getElementsByTagName('div')[0];
    expect(icon).toBeInTheDocument();
  });

  // Check container size
  test('Container size', () => {
    const sizes: number[] = [iconsSizesMapping.Small, iconsSizesMapping.Medium, iconsSizesMapping.Large];
    sizes.map((size: number) => {
      const { container } = render(
        <Icon name={'IconBunkerOutlined16'} containerSize={size as TIconProps['containerSize']} />
      );
      const icon = container.getElementsByTagName('div')[0];
      expect(icon).toHaveClass(`container${size}`);
    });
  });

  // Check color
  test('Icon color', async () => {
    const colors: string[] = ['action', 'disabled', 'error', 'primary', 'secondary', 'inherit', 'success', 'warning'];
    for (const color of colors) {
      const { container } = render(<Icon name={'IconBunkerOutlined16'} color={color as TIconProps['color']} />);
      await waitFor(() => expect(container.querySelector('svg')).toHaveClass(color));
    }
  });

  // Check html color
  test('Html color', async () => {
    const htmlColor = '#8f509d';
    const { container } = render(<Icon name={'IconBunkerOutlined16'} htmlColor={htmlColor} />);
    await waitFor(() => expect(container.querySelector('path')).toHaveAttribute('fill', htmlColor));
  });

  // Icon size
  test('Icon size', async () => {
    const sizes: number[] = [iconsSizesMapping.Small, iconsSizesMapping.Medium, iconsSizesMapping.Large];
    for (const size of sizes) {
      const { container } = render(<Icon name={`IconBunkerOutlined${size}` as TIconName} />);
      await waitFor(() => expect(container.querySelector('svg')).toBeInTheDocument());
      const icon = container.querySelector('svg');
      expect(icon).toHaveAttribute('width', `${size}`);
      expect(icon).toHaveAttribute('height', `${size}`);
    }
  });
});
