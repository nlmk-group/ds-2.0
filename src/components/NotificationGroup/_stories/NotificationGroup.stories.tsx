import React from 'react';

import { Box, NotificationCard, NotificationGroup } from '@components/index';

import styles from '@components/_storybook/styles.module.scss';

import { INotificationGroupProps } from '../types';
import { argsTypes } from './argsTypes';
import NotificationInbox from './NotificationInbox';
import inboxSource from './NotificationInbox.tsx?raw';

const WrapperDecorator = (Story: any) => {
  return (
    <Box alignItems="flex-start" justifyContent="center" st={{ padding: '16px' }} className={styles.wrapper}>
      <Story />
    </Box>
  );
};

export default {
  title: 'Components/NotificationGroup/Stories',
  component: NotificationGroup,
  decorators: [WrapperDecorator],
  argTypes: argsTypes
};

const body1 =
  'Сервис «График отпусков». Добрый день, Иван Петрович. Мария Смирнова делегировала вам согласование графика отпусков на 2026 год по сотрудникам отдела маркетинга. Подробная информация доступна по ссылке. Обратите, пожалуйста, внимание на сроки согласования.';
const body2 =
  'Открыта запись на курс «Эффективное общение в команде». Обучение состоится онлайн 20 апреля с 10:00 до 17:00. Количество мест ограничено — успейте записаться до 18 апреля.';
const body3 =
  'Бухгалтерия сформировала справку 2-НДФЛ за 2025 год. Документ доступен для скачивания в личном кабинете. Электронная подпись действительна в течение 30 дней.';
const body4 =
  'Ваша заявка на удалённую работу 15 апреля одобрена руководителем. Не забудьте заранее подготовить доступ к корпоративным сервисам через VPN.';

const cards = [
  <NotificationCard
    key="1"
    title="Планирование графика отпусков на следующий год"
    body={body1}
    timestamp="сегодня, 14:13"
    unread
  />,
  <NotificationCard
    key="2"
    title="Новый корпоративный курс доступен для записи"
    body={body2}
    timestamp="сегодня, 12:00"
    unread
  />,
  <NotificationCard key="3" title="Справка 2-НДФЛ за 2025 год готова" body={body3} timestamp="вчера, 18:30" />
];

export const DefaultNotificationGroup = (argTypes: INotificationGroupProps) => {
  const [open, setOpen] = React.useState<boolean>(argTypes.open ?? false);

  React.useEffect(() => {
    setOpen(argTypes.open ?? false);
  }, [argTypes.open]);

  return (
    <Box st={{ maxWidth: 772, width: '100%' }}>
      <NotificationGroup open={open} onOpenChange={setOpen}>
        {cards}
      </NotificationGroup>
    </Box>
  );
};

DefaultNotificationGroup.storyName = 'Группа уведомлений · NotificationGroup';
DefaultNotificationGroup.args = {
  open: false
};

export const NotificationGroupOpen = () => {
  return (
    <Box st={{ maxWidth: 772, width: '100%' }}>
      <NotificationGroup defaultOpen>{cards}</NotificationGroup>
    </Box>
  );
};

NotificationGroupOpen.storyName = 'NotificationGroup раскрытый по умолчанию';
NotificationGroupOpen.parameters = { controls: { disable: true } };

export const NotificationGroupTwo = () => {
  return (
    <Box st={{ maxWidth: 772, width: '100%' }}>
      <NotificationGroup>
        <NotificationCard title="Заявка на удалённую работу одобрена" body={body4} timestamp="сегодня, 14:13" unread />
        <NotificationCard
          title="Подтвердите участие в тренинге"
          body="Требуется подтверждение участия в тренинге по тайм-менеджменту 22 апреля."
          timestamp="сегодня, 12:00"
        />
      </NotificationGroup>
    </Box>
  );
};

NotificationGroupTwo.storyName = 'NotificationGroup из 2 карточек';
NotificationGroupTwo.parameters = { controls: { disable: true } };

export const NotificationGroupInDrawer = () => <NotificationInbox />;
NotificationGroupInDrawer.storyName = 'Центр уведомлений в Drawer';
NotificationGroupInDrawer.parameters = {
  docs: { source: { code: inboxSource.replace("'@components/index'", "'@nlmk/ds-2.0'") } }
};
