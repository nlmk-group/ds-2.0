import{j as t}from"./icons-Bxu0fHTk.js";import{u as x,M as f,U as g}from"./blocks-BVi8fu1i.js";import{P as b,T as C,C as n}from"./Tests-B9Lz38xR.js";import{N as m}from"./index-Ds-2XFdw.js";import{r as y}from"./iframe-CnslZqWi.js";import{s as p,H as h,E as i}from"./Header-B-iapbzz.js";import{F as j}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as r}from"./index-COjEWgVk.js";import{a as B}from"./argsTypes-Czz-eC22.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const N=`import { useState } from 'react';
import { Box, Button, Drawer, IconCloseOutlined24, NotificationCard, Switch, Tabs, Typography } from '@nlmk/ds-2.0';

const sections = ['Задачи', 'Новости'];
const initialMessages = [
  { id: 1, section: 'Задачи', title: 'Согласуйте график отпусков', timestamp: 'Сегодня, 14:13', unread: true,
    body: 'Мария Смирнова отправила график на согласование. Проверьте даты отпусков сотрудников и замены на время их отсутствия. Передайте замечания руководителю до пятницы, чтобы отдел кадров успел утвердить график.' },
  { id: 2, section: 'Задачи', title: 'Заявка на пропуск согласована', timestamp: 'Вчера, 16:40', unread: false,
    body: 'Пропуск можно забрать на проходной с 08:00.' },
  { id: 3, section: 'Новости', title: 'Открыта запись на обучение', timestamp: 'Сегодня, 11:45', unread: true,
    body: 'В личном кабинете доступно расписание очных занятий на декабрь.' }
];

export default () => {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState(sections[0]);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const inSection = messages.filter(message => message.section === section);
  const visible = inSection.filter(message => !unreadOnly || message.unread);
  const unreadCount = (name: string) => messages.filter(message => message.section === name && message.unread).length;
  const markRead = () => setMessages(current => current.map(message =>
    message.section === section ? { ...message, unread: false } : message
  ));

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>Открыть уведомления</Button>
      <Drawer isOpen={open} onClose={() => setOpen(false)} width="min(560px, 100vw)"
        aria-label="Уведомления" isViewCloseButton={false}>
        <Box flexDirection="column" gap={16} p={4}>
          <Box alignItems="center" justifyContent="space-between" gap={8}>
            <Typography variant="Heading3">Уведомления</Typography>
            <Button type="button" size="s" variant="secondary" color="ghost" aria-label="Закрыть уведомления"
              iconButton={<IconCloseOutlined24 />} onClick={() => setOpen(false)} />
          </Box>
          <Tabs>
            {sections.map(name => (
              <Tabs.Tab key={name} label={name} active={name === section} onClick={() => setSection(name)}
                hasBadge={unreadCount(name) > 0} badgeChildren={unreadCount(name)} />
            ))}
          </Tabs>
          <Switch label="Только непрочитанные" checked={unreadOnly} onChange={setUnreadOnly} />
          {visible.map(({ id, title, body, timestamp, unread }) => (
            <NotificationCard key={id} title={title} body={body} timestamp={timestamp} unread={unread} />
          ))}
          {visible.length === 0 && <Typography role="status">Все сообщения в этом разделе прочитаны.</Typography>}
          {unreadCount(section) > 0 && (
            <Box>
              <Button type="button" size="s" variant="secondary" onClick={markRead}>Прочитать все в разделе</Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
};`,a="NotificationCard",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16720-15828",k=()=>{const[e,o]=y.useState(0),s=u=>e===u;return t.jsxs("div",{className:p.wrapper,children:[t.jsx(h,{title:a,description:"Большая карточка уведомления для истории в Drawer или Dialog. Содержит заголовок, текст и время, точкой помечает непрочитанные. Длинный текст автоматически сворачивается до двух строк — кнопка «Показать больше / Свернуть» появляется только если текст действительно обрезается, и раскрывает содержимое плавной анимацией в обе стороны.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${a}`,figmaLink:d}),t.jsx("div",{className:p.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:s(0),onClick:()=>o(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:s(1),onClick:()=>o(1)}),t.jsx(r.Tab,{label:"Тестирование",active:s(2),onClick:()=>o(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:260,description:"NotificationCard по умолчанию.",code:`import { Box, NotificationCard } from '@nlmk/ds-2.0';

export default () => (
  <Box st={{ maxWidth: 772 }}>
    <NotificationCard
      title="Планирование графика отпусков на следующий год"
      body="Сервис «График отпусков». Добрый день, Иван Петрович. Мария Смирнова делегировала вам согласование графика отпусков на 2026 год по сотрудникам отдела маркетинга. Подробная информация доступна по ссылке. Обратите, пожалуйста, внимание на сроки согласования — до 30 апреля."
      timestamp="сегодня, 14:13"
      unread
    />
  </Box>
)`}),t.jsx(i,{minHeight:200,description:"Пример с коротким текстом.",code:`import { Box, NotificationCard } from '@nlmk/ds-2.0';

export default () => (
  <Box st={{ maxWidth: 772 }}>
    <NotificationCard
      title="Заявка на отпуск одобрена"
      body="Руководитель согласовал ваш отпуск с 12 по 25 мая."
      timestamp="сегодня, 14:13"
    />
  </Box>
)`}),t.jsx(i,{stacked:!0,minHeight:260,description:"Центр уведомлений. Откройте панель, выберите раздел и отметьте сообщения как прочитанные.",code:N}),t.jsx(i,{minHeight:220,description:"Controlled режим с внешним состоянием раскрытия.",code:`import { useState } from 'react';
import { Box, NotificationCard } from '@nlmk/ds-2.0';

export default () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Box st={{ maxWidth: 772 }}>
      <NotificationCard
        title="Новый корпоративный курс доступен для записи"
        body="Открыта запись на курс «Эффективное общение в команде». Обучение состоится онлайн 20 апреля с 10:00 до 17:00. Количество мест ограничено — успейте записаться до 18 апреля."
        timestamp="сегодня, 14:13"
        expanded={expanded}
        onExpandedChange={setExpanded}
      />
    </Box>
  );
}`}),t.jsx(b,{argsTypes:B})]}),e==1&&t.jsx(j,{url:d}),e==2&&t.jsx(C,{componentName:a})]})};function c(e){return n||l("ComponentReference",!1),n.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(f,{title:"Components/NotificationCard/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16720-15828"},jest:["NotificationCard.test.tsx"]}}),`
`,t.jsx(g,{children:t.jsx(n.Provider,{value:m,children:t.jsx(k,{})})})]})}function ce(e={}){const{wrapper:o}={...x(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(c,{...e})}):c()}function l(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ce as default};
