import React from 'react';

import { addons, types, useGlobals, useParameter } from 'storybook/manager-api';
import { RESPONSIVE_VIEWPORT_VALUE, TOOL_ID } from 'storybook/viewport';

import DeviceSegments from '../src/components/_storybook/DeviceSegments';
import { devices, TDeviceId } from './devices';

function DeviceToolbar() {
  const [globals, updateGlobals, storyGlobals] = useGlobals();
  const parameter = useParameter<{ disable?: boolean }>('viewport', {});
  const rawValue = globals.viewport?.value;
  const selected: TDeviceId | undefined =
    rawValue && rawValue !== RESPONSIVE_VIEWPORT_VALUE && rawValue in devices
      ? (rawValue as TDeviceId)
      : undefined;
  const locked = Boolean(parameter.disable || storyGlobals.viewport);

  const handleChange = (id: TDeviceId) => {
    const nextValue = selected === id ? undefined : id;
    updateGlobals({ viewport: { value: nextValue, isRotated: false } });
  };

  return <DeviceSegments selected={selected} locked={locked} onChange={handleChange} />;
}

// Заменяем стандартный выпадающий список viewport на сегменты Desktop / Tablet / Mobile;
// размерами iframe, URL-состоянием и блокировкой историй управляет ядро Storybook.
addons.register('nlmk/devices', () => {
  addons.add(TOOL_ID, {
    title: 'Устройство просмотра',
    type: types.TOOL,
    match: ({ viewMode, tabId }) => viewMode === 'story' && !tabId,
    render: () => <DeviceToolbar />
  });
});
