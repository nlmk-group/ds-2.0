import React, { FC } from 'react';

import Button from '@components/Button';
import IconHelperMailOutlined24 from '@components/Icon/IconsDirectory/System/HelperMailOutlined/24';

import { IButtonMessageProps } from './types';

import styles from '../../Header.module.scss';

const ButtonMessage: FC<IButtonMessageProps> = ({ onClick }) => {
  return (
    <Button
      type="button"
      aria-label="Сообщения"
      onClick={onClick}
      disabled={!onClick}
      className={styles['button-message']}
      iconButton={<IconHelperMailOutlined24 />}
      variant="primary"
      color="brand"
    />
  );
};

export default ButtonMessage;
