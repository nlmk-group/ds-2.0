const e={children:{description:"Карточки уведомлений (обычно NotificationCard)",table:{type:{summary:"ReactNode"}},control:{type:null}},open:{description:"Состояние раскрытия группы",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}},control:{type:"boolean"}},onOpenChange:{description:"Коллбек при смене состояния раскрытия",table:{type:{summary:"(open: boolean) => void"}},action:"onOpenChange"},className:{description:"Дополнительный CSS класс",table:{type:{summary:"string"}},control:{type:"text"}},style:{description:"Inline стили",table:{type:{summary:"CSSProperties"}},control:{type:"object"}}},t=`import React, { useState } from 'react';

import { Box, Button, Drawer, NotificationCard, NotificationGroup, Switch, Tabs, Typography } from '@components/index';

const folders = ['Задачи', 'События'];
const initialMessages = [
  {
    id: 'schedule',
    folder: 'Задачи',
    title: 'Согласовать график смен',
    body: 'Диспетчер обновил расписание участка №2 на следующую неделю.',
    time: 'сегодня, 14:13',
    unread: true
  },
  {
    id: 'batch',
    folder: 'Задачи',
    title: 'Проверить паспорт партии',
    body: 'Лаборатория приложила результаты испытаний к партии №248.',
    time: 'сегодня, 11:40',
    unread: true
  },
  {
    id: 'shift',
    folder: 'Задачи',
    title: 'Передать журнал смены',
    body: 'Журнал передан мастеру следующей смены.',
    time: 'вчера, 16:00',
    unread: false
  },
  {
    id: 'ready',
    folder: 'События',
    title: 'Отчёт готов',
    body: 'Сводка по отгрузкам за неделю сформирована.',
    time: 'сегодня, 09:30',
    unread: true
  }
];

export default function NotificationInbox() {
  const [open, setOpen] = useState(false);
  const [folder, setFolder] = useState(folders[0]);
  const [onlyUnread, setOnlyUnread] = useState(true);
  const [messages, setMessages] = useState(initialMessages);
  const items = messages.filter(message => message.folder === folder);
  const visible = items.filter(message => !onlyUnread || message.unread);
  const unreadCount = messages.filter(message => message.unread).length;
  const markFolderRead = () =>
    setMessages(previous =>
      previous.map(message => (message.folder === folder ? { ...message, unread: false } : message))
    );

  return (
    <>
      <Button type="button" endBadge={String(unreadCount)} onClick={() => setOpen(true)}>
        Открыть уведомления
      </Button>
      <Drawer
        isOpen={open}
        aria-label="Уведомления"
        onClose={() => setOpen(false)}
        position="right"
        width="min(480px, 100%)"
        overlay
        isViewCloseButton
      >
        <Box flexDirection="column" gap={16} st={{ padding: 24, color: 'var(--steel-90)' }}>
          <Typography variant="Heading2">Уведомления</Typography>
          <Tabs>
            {folders.map(name => (
              <Tabs.Tab
                key={name}
                label={name}
                active={folder === name}
                onClick={() => setFolder(name)}
                hasBadge
                badgeChildren={messages.filter(message => message.folder === name && message.unread).length}
              />
            ))}
          </Tabs>
          <Switch label="Только непрочитанные" checked={onlyUnread} onChange={() => setOnlyUnread(value => !value)} />
          {visible.length ? (
            <NotificationGroup key={folder} defaultOpen>
              {visible.map(message => (
                <NotificationCard
                  key={message.id}
                  title={message.title}
                  body={message.body}
                  timestamp={message.time}
                  unread={message.unread}
                />
              ))}
            </NotificationGroup>
          ) : (
            <p role="status">В этой вкладке нет непрочитанных уведомлений.</p>
          )}
          <div>
            <Button
              type="button"
              variant="secondary"
              size="s"
              disabled={!items.some(message => message.unread)}
              onClick={markFolderRead}
            >
              Прочитать все во вкладке
            </Button>
          </div>
        </Box>
      </Drawer>
    </>
  );
}
`;export{e as a,t as i};
