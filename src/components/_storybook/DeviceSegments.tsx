import React from 'react';

import { BrowserIcon, MobileIcon, TabletIcon } from '@storybook/icons';
import { Button } from 'storybook/internal/components';
import { styled } from 'storybook/theming';

import { devices, TDeviceId } from './devices';

const icons = { desktop: BrowserIcon, tablet: TabletIcon, mobile: MobileIcon };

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

const getTooltip = (name: string, width: string, isActive: boolean, locked: boolean): string => {
  if (locked) return 'Размер области просмотра зафиксирован в этой истории';
  if (isActive && width !== '100%') return `${name} · ${width} (нажмите снова для 100%)`;
  return `${name} · ${width}`;
};

export default function DeviceSegments({
  selected,
  locked = false,
  onChange
}: {
  selected?: TDeviceId;
  locked?: boolean;
  onChange: (device: TDeviceId) => void;
}) {
  return (
    <Segments role="group" aria-label="Устройство просмотра">
      {(Object.entries(devices) as Array<[TDeviceId, (typeof devices)[TDeviceId]]>).map(([id, device]) => {
        const Icon = icons[device.type];
        const isActive = selected === id;
        const tooltip = getTooltip(device.name, device.styles.width, isActive, locked);

        return (
          <Button
            key={id}
            variant="ghost"
            size="small"
            active={isActive}
            aria-pressed={isActive}
            ariaLabel={device.name}
            tooltip={tooltip}
            disabled={locked}
            onClick={() => onChange(id)}
          >
            <Icon aria-hidden="true" />
            <span>{device.name}</span>
          </Button>
        );
      })}
    </Segments>
  );
}
