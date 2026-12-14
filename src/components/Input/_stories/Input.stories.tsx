import React, { ChangeEvent, useEffect, useState } from 'react';

import { customInputColors } from '@components/declaration';
import { Box, Button, IconInfoOutlined24, IconSearchOutlined24, Tooltip } from '@components/index';
import { expect, fn } from 'storybook/test';
import { userEvent, waitFor, within } from 'storybook/test';

import styles from './Input.module.scss';

import Input from '..';
import { DefaultHelper, ErrorHelper, SuccessHelper, WarningHelper } from '../mock/helpers';
import { TInputProps } from '../types';
import argsTypes from './argsTypes';
import FormValidationExample from './FormValidationExample';
import formSource from './FormValidationExample.tsx?raw';

const labelText = 'Label';
const helperText = 'Helper text';

const withWrapper = (Story: any) => <div className={styles.wrapper}>{<Story />}</div>;

export default {
  title: 'Components/Input/Stories',
  component: Input,
  decorators: [withWrapper],
  argTypes: argsTypes
};

export const InputDefault = (args: TInputProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValue(e.target.value);
    args.onChange?.(e);
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    console.log('event blur: ', e);
    args.onBlur?.(e);
  };

  const handleReset = () => {
    setValue('');
    args.onReset?.();
  };

  useEffect(() => {
    setValue(args.value || '');
  }, [args.value]);

  return (
    <Input
      {...args}
      value={value}
      label={args.label || labelText}
      onChange={handleChange}
      onBlur={handleBlur}
      onReset={args.reset ? handleReset : undefined}
    />
  );
};

InputDefault.storyName = 'Поле ввода · Input';
InputDefault.args = {
  label: labelText,
  placeholder: '',
  value: '',
  reset: false
};

export const InputWithLabelHelperTextElement = () => {
  const messageHelper = {
    [customInputColors.default]: <DefaultHelper />,
    [customInputColors.error]: <ErrorHelper />,
    [customInputColors.warning]: <WarningHelper />,
    [customInputColors.success]: <SuccessHelper />
  };
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}
    >
      {Object.values(customInputColors).map((color: customInputColors) => (
        <Input key={color} label={labelText} helperText={messageHelper[color]} color={color} />
      ))}
    </div>
  );
};
InputWithLabelHelperTextElement.storyName = 'Input с лейблом, разным color и вспомогательным текстом в виде элемента';
InputWithLabelHelperTextElement.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputMultilineDefault = (): JSX.Element => <Input multiline />;
InputMultilineDefault.storyName = 'Textarea по умолчанию';
InputMultilineDefault.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputMultilineWithLabelAndHelperText = (): JSX.Element => (
  <div className={styles['column-wrapper']}>
    <Input multiline label={labelText} helperText={helperText} />
    <Input multiline label={labelText} helperText={<DefaultHelper />} />
  </div>
);
InputMultilineWithLabelAndHelperText.storyName = 'Textarea с лейблом и вспомогательным текстом';
InputMultilineWithLabelAndHelperText.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputMultilineResize = (): JSX.Element => <Input multiline label={labelText} resize />;
InputMultilineResize.storyName = 'Textarea со свойством ресайз';
InputMultilineResize.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputMultilineDisabled = (): JSX.Element => (
  <Input multiline label={labelText} helperText={helperText} disabled />
);
InputMultilineDisabled.storyName = 'Textarea в состоянии disabled';
InputMultilineDisabled.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputWithColored = (): JSX.Element => {
  const [colored, setColored] = useState(false);
  const [value, setValue] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValue(e.target.value);
    setColored(true);
  };

  const handleReset = () => {
    setValue('');
    setColored(false);
  };

  return (
    <>
      <Input label="Label" value={value} colored={colored} reset onChange={handleChange} onReset={handleReset} />
      <Button type="button" style={{ marginTop: '10px' }} onClick={() => setColored(false)}>
        Сохранить
      </Button>
    </>
  );
};
InputWithColored.storyName = 'Input с подсветкой';
InputWithColored.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputPseudoDefaultChecking = (): JSX.Element => {
  const [isPseudo, setIsPseudo] = useState(false);
  const [innerValue, setInnerValue] = useState('value');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInnerValue(e.target.value);
  };

  const handleReset = () => setInnerValue('');

  return (
    <>
      <Input
        pseudo={isPseudo}
        value={innerValue}
        label={labelText}
        reset
        onChange={handleChange}
        onReset={handleReset}
      />
      <Button type="button" onClick={() => setIsPseudo(!isPseudo)} style={{ marginTop: '10px' }}>
        Переключить
      </Button>
    </>
  );
};

InputPseudoDefaultChecking.args = {
  onChange: fn()
};
InputPseudoDefaultChecking.storyName = 'Переключение между Input и PseudoInput';
InputPseudoDefaultChecking.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

InputPseudoDefaultChecking.play = async ({ args, canvasElement }: { args: any; canvasElement: HTMLElement }) => {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole('button', { name: 'Переключить' }));
  args.onChange();
  await waitFor(() => expect(args.onChange).toHaveBeenCalled());
};

export const InputWithStartIcon = (): JSX.Element => {
  const [value, setValue] = useState('');

  return (
    <Input
      label="Поиск"
      value={value}
      startIcon={<IconSearchOutlined24 htmlColor="var(--steel-70)" />}
      placeholder="Введите запрос"
      onChange={e => setValue(e.target.value)}
    />
  );
};
InputWithStartIcon.storyName = 'Input с иконкой слева';
InputWithStartIcon.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputWithExternalHelpIcon = (): JSX.Element => {
  const [value, setValue] = useState('');

  return (
    <Box display="flex" alignItems="center" gap={8} width="100%" maxWidth={320}>
      <Box display="block" gap={0} st={{ flex: 1, minWidth: 0 }}>
        <Input label="Email" value={value} placeholder="steel@nlmk.com" onChange={e => setValue(e.target.value)} />
      </Box>
      <Box display="flex" st={{ lineHeight: 0 }}>
        <Tooltip description="Введите корпоративную почту">
          <IconInfoOutlined24 htmlColor="var(--steel-70)" />
        </Tooltip>
      </Box>
    </Box>
  );
};
InputWithExternalHelpIcon.storyName = 'Input с иконкой-подсказкой справа';
InputWithExternalHelpIcon.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputMultilineWithExternalHelpIcon = (): JSX.Element => {
  const [value, setValue] = useState('');

  return (
    <Box display="flex" alignItems="flex-start" gap={8} width="100%" maxWidth={320}>
      <Box display="block" gap={0} st={{ flex: 1, minWidth: 0 }}>
        <Input multiline label="Label" value={value} onChange={e => setValue(e.target.value)} />
      </Box>
      <Box display="flex" st={{ lineHeight: 0 }}>
        <Tooltip description="Подсказка к полю ввода">
          <IconInfoOutlined24 htmlColor="var(--steel-70)" />
        </Tooltip>
      </Box>
    </Box>
  );
};
InputMultilineWithExternalHelpIcon.storyName = 'Textarea с иконкой-подсказкой справа';
InputMultilineWithExternalHelpIcon.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const InputWithAllIcons = (): JSX.Element => {
  const [value, setValue] = useState('Поисковый запрос');

  return (
    <Input
      label="Поиск"
      value={value}
      startIcon={<IconSearchOutlined24 htmlColor="var(--steel-70)" />}
      icon={<IconSearchOutlined24 />}
      reset
      onChange={e => setValue(e.target.value)}
      onReset={() => setValue('')}
    />
  );
};
InputWithAllIcons.storyName = 'Input со всеми иконками';
InputWithAllIcons.parameters = {
  controls: { disable: true },
  previewTabs: { controls: { hidden: true } }
};

export const FormValidation = () => <FormValidationExample />;
FormValidation.storyName = 'Заявка со сводкой ошибок';
FormValidation.parameters = {
  docs: { source: { code: formSource.replace("'@components/index'", "'@nlmk/ds-2.0'") } }
};
