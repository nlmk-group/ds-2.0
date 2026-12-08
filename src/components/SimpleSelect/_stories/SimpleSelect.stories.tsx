import React, { useState } from 'react';

import { customInputColors, sizesMappingInput } from '@components/declaration';
import { Box, IconSelectionContains24, OptionItem, SimpleSelect, Typography } from '@components/index';
import { Meta } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import styles from './SimpleSelect.module.scss';

import { ISelectProps } from '../types';
import { argsTypes } from './argsTypes';

const withWrapper = (Story: any) => <div className={styles.wrapper}>{<Story />}</div>;

const options = [
  { value: 'steel', label: 'High-Strength Low-Alloy Steel' },
  { value: 'aluminum', label: 'Aluminum' },
  { value: 'copper', label: 'Copper', disabled: true },
  { value: 'nickel', label: 'Nickel' },
  { value: 'zinc', label: 'Zinc' },
  { value: 'lead', label: 'Lead' },
  { value: 'tin', label: 'Tin' }
];

export default {
  title: 'Components/SimpleSelect/Stories',
  component: SimpleSelect,
  argTypes: argsTypes,
  decorators: [withWrapper],
  parameters: {
    actions: { argTypesRegex: '^on.*' },
    docs: {
      description: {
        component:
          'Все примеры адаптивны: Desktop ≥992px — Dropdown, Tablet 768–991px — Popover, Mobile <768px — Bottom Sheet. Переключайте устройство в Toolbar: выбранное значение сохраняется.'
      }
    }
  }
};

export const SelectDefault = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');

  const handleReset = () => {
    setValue('');
    if (args.onReset) {
      args.onReset();
    }
  };

  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
        onReset={args.reset ? handleReset : undefined}
        reset={args.reset}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label} disabled={disabled}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};

SelectDefault.args = {
  label: 'Select по умолчанию'
} as Partial<ISelectProps>;
SelectDefault.storyName = 'Одиночный выбор · SimpleSelect';

export const SelectWithSearch = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label} disabled={disabled}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};

SelectWithSearch.args = {
  label: 'Select с поиском',
  searchable: true
};
SelectWithSearch.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectWithSearch.storyName = 'Select с поиском';

export const SelectDisabled = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};

SelectDisabled.args = {
  label: 'Disabled',
  disabled: true
};
SelectDisabled.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectDisabled.storyName = 'Заблокированный Select';

export const SelectWithSelectionCallback = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || 'apple');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
          action('onSelectionChange')(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};
SelectWithSelectionCallback.args = {
  label: 'Обработчик при выборе'
};
SelectWithSelectionCallback.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectWithSelectionCallback.storyName = 'Select с коллбэком при выборе';

export const SelectCompact = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};
SelectCompact.args = {
  label: 'Размер s',
  size: sizesMappingInput.s
};
SelectCompact.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectCompact.storyName = 'Select компактный';

export const SelectScrollingItems = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};
SelectScrollingItems.args = {
  label: 'Скролл',
  scrollingItems: 2
};
SelectScrollingItems.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectScrollingItems.storyName = 'Select с настройкой скролла';

export const SelectSuccess = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};
SelectSuccess.args = {
  label: 'Цвет success',
  color: customInputColors.success
};
SelectSuccess.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectSuccess.storyName = 'Select в состоянии success';

export const SelectWarning = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};
SelectWarning.args = {
  label: 'Цвет warning',
  color: customInputColors.warning
};
SelectWarning.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectWarning.storyName = 'Select в состоянии warning';

export const SelectError = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {options.map(({ value, label, disabled }) => (
          <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>
        ))}
      </SimpleSelect>
    </div>
  );
};
SelectError.args = {
  label: 'Цвет error',
  color: customInputColors.error
};
SelectError.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectError.storyName = 'Select в состоянии error';

export const SelectEmpty = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div className={styles.example}>
      <SimpleSelect
        {...args}
        value={value}
        onChange={newValue => {
          setValue(newValue);
          args.onChange && args.onChange(newValue);
        }}
      >
        {/* No options */}
      </SimpleSelect>
    </div>
  );
};
SelectEmpty.args = {
  label: 'Пустой select'
};
SelectEmpty.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectEmpty.storyName = 'Select пустой';

export const SelectWithCustomOptions = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return (
    <SimpleSelect
      {...args}
      value={value}
      onChange={newValue => {
        setValue(newValue);
        args.onChange && args.onChange(newValue);
      }}
    >
      {options.map(({ value, label, disabled }) => (
        <OptionItem key={value} value={value} label={label} disabled={disabled} className={styles.customOption}>
          <Box alignItems="center" justifyContent="space-between" width="100%">
            <IconSelectionContains24 />
            <Box flexDirection="column" alignItems="center" gap="4px">
              <Typography variant="Body1-Medium">{label}</Typography>
              <Typography variant="Caption" color="success">
                Дополнительное описание {label}
              </Typography>
            </Box>
            <IconSelectionContains24 />
          </Box>
        </OptionItem>
      ))}
    </SimpleSelect>
  );
};
SelectWithCustomOptions.args = {
  label: 'Select со стилизованными OptionItems'
};
SelectWithCustomOptions.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectWithCustomOptions.storyName = 'Select со стилизованными OptionItems';

export const SelectWithDisplayValue = (args: ISelectProps): JSX.Element => {
  const [paginationValue, setPaginationValue] = useState('10');

  const pageSizes = [10, 20, 30, 50, 100];

  const generateDisplayValue = (val: string) => {
    if (!val) return '';
    const num = Number(val);
    return `${num} записей на странице`;
  };

  const handleReset = () => {
    setPaginationValue('');
    args.onReset && args.onReset();
  };

  return (
    <SimpleSelect
      {...args}
      value={paginationValue}
      displayValue={generateDisplayValue(paginationValue)}
      onChange={newValue => {
        setPaginationValue(newValue.toString());
        args.onChange && args.onChange(newValue);
      }}
      onReset={handleReset}
      reset
      label="Количество записей"
    >
      {pageSizes.map(pageSize => (
        <OptionItem key={pageSize} value={pageSize.toString()} label={pageSize.toString()}>
          <Typography variant="Body1-Medium">{pageSize} записей</Typography>
        </OptionItem>
      ))}
    </SimpleSelect>
  );
};

SelectWithDisplayValue.args = {
  label: 'Select с кастомным displayValue'
};
SelectWithDisplayValue.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};
SelectWithDisplayValue.storyName = 'Select с кастомным displayValue';

export const SelectReadOnly = SelectDefault.bind({});
SelectReadOnly.args = { label: 'Материал', readOnly: true };
SelectReadOnly.storyName = 'Select только для чтения';

export const SelectLoading = SelectDefault.bind({});
SelectLoading.args = { label: 'Материал', loading: true };
SelectLoading.storyName = 'Select с загрузкой';

export const SelectLongList = (args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState<string | number>(args.value || '');
  return (
    <SimpleSelect
      {...args}
      value={value}
      onChange={next => {
        setValue(next);
        args.onChange?.(next);
      }}
    >
      {Array.from({ length: 100 }, (_, n) => (
        <OptionItem key={n} value={n} label={`Материал ${n + 1}`} />
      ))}
    </SimpleSelect>
  );
};
SelectLongList.args = { label: 'Материал' };
SelectLongList.storyName = 'Select с длинным списком';
