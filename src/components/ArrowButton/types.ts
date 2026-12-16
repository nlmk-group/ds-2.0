import { MouseEventHandler, RefObject } from 'react';

import { EArrowButtonColor } from './enums';

export interface IArrowButtonProps {
  isOpen: boolean;
  tabIndex?: number;
  disabled: boolean;
  color: `${EArrowButtonColor}`;
  toggleDropdown: MouseEventHandler;
  buttonRef?: RefObject<HTMLButtonElement | null>;
}
