import React, { FC } from 'react';

import { IIconUnitProps } from '@components/Icon/IconUnit/types';
import IconContainer from '@components/Icon/subcomponent/IconContainer';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './IconUnit.module.scss';

const IconUnit: FC<IIconUnitProps> = ({ unit, className, style }) => {
  return (
    <IconContainer containerSize={32} className={clsx(styles['icon-unit'], className)} style={style}>
      <Typography>{unit}</Typography>
    </IconContainer>
  );
};

export default IconUnit;
