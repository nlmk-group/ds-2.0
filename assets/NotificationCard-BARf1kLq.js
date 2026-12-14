import{j as t}from"./icons-BBmS8kV3.js";import{u as x,M as f,U as g}from"./blocks-KjokNA_c.js";import{P as b,T as C,C as n}from"./Tests-nYmf37QA.js";import{N as m}from"./index-6u_LSBPk.js";import{r as y}from"./iframe-BKmc9y2H.js";import{s as p,H as h,E as i}from"./Header-Bnd9vDEc.js";import{F as j}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as r}from"./index-C5FkhLuA.js";import{a as B}from"./argsTypes-Czz-eC22.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const N=`import { useState } from 'react';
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
`,t.jsx(g,{children:t.jsx(n.Provider,{value:m,children:t.jsx(k,{})})})]})}function xe(e={}){const{wrapper:o}={...x(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(c,{...e})}):c()}function l(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xe as default};
