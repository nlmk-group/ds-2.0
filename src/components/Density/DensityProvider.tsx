import React, { FC } from 'react';

import { IDensityProviderProps } from './types';

import { DensityContext } from './context';

/**
 * Задаёт режим плотности контролов (data-density) для части интерфейса
 * и пробрасывает его в порталы (выпадающие списки селектов).
 */
const DensityProvider: FC<IDensityProviderProps> = ({ density, children }) => (
  <DensityContext.Provider value={density}>
    <div data-density={density} style={{ display: 'contents' }}>
      {children}
    </div>
  </DensityContext.Provider>
);

export default DensityProvider;
