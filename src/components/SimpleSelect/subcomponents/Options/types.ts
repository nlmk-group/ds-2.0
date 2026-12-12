import { CSSProperties, ReactNode } from 'react';

export interface IOptionsProps {
  children: ReactNode;
  loading?: boolean;
  menuStyle?: CSSProperties;
  menuWidth?: CSSProperties['width'];
}
