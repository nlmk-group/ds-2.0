import React, { ChangeEvent, useEffect, useState } from 'react';

import { Box, Radio, Typography } from '@components/index';

import styles from '@components/_storybook/styles.module.scss';

import { ERadioColors } from '../enums';
import { IRadioProps } from '../types';
import { argsTypes } from './argsTypes';

const withPadding = (Story: () => JSX.Element) => <div className={styles.wrapper}>{<Story />}</div>;

export default {
  title: 'Components/Radio/Stories',
  component: Radio,
  decorators: [withPadding],
  argTypes: argsTypes
};

export const RadioDefault = ({ checked: initialChecked, ...args }: IRadioProps): JSX.Element => {
  const name = React.useId();
  const [checked, setChecked] = useState(initialChecked ? args.value : '');

  useEffect(() => {
    setChecked(initialChecked ? args.value : '');
  }, [initialChecked, args.value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.value);
    args.onChange?.(event);
  };

  const selectedLabel = checked === 'option 2' ? 'Москва' : args.label;

  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, color: 'var(--steel-90)' }}>
      <legend>Площадка отгрузки</legend>
      <Box flexDirection="column" gap="8px">
        <Radio name={name} {...args} checked={checked === args.value} onChange={handleChange} />
        <Radio
          name={args.name ?? name}
          checked={checked === 'option 2'}
          onChange={handleChange}
          value="option 2"
          label="Москва"
        />
        <Typography variant="Body1-Bold" color="var(--steel-90)">
          Площадка: {checked ? selectedLabel : 'не выбрана'}
        </Typography>
      </Box>
    </fieldset>
  );
};

RadioDefault.storyName = 'Переключатель вариантов · Radio';
RadioDefault.args = {
  value: 'option 1',
  label: 'Липецк',
  checked: false
};

export const RadioColors = (): JSX.Element => {
  const name = React.useId();
  const [selected, setSelected] = useState(ERadioColors.brand);
  const options = [
    { value: ERadioColors.brand, label: 'Ожидает проверки' },
    { value: ERadioColors.success, label: 'Соответствует требованиям' },
    { value: ERadioColors.warning, label: 'Нужна повторная проба' },
    { value: ERadioColors.error, label: 'Обнаружен дефект' }
  ];

  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, color: 'var(--steel-90)' }}>
      <legend>Результат контроля партии</legend>
      <Box flexDirection="column" gap={12}>
        {options.map(({ value, label }) => (
          <Radio
            key={value}
            name={name}
            color={value}
            value={value}
            label={label}
            checked={selected === value}
            onChange={() => setSelected(value)}
          />
        ))}
      </Box>
    </fieldset>
  );
};

RadioColors.storyName = 'Статус проверки';
RadioColors.parameters = { controls: { disable: true } };
