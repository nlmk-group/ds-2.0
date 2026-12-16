import React from 'react';

import type { TIconComponent, TIconProps } from './types';

import IconFrame from './IconFrame';

type StaticIconProps = Omit<TIconProps, 'name'> & { glyph: TIconComponent };

export default function StaticIcon({ glyph: Glyph, color = 'inherit', htmlColor, ...frame }: StaticIconProps) {
  return (
    <IconFrame {...frame}>
      <Glyph color={color} htmlColor={htmlColor} />
    </IconFrame>
  );
}
