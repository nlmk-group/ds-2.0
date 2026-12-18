import React, { useState } from 'react';

import { EBadgeColors } from '@components/Badge/enums';
import {
  Badge,
  Button,
  IconArticleOutlined24,
  IconStarFilled16,
  IconStarFilled24,
  IconStarOutlined16,
  IconStarOutlined24,
  SlideToggle,
  Typography
} from '@components/index';
import { Meta } from '@storybook/react-vite';

import style from './SlideToggle.module.scss';
import styles from '@components/_storybook/styles.module.scss';

import { ESizeMapping } from '../enum';
import { ISlideToggleBaseProps, ISlideToggleWithButtonProps } from '../types';
import argsTypes from './argsTypes';

const withWrapper = (Story: React.ComponentType) => (
  <div className={`${styles.wrapper} ${style.wrapper}`}>
    <Story />
  </div>
);

export default {
  title: 'Components/SlideToggle/Stories',
  component: SlideToggle,
  decorators: [withWrapper],
  parameters: { layout: 'padded' },
  argTypes: argsTypes
} as Meta<typeof SlideToggle>;

const inspectionNote = 'Осмотрите режущую кромку и защитный кожух. Запишите результат проверки в журнал смены.';

export const SlideToggleDefault = (args: ISlideToggleBaseProps): JSX.Element => {
  const [show, setShow] = useState<boolean>(false);
  return (
    <SlideToggle {...args} isShow={show} onToggle={() => setShow(!show)}>
      <Typography variant="Body2-Medium">{inspectionNote}</Typography>
    </SlideToggle>
  );
};
SlideToggleDefault.storyName = 'Раскрывающаяся панель · SlideToggle';
SlideToggleDefault.args = {
  title: 'Проверка оборудования перед запуском'
};

export const SlideToggleSizes = (args: ISlideToggleBaseProps): JSX.Element => {
  const [showDefault, setShowDefault] = useState<boolean>(false);
  const [showCompact, setShowCompact] = useState<boolean>(false);
  return (
    <>
      <SlideToggle
        {...args}
        title={args.title}
        isShow={showDefault}
        onToggle={() => setShowDefault(!showDefault)}
        size={ESizeMapping.default}
      >
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>
      <SlideToggle
        {...args}
        title={args.title}
        isShow={showCompact}
        onToggle={() => setShowCompact(!showCompact)}
        size={ESizeMapping.compact}
      >
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>
    </>
  );
};
SlideToggleSizes.storyName = 'SlideToggle с разными размерами';
SlideToggleSizes.args = {
  title: 'Заголовок'
};

export const SlideToggleWithButton = (args: ISlideToggleWithButtonProps): JSX.Element => {
  const [showDefault, setShowDefault] = useState<boolean>(false);
  const [showCompact, setShowCompact] = useState<boolean>(false);

  const [isCompactStarFilled, setIsCompactStarFilled] = useState(false);
  const [isDefaultStarFilled, setIsDefaultStarFilled] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    console.log('click', e);
  };

  const actionBlockCompact = (
    <div style={{ display: 'flex', alignItems: 'center', marginLeft: '4px', gap: '4px' }}>
      <Button
        type="button"
        onClick={e => {
          e.stopPropagation();
          handleClick(e);
          setIsCompactStarFilled(!isCompactStarFilled);
        }}
        size="s"
        style={{ padding: '4px' }}
        aria-label="Избранное"
        aria-pressed={isCompactStarFilled}
        startIcon={isCompactStarFilled ? <IconStarFilled16 /> : <IconStarOutlined16 />}
        color="ghost"
        variant="secondary"
      />
      <Badge size="s" color={args.badgeColor}>
        {args.badgeChildren}
      </Badge>
    </div>
  );

  const actionBlockDefault = (
    <div style={{ display: 'flex', alignItems: 'center', marginLeft: '4px', gap: '4px' }}>
      <Button
        type="button"
        onClick={e => {
          e.stopPropagation();
          handleClick(e);
          setIsDefaultStarFilled(!isDefaultStarFilled);
        }}
        color="ghost"
        variant="secondary"
        size="m"
        style={{ padding: '4px' }}
        aria-label="Избранное"
        aria-pressed={isDefaultStarFilled}
        startIcon={isDefaultStarFilled ? <IconStarFilled24 /> : <IconStarOutlined24 />}
      />
      <Badge size="l" color={args.badgeColor}>
        {args.badgeChildren}
      </Badge>
    </div>
  );

  return (
    <>
      <SlideToggle
        {...args}
        title={args.title}
        isShow={showDefault}
        onToggle={() => setShowDefault(!showDefault)}
        size={ESizeMapping.default}
        after={actionBlockDefault}
      >
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>

      <SlideToggle
        {...args}
        title={args.title}
        isShow={showCompact}
        onToggle={() => setShowCompact(!showCompact)}
        size={ESizeMapping.compact}
        after={actionBlockCompact}
      >
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>
    </>
  );
};
SlideToggleWithButton.storyName = 'SlideToggle с иконкой-кнопкой';
SlideToggleWithButton.args = {
  title: 'Заголовок',
  badgeChildren: '1',
  badgeColor: EBadgeColors.error
};
SlideToggleWithButton.argTypes = {
  badgeColor: {
    description: 'Заливка Badge',
    options: Object.values(EBadgeColors),
    control: { type: 'select' }
  },
  badgeChildren: {
    description: 'Содержимое Badge',
    control: { type: 'text' }
  }
};

export const SlideToggleCustomized = (args: ISlideToggleBaseProps): JSX.Element => {
  const [expanded, setExpanded] = useState(true);

  return (
    <SlideToggle
      {...args}
      className={style.inspection}
      isShow={expanded}
      onToggle={() => setExpanded(open => !open)}
      title={
        <span className={style.inspectionTitle}>
          <IconArticleOutlined24 />
          <Typography variant="Body1-Bold">{args.title}</Typography>
        </span>
      }
      after={<Badge color="success">Принята</Badge>}
    >
      <Typography>Толщина листа 4 мм. Отклонений по результатам входного контроля нет.</Typography>
    </SlideToggle>
  );
};
SlideToggleCustomized.storyName = 'Приёмка партии · заголовок со статусом';
SlideToggleCustomized.args = {
  title: 'Партия № 418'
};
