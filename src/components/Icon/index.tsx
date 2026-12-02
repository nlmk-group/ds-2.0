import React, { FC, Suspense } from 'react';

import type { TIconProps } from './types';

import { getIcon } from './getIcon';
import IconFrame from './IconFrame';

export const Icon: FC<TIconProps> = ({
  color = 'inherit',
  name,
  containerSize = 24,
  htmlColor,
  className,
  style,
  badge
}) => {
  const IconComponent = getIcon(name);
  return (
    <IconFrame
      containerSize={containerSize || Number(name.slice(-2))}
      className={className}
      style={style}
      badge={badge}
    >
      <Suspense fallback={null}>
        <IconComponent htmlColor={htmlColor} color={color} />
      </Suspense>
    </IconFrame>
  );
};

export default Icon;
