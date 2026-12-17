import{j as t}from"./icons-BVTK_0fk.js";import{u as x,M as f,U as g}from"./blocks-BVZXo54B.js";import{P as b,T as C,C as n}from"./Tests-6hm_MZZJ.js";import{N as m}from"./index-DeQELX2h.js";import{r as y}from"./iframe-CWxoAwKP.js";import{s as p,H as h,E as i}from"./Header-BZNi_Na9.js";import{F as j}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as r}from"./index-3GPezEHN.js";import{a as B}from"./argsTypes-Czz-eC22.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const N=`import { useState } from 'react';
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
