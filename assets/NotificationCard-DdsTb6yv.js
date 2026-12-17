import{j as t}from"./icons-CTa7H593.js";import{u as x,M as f,U as g}from"./blocks-BmaaZSto.js";import{P as b,T as C,C as n}from"./Tests-B3vUAEZ5.js";import{N as m}from"./index-DfiIb74i.js";import{r as y}from"./iframe-CKMXUIBj.js";import{s as p,H as h,E as i}from"./Header-DskoMHD-.js";import{F as j}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as r}from"./index-CnWro7GK.js";import{a as B}from"./argsTypes-Czz-eC22.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const N=`import { useState } from 'react';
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
`,t.jsx(g,{children:t.jsx(n.Provider,{value:m,children:t.jsx(k,{})})})]})}function fe(e={}){const{wrapper:o}={...x(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(c,{...e})}):c()}function l(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{fe as default};
