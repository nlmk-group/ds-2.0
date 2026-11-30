import React from 'react';

import { Icon, Link } from '@components/index';
import { Meta } from '@storybook/react-vite';

import { ILink } from '../types';
import { argsTypes } from './argsTypes';

const buttonDocs = './?path=/docs/components-button-stories--docs';

export default {
  title: 'Components/Link/Stories',
  component: Link,
  argTypes: argsTypes
} as Meta<typeof Link>;

export const DefaultLink = (args: ILink) => <Link {...args} />;
DefaultLink.storyName = 'Переход к документации';
DefaultLink.args = { href: buttonDocs, children: 'Примеры кнопок' };

export const IconLink = (args: ILink) => <Link {...args} />;
IconLink.storyName = 'Документ в новой вкладке';
IconLink.args = {
  href: './?path=/docs/components-modal-stories--docs',
  target: '_blank',
  children: 'Модальные окна (в новой вкладке)',
  leftIcon: <Icon name="IconArticleOutlined24" />
};

export const DisabledLink = (args: ILink) => <Link {...args} />;
DisabledLink.storyName = 'Недоступный переход';
DisabledLink.args = { href: buttonDocs, disabled: true, children: 'Отчёт ещё не опубликован' };
