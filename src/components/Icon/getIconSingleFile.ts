import icons from './IconsDirectory';
import type { TIconName } from './IconsDirectory/unionType';

export function getIcon(name: TIconName) {
  const group = icons[name.slice(-2)];
  const component = group && Object.prototype.hasOwnProperty.call(group, name) && group[name];
  if (!component) {
    throw new Error(`Icon with name "${name}" does not exist in the icon library.`);
  }
  return component;
}
