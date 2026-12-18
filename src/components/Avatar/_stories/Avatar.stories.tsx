import React, { useEffect, useRef, useState } from 'react';

import { getStorybookImageSrc } from '@components/_storybook/utils';
import Avatar from '@components/Avatar';
import { IAvatarProps } from '@components/Avatar/types';
import { IconBirthday16, IconDoneCheckFilled16 } from '@components/Icon/IconsDirectory';

import styles from './Avatar.module.scss';

import { EAvatarSize } from '../enums';
import { argsTypes } from './argsTypes';

const withPadding = (Story: React.ComponentType) => <div style={{ minHeight: 80 }}>{<Story />}</div>;

const AvatarImageMock = getStorybookImageSrc('/img/avatar_mock.png');

export default {
  title: 'Components/Avatar/Stories',
  component: Avatar,
  decorators: [withPadding],
  // Автоматическая заглушка onEdit включила бы камеру в примерах без редактирования.
  parameters: { actions: { disable: true } },
  argTypes: argsTypes
};

const SetOfAvatars = ({ compact = false, ...props }: IAvatarProps & { compact?: boolean }) => {
  const sizes = Object.values(EAvatarSize).filter(size => !compact || size !== EAvatarSize.xxxl);
  return (
    <>
      {[{ imageSrc: AvatarImageMock }, { userName: 'Антон', userSurname: 'Валуев' }, {}].map((variant, index) => (
        <div key={index} className={styles.row}>
          {sizes.map(size => (
            <Avatar key={size} {...props} {...variant} size={size} />
          ))}
        </div>
      ))}
    </>
  );
};

export const AvatarDefault = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <Avatar {...argsTypes} />
    </div>
  );
};
AvatarDefault.storyName = 'Аватар · Avatar';

export const DefaultAvatarsWithSizes = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>
  );
};
DefaultAvatarsWithSizes.storyName = 'Размеры Avatar';

export const AvatarEditable = (): JSX.Element => {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>();

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview]
  );

  return (
    <div className={styles.wrapper}>
      <Avatar size={EAvatarSize.xxxl} imageSrc={preview ?? AvatarImageMock} onEdit={() => input.current?.click()} />
      <input
        hidden
        type="file"
        accept="image/*"
        ref={input}
        onChange={event => {
          const file = event.target.files?.[0];
          if (file) setPreview(URL.createObjectURL(file));
          event.target.value = '';
        }}
      />
    </div>
  );
};
AvatarEditable.storyName = 'Смена фотографии профиля';

export const AvatarOnline = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>
  );
};
AvatarOnline.storyName = 'Avatar с индикатором «В сети»';
AvatarOnline.args = {
  online: true
};

export const AvatarOffline = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>
  );
};
AvatarOffline.storyName = 'Avatar с индикатором «Не в сети»';
AvatarOffline.args = {
  online: false
};

export const AvatarWithNumber = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <SetOfAvatars compact {...argsTypes} />
    </div>
  );
};
AvatarWithNumber.storyName = 'Avatar со счётчиком';
AvatarWithNumber.args = {
  numberIndicator: 8
};

export const AvatarWithDefaultBadge = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>
  );
};
AvatarWithDefaultBadge.storyName = 'Avatar с отметкой подтверждения';
AvatarWithDefaultBadge.args = {
  badgeIconName: <IconDoneCheckFilled16 htmlColor="var(--unique-white)" />
};

export const AvatarWithSpecialBadge = (argsTypes: IAvatarProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>
  );
};
AvatarWithSpecialBadge.storyName = 'Avatar с отметкой дня рождения';
AvatarWithSpecialBadge.args = {
  badgeIconName: <IconBirthday16 htmlColor="var(--unique-white)" />,
  badgeSpecialIcon: true
};
