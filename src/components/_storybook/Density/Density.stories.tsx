import React, { useEffect, useState } from 'react';

import {
  Badge,
  Button,
  Checkbox,
  DensityProvider,
  EDensity,
  IDensityProviderProps,
  Input,
  OptionItem,
  SimpleSelect,
  Switch,
  TDensity,
  ToggleButtonGroup,
  Typography
} from '@components/index';
import type { Meta } from '@storybook/react-vite';

import styles from './Density.module.scss';

const STEEL_GRADES = [
  { value: '09g2s', label: '09Г2С' },
  { value: 'st3sp', label: 'Ст3сп' },
  { value: '08ps', label: '08пс' }
];

const MODE_LABELS: Record<TDensity, { title: string; scale: string }> = {
  [EDensity.default]: { title: 'Обычный · default', scale: '40 / 32 / 28 px' },
  [EDensity.touch]: { title: 'Сенсорный · touch', scale: '48 / 44 / 40 px' },
  [EDensity.auto]: { title: 'Авто · auto', scale: 'pointer: coarse' }
};

const meta: Meta<IDensityProviderProps> = {
  title: 'Introduction/Density',
  component: DensityProvider,
  parameters: {
    layout: 'padded'
  },
  argTypes: {
    density: {
      description: 'Режим плотности: обычный (default), сенсорный (touch) или автоматический по типу указателя (auto)',
      options: [EDensity.default, EDensity.touch, EDensity.auto],
      control: { type: 'inline-radio' },
      table: {
        defaultValue: {
          summary: EDensity.default
        }
      }
    },
    children: {
      control: false,
      table: { disable: true }
    }
  }
};

export default meta;

const MeltFormCard = ({
  title,
  scale,
  density,
  headerAction
}: {
  title: string;
  scale?: string;
  density: TDensity;
  headerAction?: React.ReactNode;
}): JSX.Element => {
  const [meltNumber, setMeltNumber] = useState('2481-А');
  const [grade, setGrade] = useState<string | number>('09g2s');
  const [checked, setChecked] = useState(true);
  const [autoSend, setAutoSend] = useState(true);

  return (
    <section className={styles.card}>
      <div className={styles.cardHeader}>
        <Typography variant="Subheading3-Medium">{title}</Typography>
        {headerAction ??
          (scale && (
            <Badge color="grey" variant="outline" size="s" className={styles.scaleBadge}>
              {scale}
            </Badge>
          ))}
      </div>

      <DensityProvider density={density}>
        <div className={styles.cardBody}>
          <div className={styles.fields}>
            <div className={styles.field}>
              <Input label="Номер плавки" value={meltNumber} onChange={e => setMeltNumber(e.target.value)} />
            </div>
            <div className={styles.field}>
              <SimpleSelect label="Марка стали" value={grade} onChange={setGrade} withPortal>
                {STEEL_GRADES.map(item => (
                  <OptionItem key={item.value} value={item.value} label={item.label}>
                    {item.label}
                  </OptionItem>
                ))}
              </SimpleSelect>
            </div>
          </div>

          <div className={styles.toggles}>
            <Checkbox label="Проверено ОТК" checked={checked} onChange={e => setChecked(e.target.checked)} />
            <Switch label="Автоотправка" checked={autoSend} onChange={() => setAutoSend(prev => !prev)} />
          </div>

          <div className={styles.actions}>
            <Button type="button" size="m">
              Подтвердить
            </Button>
            <Button type="button" size="s" variant="secondary">
              Черновик
            </Button>
            <Button type="button" size="xs" color="grey" variant="secondary">
              Сбросить
            </Button>
          </div>
        </div>
      </DensityProvider>
    </section>
  );
};

export const DensityDefault = (props: IDensityProviderProps): JSX.Element => {
  const [density, setDensity] = useState<TDensity>(props.density ?? EDensity.default);

  useEffect(() => {
    if (props.density) {
      setDensity(props.density);
    }
  }, [props.density]);

  return (
    <div className={`${styles.page} ${styles.interactiveWrap}`}>
      <MeltFormCard
        title="Параметры плавки"
        density={density}
        headerAction={
          <ToggleButtonGroup size="s">
            {([EDensity.default, EDensity.touch, EDensity.auto] as TDensity[]).map(mode => (
              <ToggleButtonGroup.Button key={mode} active={density === mode} onClick={() => setDensity(mode)}>
                {mode}
              </ToggleButtonGroup.Button>
            ))}
          </ToggleButtonGroup>
        }
      />
    </div>
  );
};
DensityDefault.storyName = 'Плотность рабочего места';
DensityDefault.args = {
  density: EDensity.default
};

export const DensityTouch = (): JSX.Element => (
  <div className={styles.page}>
    <div className={styles.compareGrid}>
      <MeltFormCard title={MODE_LABELS.default.title} scale={MODE_LABELS.default.scale} density={EDensity.default} />
      <MeltFormCard title={MODE_LABELS.touch.title} scale={MODE_LABELS.touch.scale} density={EDensity.touch} />
    </div>
  </div>
);
DensityTouch.storyName = 'Сравнение default и touch';
DensityTouch.parameters = { controls: { disable: true } };

export const DensityNested = (): JSX.Element => {
  const [autoSync, setAutoSync] = useState(true);

  return (
    <div className={`${styles.page} ${styles.interactiveWrap}`}>
      <DensityProvider density={EDensity.touch}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <Typography variant="Subheading3-Medium">Пост управления линией</Typography>
            <Badge color="brand" variant="outline" size="s" className={styles.scaleBadge}>
              touch · 48 px
            </Badge>
          </div>
          <Typography variant="Body2" className={styles.subtitle}>
            Основные действия терминала увеличены под сенсорный экран, а служебная секция ниже остаётся компактной.
          </Typography>
          <div className={styles.nestedActions}>
            <Button type="button" size="m">
              Запустить линию
            </Button>
            <Button type="button" size="m" variant="secondary">
              Пауза
            </Button>
          </div>

          <DensityProvider density={EDensity.default}>
            <div className={styles.nestedBlock}>
              <div className={styles.cardHeader}>
                <Typography variant="Body1-Bold">Служебные настройки</Typography>
                <Badge color="grey" variant="outline" size="s" className={styles.scaleBadge}>
                  default · 40 / 32 px
                </Badge>
              </div>
              <Switch
                label="Автосинхронизация журнала"
                checked={autoSync}
                onChange={() => setAutoSync(prev => !prev)}
              />
              <div className={styles.nestedActions}>
                <Button type="button" size="m">
                  Применить
                </Button>
                <Button type="button" size="s" variant="secondary">
                  Сбросить
                </Button>
              </div>
            </div>
          </DensityProvider>
        </section>
      </DensityProvider>
    </div>
  );
};
DensityNested.storyName = 'Вложенное переопределение';
DensityNested.parameters = { controls: { disable: true } };
