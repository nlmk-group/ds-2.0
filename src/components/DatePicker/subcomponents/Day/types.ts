import { AriaRole, MouseEvent } from 'react';

import { TLevel } from '@components/DatePicker/types';

export interface IDayProps {
  'id'?: string;
  'selected'?: boolean;
  'disabled'?: boolean;
  'today'?: boolean;
  'start'?: boolean;
  'mid'?: boolean;
  'end'?: boolean;
  'isHoverState'?: boolean;
  'type'?: TLevel;
  'onClick'?: (event: MouseEvent<HTMLDivElement, MouseEvent>) => void;
  'onHover'?: () => void;
  'disableTimeChange'?: boolean;
  'date'?: Date;
  'infiniteTimeScroll'?: boolean;
  'role'?: AriaRole;
  'aria-selected'?: boolean;
  'aria-disabled'?: boolean;
}
