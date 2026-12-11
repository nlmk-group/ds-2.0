import React from 'react';

import { PointerDefaultIcon, PointerHandIcon, WandIcon } from '@storybook/icons';
import { Button } from 'storybook/internal/components';
import { styled } from 'storybook/theming';

import { EDensity, TDensity } from '../Density';

const options: Array<{
  id: TDensity;
  name: string;
  tooltip: string;
  icon: React.ComponentType<{ 'aria-hidden'?: boolean }>;
}> = [
  {
    id: EDensity.default,
    name: 'Default',
    tooltip: 'Плотность по умолчанию (40 / 32 / 28px)',
    icon: PointerDefaultIcon
  },
  { id: EDensity.touch, name: 'Touch', tooltip: 'Сенсорная плотность (48 / 44 / 40px)', icon: PointerHandIcon },
  { id: EDensity.auto, name: 'Auto', tooltip: 'Автоматически по pointer: coarse', icon: WandIcon }
];

const Segments = styled.div(({ theme }) => ({
  'display': 'inline-flex',
  'alignItems': 'center',
  'gap': 2,
  'margin': '0 6px',
  'padding': 2,
  'border': `1px solid ${theme.appBorderColor}`,
  'borderRadius': theme.appBorderRadius,
  'background': theme.background.app,
  '& button': { gap: 6, height: 26 },
  '@media (max-width: 700px)': { '& button span': { display: 'none' } }
}));

export default function DensitySegments({
  selected = EDensity.default,
  onChange
}: {
  selected?: TDensity;
  onChange: (density: TDensity) => void;
}) {
  return (
    <Segments role="group" aria-label="Плотность контролов">
      {options.map(option => {
        const Icon = option.icon;
        const isActive = selected === option.id;

        return (
          <Button
            key={option.id}
            variant="ghost"
            size="small"
            active={isActive}
            aria-pressed={isActive}
            ariaLabel={option.name}
            tooltip={option.tooltip}
            onClick={() => onChange(option.id)}
          >
            <Icon aria-hidden={true} />
            <span>{option.name}</span>
          </Button>
        );
      })}
    </Segments>
  );
}
