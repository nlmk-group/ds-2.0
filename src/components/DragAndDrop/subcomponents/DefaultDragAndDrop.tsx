import React, { FC } from 'react';
import * as ReactIs from 'react-is';

import Button from '@components/Button';
import IconUploadFile32 from '@components/Icon/IconsDirectory/Custom/UploadFile/32';
import IconUploadImage32 from '@components/Icon/IconsDirectory/Custom/UploadImage/32';
import IconUploadVideo32 from '@components/Icon/IconsDirectory/Custom/UploadVideo/32';
import StaticIcon from '@components/Icon/StaticIcon';
import Typography from '@components/Typography';
import { clsx } from 'clsx';

import styles from '../DragAndDrop.module.scss';

import { EDnDDescriptionSizeHelper, EDnDIconType, EDnDSizes, EDnDTitleSizeHelper } from '../enums';
import { IDefaultDnDProps } from '../types';
import UploadIcon from './UploadIcon';

const uploadIcons = { file: IconUploadFile32, image: IconUploadImage32, video: IconUploadVideo32 };

const getButtonStyle = (loading: boolean) =>
  loading ? ({ variant: 'secondary', color: 'grey' } as const) : ({ variant: 'primary' } as const);

const DefaultDragAndDrop: FC<IDefaultDnDProps> = ({
  disabled,
  loading,
  size,
  percentUpload,
  withIcon,
  customIcon,
  fileType,
  title,
  statusColor,
  description,
  btnLabel,
  onButtonClick
}) => {
  return (
    <div>
      {loading && <UploadIcon size={size} percentUpload={percentUpload} />}
      {!loading && withIcon && (
        <div
          data-testid={`ICON_TYPE_${EDnDIconType[fileType]}`}
          className={clsx(styles['icon-wrapper'], styles[`icon-${size}`])}
        >
          {customIcon || <StaticIcon glyph={uploadIcons[fileType]} data-ui-dnd-icon />}
        </div>
      )}

      <div className={styles['text-wrapper']}>
        {ReactIs.typeOf(title) === ReactIs.Element ? (
          <>{title}</>
        ) : (
          <Typography
            variant={EDnDTitleSizeHelper[size]}
            className={clsx(styles[`title-${statusColor}`], loading && styles['title-loading'])}
            data-ui-dnd-title
          >
            {title}
          </Typography>
        )}
        {ReactIs.typeOf(description) === ReactIs.Element ? (
          <>{description}</>
        ) : (
          <Typography
            variant={EDnDDescriptionSizeHelper[size]}
            className={clsx(styles[`text-color`], loading && styles['text-loading'])}
            data-ui-dnd-description
          >
            {description}
          </Typography>
        )}
        {btnLabel.length > 0 && size === EDnDSizes.M && (
          <div className={styles['btn-wrapper']} style={{ pointerEvents: disabled ? 'none' : 'all' }}>
            <Button
              type="button"
              disabled={disabled}
              size="m"
              {...getButtonStyle(loading)}
              onClick={onButtonClick}
              data-ui-dnd-button
            >
              {btnLabel}
            </Button>
          </div>
        )}
        {btnLabel.length > 0 && size === EDnDSizes.S && (
          <div className={styles['btn-wrapper-medium']} style={{ pointerEvents: disabled ? 'none' : 'all' }}>
            <Button
              type="button"
              disabled={disabled}
              size="s"
              {...getButtonStyle(loading)}
              onClick={onButtonClick}
              data-ui-dnd-button
            >
              {btnLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DefaultDragAndDrop;
