import type { ArgTypes } from '@storybook/react';

import { EDensity } from '../enums';
import { IDensityProviderProps } from '../types';

export const argsTypes = {
  density: {
    description: `Режим плотности контролов – <b>${Object.values(EDensity).join(' | ')}</b>`,
    table: {
      defaultValue: {
        summary: EDensity.default
      },
      type: {
        summary: Object.values(EDensity).join(' | ')
      }
    },
    options: Object.values(EDensity),
    control: { type: 'select' }
  },
  children: {
    description: 'Содержимое контейнера, внутри которого действуют токены выбранной плотности',
    table: {
      type: {
        summary: 'ReactNode'
      }
    }
  }
} satisfies Partial<ArgTypes<IDensityProviderProps>>;
