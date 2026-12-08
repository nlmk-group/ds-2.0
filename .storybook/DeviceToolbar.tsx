import React from 'react';

import { addons, types, useGlobals, useParameter } from 'storybook/manager-api';
import { TOOL_ID } from 'storybook/viewport';

import DeviceSegments from '../src/components/_storybook/DeviceSegments';
import { defaultDevice } from './devices';

function DeviceToolbar() {
  const [globals, updateGlobals, storyGlobals] = useGlobals();
  const parameter = useParameter<{ disable?: boolean }>('viewport', {});
  const selected = globals.viewport?.value ?? defaultDevice;
  const locked = parameter.disable || !!storyGlobals.viewport;

  return (
    <DeviceSegments
      selected={selected}
      locked={locked}
      onChange={id => updateGlobals({ viewport: { value: id, isRotated: false } })}
    />
  );
}

// Replace only the native viewport picker; the core viewport engine remains in charge.
addons.register('nlmk/devices', () => {
  addons.add(TOOL_ID, {
    title: 'Preview device',
    type: types.TOOL,
    match: ({ viewMode, tabId }) => viewMode === 'story' && !tabId,
    render: () => <DeviceToolbar />
  });
});
