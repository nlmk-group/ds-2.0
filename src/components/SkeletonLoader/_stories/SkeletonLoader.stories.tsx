import React from 'react';

import SkeletonLoader from '@components/SkeletonLoader';

import { ESkeletonAnimation, ISkeletonLoadingProps } from '../types';
import argsTypes from './argsTypes';

const withPadding = (Story: () => JSX.Element) => (
  <div
    style={{
      width: 'min(30rem, 72vw)',
      maxWidth: '100%',
      padding: 16,
      boxSizing: 'border-box',
      background: 'var(--unique-background)'
    }}
  >
    <Story />
  </div>
);

export default {
  title: 'Components/SkeletonLoader/Stories',
  component: SkeletonLoader,
  decorators: [withPadding],
  argTypes: argsTypes
};

export const SkeletonLoaderDefault = (args: ISkeletonLoadingProps) => <SkeletonLoader {...args} />;
SkeletonLoaderDefault.args = { width: '100%', height: '20px', count: 1 };
SkeletonLoaderDefault.storyName = 'Строка загрузки';

export const SkeletonLoaderMulti = (args: ISkeletonLoadingProps) => (
  <div style={{ display: 'grid', gridTemplateColumns: '48px minmax(0, 1fr)', gap: 16 }}>
    <SkeletonLoader {...args} width="48px" height="48px" />
    <div>
      <SkeletonLoader {...args} width="65%" height="18px" />
      <SkeletonLoader {...args} width="100%" height="12px" />
    </div>
  </div>
);
SkeletonLoaderMulti.storyName = 'Загрузка карточки сотрудника';
SkeletonLoaderMulti.args = { animation: ESkeletonAnimation.pulse };
