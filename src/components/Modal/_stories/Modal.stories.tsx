import React, { useId, useState } from 'react';
import { createPortal } from 'react-dom';

import { Button, Input, Typography } from '@components/index';
import { Meta } from '@storybook/react-vite';

import styles from './Modal.module.scss';

import Modal from '..';
import { IModalProps } from '../types';
import { argsTypes } from './argsTypes';

export default {
  title: 'Components/Modal/Stories',
  component: Modal,
  argTypes: { ...argsTypes, isOpen: { control: false }, children: { control: false } }
} as Meta<typeof Modal>;

function StoryModal({ className, ...props }: IModalProps) {
  return createPortal(
    <Modal {...props} className={[styles.dialog, className].filter(Boolean).join(' ')} />,
    document.body
  );
}

export const ModalDefault = (args: IModalProps) => {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState('Плановая проверка');
  const [draft, setDraft] = useState(saved);
  const id = useId();
  const close = () => {
    setOpen(false);
    args.onClose?.();
  };
  return (
    <div className={styles.example}>
      <Typography>Название заявки: {saved}</Typography>
      <Button
        type="button"
        onClick={() => {
          setDraft(saved);
          setOpen(true);
        }}
      >
        Изменить название
      </Button>
      <StoryModal {...args} isOpen={open} onClose={close} aria-labelledby={id}>
        <form
          className={styles.content}
          onSubmit={event => {
            event.preventDefault();
            if (draft.trim()) {
              setSaved(draft.trim());
              close();
            }
          }}
        >
          <h2 id={id}>Редактирование заявки</h2>
          <Input
            label="Название заявки"
            aria-label="Название"
            value={draft}
            onChange={event => setDraft(event.target.value)}
          />
          <div className={styles.actions}>
            <Button type="submit" disabled={!draft.trim()}>
              Сохранить
            </Button>
            <Button type="button" variant="secondary" onClick={close}>
              Отменить
            </Button>
          </div>
        </form>
      </StoryModal>
    </div>
  );
};
ModalDefault.storyName = 'Редактирование заявки';

const steps = [
  'Проверить номер партии',
  'Сверить маркировку',
  'Осмотреть поверхность',
  'Проверить комплектность',
  'Записать результаты',
  'Передать образец в лабораторию'
];
type DetailsProps = {
  args: IModalProps;
  title: string;
  trigger: string;
  description: string;
  children: React.ReactNode;
};
function Details({ args, title, trigger, description, children }: DetailsProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const close = () => {
    setOpen(false);
    args.onClose?.();
  };
  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        {trigger}
      </Button>
      <StoryModal {...args} isOpen={open} onClose={close} aria-labelledby={id}>
        <div className={styles.content}>
          <h2 id={id}>{title}</h2>
          <p>{description}</p>
          {children}
          <div className={styles.actions}>
            <Button type="button" onClick={close}>
              Готово
            </Button>
          </div>
        </div>
      </StoryModal>
    </>
  );
}

export const ModalScroll = (args: IModalProps) => (
  <Details
    args={args}
    trigger="Открыть инструкцию"
    title="Приёмка партии"
    description="До передачи партии на склад выполните шесть проверок."
  >
    <ol className={styles.steps}>
      {steps.map(step => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  </Details>
);
ModalScroll.storyName = 'Инструкция с блокировкой прокрутки страницы';
ModalScroll.args = { disablePageScroll: true };

export const DraggableModal = (args: IModalProps) => (
  <Details
    args={args}
    trigger="Открыть данные смены"
    title="Данные смены"
    description="Перетащите окно за маркер сверху, чтобы видеть данные под ним."
  >
    <Typography>Цех №2 · Смена А · 08:00–16:00</Typography>
  </Details>
);
DraggableModal.storyName = 'Перемещение окна';
DraggableModal.args = { isDraggable: true };

export const ResizableModal = (args: IModalProps) => (
  <Details
    args={args}
    trigger="Открыть заключение"
    title="Заключение лаборатории"
    description="Потяните за нижний правый угол, чтобы изменить размер окна."
  >
    <Typography>
      Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный
      цех.
    </Typography>
  </Details>
);
ResizableModal.storyName = 'Изменение размера окна';
ResizableModal.args = { isResizable: true };

export const ModalBottomSheet = (args: IModalProps) => (
  <Details
    args={args}
    trigger="Открыть параметры смены"
    title="Параметры смены"
    description="На экранах меньше 600px окно открывается нижней шторкой и закрывается свайпом вниз."
  >
    <Typography>Цех №2 · Смена Б · 16:00–00:00</Typography>
  </Details>
);
ModalBottomSheet.storyName = 'Нижняя шторка на мобильных';
ModalBottomSheet.args = { mobileVariant: 'bottom-sheet', isDraggable: true };
