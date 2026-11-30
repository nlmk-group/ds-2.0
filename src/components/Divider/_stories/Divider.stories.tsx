import React, { ReactNode } from 'react';

import { Divider, Icon, Typography } from '@components/index';

import style from './Divider.module.scss';
import styles from '@components/_storybook/styles.module.scss';

import { EDividerOrientation, EDividerType } from '../enums';
import { IDividerProps } from '../types';
import argsTypes from './argsTypes';

export default {
  title: 'Components/Divider/Stories',
  component: Divider,
  argTypes: argsTypes
};

export const DividerDefault = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={styles.wrapper}>
      <Divider {...argTypes} />
    </div>
  );
};

DividerDefault.storyName = 'Разделитель · Divider';
DividerDefault.args = {
  children: <Typography>Divider по умолчанию</Typography>
};

export const DividerDashed = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={styles.wrapper}>
      <Divider {...argTypes} />
    </div>
  );
};

DividerDashed.storyName = 'Divider с пунктирной линией';
DividerDashed.args = {
  children: <Typography className={style['divider-content']}>Divider с пунктирной линией</Typography>,
  dashed: true
};

export const DividerOrientation = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={styles.wrapper}>
      <Divider {...argTypes} orientation={EDividerOrientation.left}>
        <Typography className={style['divider-content']}>Слева</Typography>
      </Divider>
      <Divider {...argTypes} orientation={EDividerOrientation.center}>
        <Typography className={style['divider-content']}>По центру</Typography>
      </Divider>
      <Divider {...argTypes} orientation={EDividerOrientation.right}>
        <Typography className={style['divider-content']}>Справа</Typography>
      </Divider>
    </div>
  );
};

DividerOrientation.storyName = 'Варианты ориентаций Divider';
DividerOrientation.args = {};

export const DividerOrientationWithCustomSpace = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={styles.wrapper}>
      <Divider {...argTypes} orientation={EDividerOrientation.left} orientationSpace={68} />
      <Divider {...argTypes} orientation={EDividerOrientation.right} orientationSpace={72} />
    </div>
  );
};

DividerOrientationWithCustomSpace.storyName = 'Кастомизация размера пространства';
DividerOrientationWithCustomSpace.args = {
  children: <Typography className={style['divider-content']}>Кастомизация размера пространства</Typography>
};

export const DividerVertical = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={styles.wrapper}>
      <div className={style.metadata}>
        <Typography className={style['divider-content']}>Цех №2</Typography>
        <Divider {...argTypes} type={EDividerType.vertical} />
        <Typography className={style['divider-content']}>Смена А</Typography>
        <Divider {...argTypes} type={EDividerType.vertical} dashed />
        <Typography className={style['divider-content']}>Участок 5</Typography>
      </div>
    </div>
  );
};

DividerVertical.storyName = 'Вертикальный Divider';

export const DividerCustomClassName = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={styles.wrapper}>
      <Divider {...argTypes} orientation={EDividerOrientation.left} className={style['test-classname']}>
        <span className={style.caption}>
          <Icon name="IconChemical24" containerSize={16} htmlColor="currentColor" />
          <Typography>Экспертиза</Typography>
        </span>
      </Divider>
    </div>
  );
};

DividerCustomClassName.storyName = 'Divider с кастомным классом';

export const DividerType = (argTypes: IDividerProps): ReactNode => {
  return (
    <div className={style.example}>
      <Divider {...argTypes} orientation={EDividerOrientation.left}>
        <span className={style.caption}>
          <Icon name="IconChemical24" containerSize={16} htmlColor="currentColor" />
          <Typography>Экспертиза</Typography>
        </span>
      </Divider>
      <div className={style.metadata}>
        <Typography>Проба №24</Typography>
        <Divider type={EDividerType.vertical} />
        <Typography>Цех №2</Typography>
      </div>
      <Divider {...argTypes} dashed />
      <Typography>Результат передан в лабораторию</Typography>
    </div>
  );
};

DividerType.storyName = 'Типы Divider';
