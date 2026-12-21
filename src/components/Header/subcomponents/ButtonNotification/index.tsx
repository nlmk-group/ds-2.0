import React, { FC, MouseEvent } from 'react';

import Badge from '@components/Badge';
import Button from '@components/Button';
import { colorsMapping, sizesMapping } from '@components/declaration';
import IconNotificationsBellOutlined24 from '@components/Icon/IconsDirectory/System/NotificationsBellOutlined/24';

import { IButtonNotificationProps } from './types';

import styles from '../../Header.module.scss';

const ButtonNotification: FC<IButtonNotificationProps> = ({ onClick, notificationAmount = 0 }) => {
  const handleAmountClick = onClick
    ? (e: MouseEvent<HTMLDivElement>) => onClick(e as unknown as MouseEvent<HTMLButtonElement>)
    : undefined;

  return (
    <div className={styles['button-padding-unset']}>
      <Button
        type="button"
        aria-label="Уведомления"
        data-testid="HEADER_NOTIFICATION"
        onClick={onClick}
        disabled={!onClick}
        iconButton={<IconNotificationsBellOutlined24 htmlColor={'var(--steel-80)'} />}
        color="ghost"
        variant="secondary"
        size="xs"
      />
      {notificationAmount > 0 && (
        <div
          data-testid="HEADER_NOTIFICATION_AMOUNT"
          className={styles['notification-amount']}
          onClick={handleAmountClick}
          style={{ cursor: onClick ? 'pointer' : undefined }}
        >
          <Badge color={colorsMapping.error} size={sizesMapping.s}>
            {notificationAmount > 99 ? '..99' : notificationAmount.toString()}
          </Badge>
        </div>
      )}
    </div>
  );
};

export default ButtonNotification;
