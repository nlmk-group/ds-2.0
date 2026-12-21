import React, { FC } from 'react';

import IconStarFilled24 from '@components/Icon/IconsDirectory/System/StarFilled/24';
import IconStarOutlined24 from '@components/Icon/IconsDirectory/System/StarOutlined/24';
import { Button } from '@components/index';
import clsx from 'clsx';

import { IButtonFavoriteProps } from './types';

import styles from '../../Header.module.scss';

const ButtonFavorite: FC<IButtonFavoriteProps> = ({ onClick, isFavorite = false }) => {
  return (
    <div data-ui-header-button-favorite className={styles['button-padding-unset']}>
      <Button
        type="button"
        aria-label="Избранное"
        aria-pressed={isFavorite}
        data-testid="HEADER_FAVORITE"
        onClick={onClick}
        disabled={!onClick}
        className={clsx(styles['favorite-icon-color'], styles['button-padding-unset'])}
        iconButton={
          isFavorite ? (
            <IconStarFilled24 htmlColor={'var(--spectrum-yellow-60)'} />
          ) : (
            <IconStarOutlined24 htmlColor={'var(--steel-80)'} />
          )
        }
        color="ghost"
        variant="secondary"
        size="xs"
      />
    </div>
  );
};

export default ButtonFavorite;
