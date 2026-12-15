import React from 'react';

import { ColorItem } from '@storybook/addon-docs/blocks';

import { contrastRatio } from './contrast';
import { tokenContrastTarget } from './highContrastPalette';
import { getHighContrastTokens } from './paletteTokens';
import { usePaletteTheme } from './usePaletteTheme';

const getContrastRole = (minimum: number | null): string => {
  if (minimum === null) return 'заливка / акцент';
  if (minimum === 3) return 'граница';
  return 'текст';
};

const WCAGColorItem = ({ title, subtitle, colors }: { title: string; subtitle: string; colors: string[] }) => {
  const dark = usePaletteTheme();
  const tokens = getHighContrastTokens(dark);
  return (
    <ColorItem
      title={title}
      subtitle={subtitle}
      colors={Object.fromEntries(
        colors.map(variable => {
          const token = variable.slice(6, -1);
          const source = tokens[`--${token}`];
          if (!source) throw new Error(`Не найден исходный цвет ${token}`);
          const minimum = tokenContrastTarget(`--${token}`);
          const ratio = contrastRatio(source, dark ? '#1C2633' : '#FFFFFF');
          const role = getContrastRole(minimum);
          return [`${variable} · ${(Math.floor(ratio * 100) / 100).toFixed(2)}:1 · ${role}`, source];
        })
      )}
    />
  );
};

export default WCAGColorItem;
