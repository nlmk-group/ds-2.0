import React from 'react';

import { BrowserIcon, MobileIcon, TabletIcon } from '@storybook/icons';
import { Button } from 'storybook/internal/components';
import { styled } from 'storybook/theming';

import { devices } from './devices';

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

export default function DeviceSegments({
  selected,
  locked = false,
  onChange
}: {
  selected: string;
  locked?: boolean;
  onChange: (device: string) => void;
}) {
  return (
    <Segments role="group" aria-label="Preview device">
      {Object.entries(devices).map(([id, device]) => {
        const Icon = icons[device.type];
        return (
          <Button
            key={id}
            variant="ghost"
            size="small"
            active={selected === id}
            aria-pressed={selected === id}
            ariaLabel={device.name}
            tooltip={locked ? 'Viewport is controlled by this story' : `${device.name} · ${device.styles.width}`}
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
