import React, { PropsWithChildren } from 'react';

import type { TIconProps } from './types';

import styles from './Icon.module.scss';

import IconContainer from './subcomponent/IconContainer';

type FrameProps = PropsWithChildren<Pick<TIconProps, 'containerSize' | 'className' | 'style' | 'badge'>>;

export default function IconFrame({ containerSize = 24, className, style, badge, children }: FrameProps) {
  return (
    <IconContainer containerSize={containerSize} className={className} style={style}>
      {badge && <div className={styles['badge-wrapper']}>{badge}</div>}
      {children}
    </IconContainer>
  );
}
