import React, { useState } from 'react';

import {
  Box,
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

import styles from '@components/_storybook/styles.module.scss';

import { argsTypes } from './argsTypes';

const WrapperDecorator = (Story: any) => (
  <Box
    alignItems="flex-start"
    justifyContent="flex-start"
    flexDirection="column"
    st={{ minHeight: '220px', maxWidth: '100%' }}
    className={styles.wrapper}
  >
    <Story />
  </Box>
);

const meta: Meta<IDensityProviderProps> = {
  title: 'Components/Density/Stories',
  component: DensityProvider,
  decorators: [WrapperDecorator],
  argTypes: argsTypes
};

export default meta;

const SELECT_OPTIONS = [
  { value: 'steel', label: 'Сталь горячекатаная' },
  { value: 'iron', label: 'Чугун литейный' },
  { value: 'zinc', label: 'Прокат оцинкованный' }
];

const ControlsShowcase = ({ title }: { title?: string }): JSX.Element => {
  const [text, setText] = useState('Плавка № 2481');
  const [material, setMaterial] = useState<string | number>('steel');
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);

  return (
    <Box flexDirection="column" gap={12} width="100%" st={{ minWidth: 0 }}>
      {title && <Typography variant="Body1-Bold">{title}</Typography>}
      <Box gap={12} flexWrap="wrap" alignItems="center">
        <Button type="button" size="m">
          Кнопка M
        </Button>
        <Button type="button" size="s" variant="secondary">
          Кнопка S
        </Button>
        <Button type="button" size="xs" variant="secondary">
          Кнопка XS
        </Button>
      </Box>
      <Box gap={12} flexWrap="wrap" alignItems="flex-start" width="100%">
        <Box st={{ flex: '1 1 200px', minWidth: 0 }}>
          <Input label="Номер плавки" value={text} onChange={e => setText(e.target.value)} />
        </Box>
        <Box st={{ flex: '1 1 200px', minWidth: 0 }}>
          <SimpleSelect label="Материал" value={material} onChange={setMaterial} withPortal>
            {SELECT_OPTIONS.map(item => (
              <OptionItem key={item.value} value={item.value} label={item.label}>
                {item.label}
              </OptionItem>
            ))}
          </SimpleSelect>
        </Box>
      </Box>
      <Box gap={16} flexWrap="wrap" alignItems="center">
        <Checkbox label="Проверено ОТК" checked={checked} onChange={e => setChecked(e.target.checked)} />
        <Switch label="Автоотправка" checked={enabled} onChange={() => setEnabled(prev => !prev)} />
      </Box>
    </Box>
  );
};

export const DensityDefault = (props: IDensityProviderProps): JSX.Element => (
  <DensityProvider {...props}>
    <ControlsShowcase />
  </DensityProvider>
);
DensityDefault.storyName = 'Плотность · Density';
DensityDefault.args = {
  density: EDensity.default
};

export const DensityTouch = (): JSX.Element => (
  <Box flexDirection="column" gap={24} width="100%" st={{ minWidth: 0 }}>
    <DensityProvider density={EDensity.default}>
      <ControlsShowcase title="Обычный режим (default: 40 / 32 / 28px)" />
    </DensityProvider>
    <DensityProvider density={EDensity.touch}>
      <ControlsShowcase title="Сенсорный режим (touch: 48 / 44 / 40px)" />
    </DensityProvider>
  </Box>
);
DensityTouch.storyName = 'Сравнение default и touch · Density';

export const DensityNested = (): JSX.Element => (
  <DensityProvider density={EDensity.touch}>
    <Box flexDirection="column" gap={16} width="100%" st={{ minWidth: 0 }}>
      <Typography variant="Body1-Bold">Внешняя панель терминала (touch)</Typography>
      <Box gap={12} flexWrap="wrap" alignItems="center">
        <Button type="button">Запустить линию</Button>
        <Button type="button" variant="secondary">
          Пауза
        </Button>
      </Box>
      <DensityProvider density={EDensity.default}>
        <Box
          p={16}
          flexDirection="column"
          gap={12}
          background="var(--steel-20)"
          borderRadius={6}
          width="100%"
          st={{ boxSizing: 'border-box', minWidth: 0 }}
        >
          <Typography variant="Body2-Bold">Вложенный компактный блок (default)</Typography>
          <Box gap={12} flexWrap="wrap" alignItems="center">
            <Button type="button" size="m">
              Кнопка 40px
            </Button>
            <Button type="button" size="s" variant="secondary">
              Кнопка 32px
            </Button>
          </Box>
        </Box>
      </DensityProvider>
    </Box>
  </DensityProvider>
);
DensityNested.storyName = 'Вложенное переопределение Density';

export const DensityInteractive = (): JSX.Element => {
  const [density, setDensity] = useState<TDensity>(EDensity.default);

  return (
    <Box flexDirection="column" gap={16} width="100%" st={{ minWidth: 0 }}>
      <ToggleButtonGroup size="s">
        {([EDensity.default, EDensity.touch, EDensity.auto] as TDensity[]).map(mode => (
          <ToggleButtonGroup.Button key={mode} active={density === mode} onClick={() => setDensity(mode)}>
            {mode}
          </ToggleButtonGroup.Button>
        ))}
      </ToggleButtonGroup>
      <DensityProvider density={density}>
        <ControlsShowcase title={`Активный режим: ${density}`} />
      </DensityProvider>
    </Box>
  );
};
DensityInteractive.storyName = 'Переключение режимов Density';
