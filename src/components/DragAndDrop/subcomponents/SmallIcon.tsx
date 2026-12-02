import React, { FC } from 'react';

import Button from '@components/Button';
import IconAddPlusOutlined24 from '@components/Icon/IconsDirectory/System/AddPlusOutlined/24';
import IconAttentionWarningAlertErrorOutlined24 from '@components/Icon/IconsDirectory/System/AttentionWarningAlertErrorOutlined/24';
import { clsx } from 'clsx';

import styles from '../DragAndDrop.module.scss';

import { EDnDSizes, EDnDStatusColor } from '../enums';
import UploadIcon from '../subcomponents/UploadIcon';
import { ISmallIconProps } from '../types';

/**
 * Компонент SmallIcon отображает маленькую иконку для области перетаскивания и загрузки файлов.
 *
 * @param {object} props - Свойства компонента SmallIcon.
 * @param {boolean} props.loading - Показать индикатор загрузки.
 * @param {number} props.percentUpload - Процент выполнения загрузки.
 * @param {`${EDnDStatusColor}`} props.statusColor - Цвет статуса.
 * @param {JSX.Element} [props.customIcon] - Пользовательская иконка.
 * @returns {JSX.Element} - Компонент SmallIcon.
 */

const SmallIcon: FC<ISmallIconProps> = ({ loading, percentUpload, statusColor, customIcon }) => {
  const iconHelper = () => {
    switch (statusColor) {
      case EDnDStatusColor.error:
        return (
          <Button
            type="button"
            variant="secondary"
            size="m"
            color="ghost"
            iconButton={<IconAttentionWarningAlertErrorOutlined24 htmlColor={'var(--spectrum-red-60)'} />}
            data-ui-dnd-small-icon
          />
        );
      case EDnDStatusColor.info:
        return (
          <Button
            type="button"
            size="m"
            color="ghost"
            variant="secondary"
            iconButton={<IconAddPlusOutlined24 />}
            data-ui-dnd-small-icon
          />
        );
      default:
        return (
          <Button
            type="button"
            className={styles['small-default-icon']}
            size="m"
            color="ghost"
            variant="secondary"
            iconButton={<IconAddPlusOutlined24 />}
            data-ui-dnd-small-icon
          />
        );
    }
  };

  return (
    <div
      className={clsx(styles['icon-s'], styles['small-icon-margin'])}
      style={{ height: '24px', display: 'flex', alignItems: 'center' }}
    >
      {loading ? (
        <UploadIcon smallIcon showSpinner={false} size={EDnDSizes.S} percentUpload={percentUpload} />
      ) : (
        customIcon || iconHelper()
      )}
    </div>
  );
};

export default SmallIcon;
