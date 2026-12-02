import { lazy, type LazyExoticComponent } from 'react';

import type { TIconComponent, TIconProps } from './types';

import { iconLoaders } from './IconsDirectory/loaders';

const components = new Map<TIconProps['name'], LazyExoticComponent<TIconComponent>>();

export function getIcon(name: TIconProps['name']) {
  if (!Object.prototype.hasOwnProperty.call(iconLoaders, name)) {
    throw new Error(`Icon with name "${name}" does not exist in the icon library.`);
  }
  let component = components.get(name);
  if (!component) {
    component = lazy(iconLoaders[name]);
    components.set(name, component);
  }
  return component;
}
