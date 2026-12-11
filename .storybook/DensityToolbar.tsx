import React from 'react';

import { addons, types, useGlobals } from 'storybook/manager-api';

import { EDensity, isDensity, TDensity } from '../src/components/Density';
import DensitySegments from '../src/components/_storybook/DensitySegments';

const TOOL_ID = 'nlmk/density/tool';

function DensityToolbar() {
  const [globals, updateGlobals] = useGlobals();
  const selected: TDensity = isDensity(globals.density) ? globals.density : EDensity.default;

  const handleChange = (density: TDensity) => {
    updateGlobals({ density });
  };

  return <DensitySegments selected={selected} onChange={handleChange} />;
}

addons.register('nlmk/density', () => {
  addons.add(TOOL_ID, {
    title: 'Плотность контролов',
    type: types.TOOL,
    match: ({ viewMode, tabId }) => viewMode === 'story' && !tabId,
    render: () => <DensityToolbar />
  });
});
