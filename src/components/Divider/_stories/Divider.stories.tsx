import React from 'react';

import { Divider, IconChemical24, Typography } from '@components/index';

import styles from './Divider.module.scss';

import { IDividerProps } from '../types';
import argsTypes from './argsTypes';

export default {
  title: 'Components/Divider/Stories',
  component: Divider,
  argTypes: argsTypes
};

export const DividerDefault = (args: IDividerProps) => (
  <div className={styles.example}>
    <Typography>План на смену · 180 т</Typography>
    <Divider {...args} />
    <Typography>Выпуск за смену · 186 т</Typography>
  </div>
);

DividerDefault.storyName = 'Сплошная линия';

export const DividerDashed = (args: IDividerProps) => (
  <div className={styles.example}>
    <Typography>Первая партия · 96 т</Typography>
    <Typography>Вторая партия · 90 т</Typography>
    <Divider {...args} />
    <Typography>Итого · 186 т</Typography>
  </div>
);

DividerDashed.storyName = 'Пунктир перед итогом';
DividerDashed.args = { dashed: true };

export const DividerOrientation = (args: IDividerProps) => (
  <div className={styles.example}>
    <Divider {...args} orientation="left">
      Начало смены
    </Divider>
    <Divider {...args} orientation="center">
      Перерыв
    </Divider>
    <Divider {...args} orientation="right">
      Конец смены
    </Divider>
  </div>
);

DividerOrientation.storyName = 'Положение подписи';

export const DividerOrientationWithCustomSpace = (args: IDividerProps) => (
  <div className={styles.example}>
    <Divider orientation="left" {...args}>
      Приёмка
    </Divider>
    <Divider orientation="right" {...args}>
      Отгрузка
    </Divider>
  </div>
);

DividerOrientationWithCustomSpace.storyName = 'Отступ подписи от края';
DividerOrientationWithCustomSpace.args = { orientationSpace: 64 };

export const DividerVertical = (args: IDividerProps) => (
  <div className={styles.example}>
    <div className={styles.metadata}>
      <Typography>Цех № 2</Typography>
      <Divider {...args} />
      <Typography>Смена А</Typography>
    </div>
  </div>
);

DividerVertical.storyName = 'Вертикальная линия между реквизитами';
DividerVertical.args = { type: 'vertical' };

export const DividerCustomClassName = (args: IDividerProps) => (
  <div className={styles.example}>
    <Divider orientation="left" className={styles.section} {...args}>
      <span className={styles.caption}>
        <IconChemical24 />
        Лаборатория
      </span>
    </Divider>
    <Typography>Проба № 24 передана на анализ.</Typography>
  </div>
);

DividerCustomClassName.storyName = 'Подпись с иконкой и дополнительным отступом';

export const DividerType = (args: IDividerProps) => (
  <div className={styles.example}>
    <Divider orientation="left" {...args}>
      Контроль качества
    </Divider>
    <div className={styles.metadata}>
      <Typography>Проба № 24</Typography>
      <Divider type="vertical" />
      <Typography>Цех № 2</Typography>
    </div>
    <Divider dashed />
    <Typography>Результат передан в лабораторию.</Typography>
  </div>
);

DividerType.storyName = 'Горизонтальный и вертикальный разделители вместе';
