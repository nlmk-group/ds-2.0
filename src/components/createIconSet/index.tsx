import React from 'react';

import StaticIcon from '../Icon/StaticIcon';
import type { TIconComponent, TIconProps } from '../Icon/types';

export function createIconSet<Name extends string>(icons: Record<Name, TIconComponent>) {
  type IconProps = Omit<TIconProps, 'name'> & { name: Name };

  return function AppIcon({ name, ...props }: IconProps) {
    if (!Object.prototype.hasOwnProperty.call(icons, name)) {
      throw new Error(`Icon "${name}" is not in this icon set.`);
    }
    return <StaticIcon glyph={icons[name]} {...props} />;
  };
}
