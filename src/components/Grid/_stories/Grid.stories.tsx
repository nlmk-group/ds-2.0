import React, { useState } from 'react';

import Grid from '@components/Grid';
import { IGrid, TGridSize } from '@components/Grid/types';
import { ToggleButtonGroup, Typography } from '@components/index';

import styles from './GridStories.module.scss';

import { argsTypes } from './argsTypes';

export default {
  title: 'Components/Grid/Stories',
  component: Grid,
  decorators: [
    (Story: React.ComponentType) => (
      <div className={styles.example}>
        <Story />
      </div>
    )
  ],
  argTypes: argsTypes
};

const metrics = [
  { name: 'План смены', value: '1 200', unit: 'т' },
  { name: 'Выпущено', value: '960', unit: 'т' },
  { name: 'Выполнение', value: '80', unit: '%' }
];

export const GridDefault = (args: IGrid) => (
  <Grid {...args}>
    {metrics.map(metric => (
      <Grid key={metric.name} size={{ xs: 12, sm: 4 }}>
        <div className={styles.metric}>
          <Typography variant="Body2-Medium">{metric.name}</Typography>
          <div>
            <Typography variant="Heading2">{metric.value}</Typography>{' '}
            <Typography variant="Body1">{metric.unit}</Typography>
          </div>
        </div>
      </Grid>
    ))}
  </Grid>
);
GridDefault.args = { container: true, gap: 12 };
GridDefault.storyName = 'Равные колонки · Сводка смены';

export const SettingOneColumnWidth = () => (
  <Grid container gap={16}>
    <Grid size={{ xs: 12, md: 8 }}>
      <div className={styles.panel}>
        <Typography variant="Subheading2-Medium">Партия № 248</Typography>
        <Typography>Горячекатаный лист, сталь 09Г2С</Typography>
        <Typography variant="Body2">24 т · склад готовой продукции</Typography>
      </div>
    </Grid>
    <Grid size={{ xs: 12, md: 4 }}>
      <div className={styles.panel}>
        <Typography variant="Body2">Погрузка</Typography>
        <Typography variant="Subheading2-Medium">14:00–14:30</Typography>
        <Typography variant="Body2">Путь № 2</Typography>
      </div>
    </Grid>
  </Grid>
);
SettingOneColumnWidth.storyName = 'Две трети и треть · Отгрузка';

const stationNames = ['Резка', 'Прокатка', 'Отделка', 'Контроль качества', 'Упаковка', 'Отгрузка'];
const spans: Record<number, TGridSize> = { 1: 12, 2: 6, 3: 4 };

export const ColumnWrapping = () => {
  const [columns, setColumns] = useState(2);
  return (
    <div className={styles.wrapping}>
      <div className={styles.toolbar} role="group" aria-label="Колонок в строке">
        <Typography variant="Body2-Medium">Колонок в строке</Typography>
        <ToggleButtonGroup size="s">
          {[1, 2, 3].map(count => (
            <ToggleButtonGroup.Button
              key={count}
              active={count === columns}
              aria-pressed={count === columns}
              onClick={() => setColumns(count)}
            >
              <ToggleButtonGroup.Button.Label>{count}</ToggleButtonGroup.Button.Label>
            </ToggleButtonGroup.Button>
          ))}
        </ToggleButtonGroup>
      </div>
      <Grid container gap={8}>
        {stationNames.map(name => (
          <Grid key={name} size={spans[columns]}>
            <div className={styles.station}>
              <Typography variant="Body2-Medium">{name}</Typography>
            </div>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};
ColumnWrapping.storyName = 'Перенос колонок · Производственные участки';

export const GridOrientation = () => (
  <Grid.Column gap={0} className={styles.shifts}>
    {[
      { label: 'Дневная смена', hours: '08:00–20:00', team: 'Бригада № 1' },
      { label: 'Ночная смена', hours: '20:00–08:00', team: 'Бригада № 2' }
    ].map(shift => (
      <Grid.Row key={shift.label} gap={12} justifyContent="space-between" alignItems="center" className={styles.shift}>
        <Grid.Column gap={2}>
          <Typography variant="Body1-Medium">{shift.label}</Typography>
          <Typography variant="Body2">{shift.hours}</Typography>
        </Grid.Column>
        <Typography variant="Body2-Medium">{shift.team}</Typography>
      </Grid.Row>
    ))}
  </Grid.Column>
);
GridOrientation.storyName = 'Строки и вложенные колонки · Расписание';

const staticExample = { controls: { disable: true } };
SettingOneColumnWidth.parameters = staticExample;
ColumnWrapping.parameters = staticExample;
GridOrientation.parameters = staticExample;
