import React, { useState } from 'react';

import { IconListAltOutlined24, IconTableChart24, ToggleButtonGroup, Typography } from '@components/index';

import styles from './ToggleButtonGroup.module.scss';

import type { IToggleButtonGroupProps } from '../types';
import { argsTypes } from './argsTypes';

export default {
  title: 'Components/ToggleButtonGroup/Stories',
  component: ToggleButtonGroup,
  decorators: [
    (Story: React.ComponentType) => (
      <div className={styles.wrapper}>
        <Story />
      </div>
    )
  ],
  argTypes: argsTypes
};

const periods = ['День', 'Неделя', 'Месяц'];
function PeriodSelector(props: Omit<IToggleButtonGroupProps, 'children'>) {
  const [selected, setSelected] = useState('Неделя');
  return (
    <ToggleButtonGroup {...props}>
      {periods.map(period => (
        <ToggleButtonGroup.Button key={period} active={selected === period} onClick={() => setSelected(period)}>
          <ToggleButtonGroup.Button.Label>{period}</ToggleButtonGroup.Button.Label>
        </ToggleButtonGroup.Button>
      ))}
    </ToggleButtonGroup>
  );
}

export const DefaultBtnGroup = (args: IToggleButtonGroupProps) => (
  <div role="group" aria-label="Период отчёта" className={styles.group}>
    <Typography variant="Body2-Medium">Период отчёта</Typography>
    <PeriodSelector {...args} />
  </div>
);
DefaultBtnGroup.storyName = 'Выбор периода отчёта';

export const BtnGroupSizes = () => (
  <div className={styles.sizes}>
    {(['m', 's'] as const).map(size => (
      <div
        key={size}
        role="group"
        aria-label={size === 'm' ? 'Стандартный размер' : 'Компактный размер'}
        className={styles.sizeRow}
      >
        <Typography variant="Body2">{size === 'm' ? 'Стандартный · M' : 'Компактный · S'}</Typography>
        <PeriodSelector size={size} />
      </div>
    ))}
  </div>
);
BtnGroupSizes.storyName = 'Стандартный и компактный размеры';

const tasks = [
  { title: 'Сверить маркировку', done: false },
  { title: 'Отобрать пробы', done: false },
  { title: 'Подписать паспорт партии', done: true }
];

export const BtnGroupIcon = () => {
  const [cards, setCards] = useState(false);
  return (
    <div className={styles.group}>
      <div role="group" aria-label="Вид заданий">
        <ToggleButtonGroup>
          {[
            { label: 'Список', icon: <IconListAltOutlined24 />, cards: false, hint: 'По одному заданию в строке' },
            { label: 'Карточки', icon: <IconTableChart24 />, cards: true, hint: 'Задания в соседних колонках' }
          ].map(view => (
            <ToggleButtonGroup.Button
              key={view.label}
              active={cards === view.cards}
              onClick={() => setCards(view.cards)}
            >
              <ToggleButtonGroup.Button.Tooltip render={view.hint}>
                <span className={styles.iconLabel}>
                  <ToggleButtonGroup.Button.Icon>{view.icon}</ToggleButtonGroup.Button.Icon>
                  <ToggleButtonGroup.Button.Label>{view.label}</ToggleButtonGroup.Button.Label>
                </span>
              </ToggleButtonGroup.Button.Tooltip>
            </ToggleButtonGroup.Button>
          ))}
        </ToggleButtonGroup>
      </div>
      <ul className={cards ? styles.cards : styles.list}>
        {tasks.map(task => (
          <li key={task.title}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
};
BtnGroupIcon.storyName = 'Иконки и подсказки · Вид заданий';

export const BtnGroupIconBadge = () => {
  const [done, setDone] = useState(false);
  return (
    <div className={styles.group}>
      <div role="group" aria-label="Статус заданий">
        <ToggleButtonGroup>
          {[false, true].map(value => (
            <ToggleButtonGroup.Button key={String(value)} active={done === value} onClick={() => setDone(value)}>
              <ToggleButtonGroup.Button.Label>{value ? 'Готово' : 'В работе'}</ToggleButtonGroup.Button.Label>
              <ToggleButtonGroup.Button.Badge>
                {tasks.filter(task => task.done === value).length}
              </ToggleButtonGroup.Button.Badge>
            </ToggleButtonGroup.Button>
          ))}
        </ToggleButtonGroup>
      </div>
      <ul className={styles.list}>
        {tasks
          .filter(task => task.done === done)
          .map(task => (
            <li key={task.title}>{task.title}</li>
          ))}
      </ul>
    </div>
  );
};
BtnGroupIconBadge.storyName = 'Счётчики · Задания по статусу';

const fixedExample = { controls: { disable: true } };
BtnGroupSizes.parameters = fixedExample;
BtnGroupIcon.parameters = fixedExample;
BtnGroupIconBadge.parameters = fixedExample;
