import{j as t}from"./icons-BBmS8kV3.js";import{u,M as x,U as g}from"./blocks-KjokNA_c.js";import{P as b,T as N,C as m}from"./Tests-nYmf37QA.js";import{N as n}from"./index-D0N7uijz.js";import{r as j}from"./iframe-BKmc9y2H.js";import{s,H as y,E as a}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as r}from"./index-C5FkhLuA.js";import{a as v}from"./argsTypes-B-Xg1apC.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const p="NotificationItem",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",C=()=>{const[o,i]=j.useState(0),e=f=>o===f;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(y,{title:p,description:"Строка категории уведомлений — текст слева, счётчик-бейдж справа. Кликабельна, доступна с клавиатуры. Чаще всего используется как кирпичик для собственной выпадающей панели, которая появляется при наведении на колокольчик в Header. Подойдёт и как самостоятельный элемент в любых списках — внутри Drawer, Dialog или собственного layout.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${p}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:e(0),onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:e(1),onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:e(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:280,description:"Откройте список уведомлений в шапке и выберите категорию.",code:`import { useState } from 'react';
import { Box, Header, NotificationItem, Typography } from '@nlmk/ds-2.0';

export default function Notifications() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState('');
  const items = [
    { label: 'На согласование', count: 2 },
    { label: 'Для ознакомления', count: 7 }
  ];

  return (
    <Box flexDirection="column" gap={12} width="100%">
      <Header title="Рабочий кабинет" showNotification notificationAmount={9}
        onNotificationClick={() => setOpen(current => !current)} />
      {open && items.map(item => (
        <NotificationItem key={item.label} label={item.label} count={item.count}
          active={category === item.label} onClick={setCategory} />
      ))}
      {category && <Typography>Выбрана категория «{category}»</Typography>}
    </Box>
  );
}`}),t.jsx(a,{minHeight:200,description:"NotificationItem по умолчанию.",code:`import { NotificationItem } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 270 }}>
    <NotificationItem label="Отпуска и отгулы" count={4} active onClick={(v) => console.log(v)} />
    <NotificationItem label="Обучение и развитие" count={12} onClick={(v) => console.log(v)} />
    <NotificationItem label="Корпоративные новости" count={150} badgeColor="brand" />
    <NotificationItem label="Прокатное производство" count={0} />
  </div>
)`}),t.jsx(b,{argsTypes:v})]}),o==1&&t.jsx(h,{url:c}),o==2&&t.jsx(N,{componentName:p})]})};function l(o){return m||d("ComponentReference",!1),m.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(x,{title:"Components/NotificationItem/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434"},jest:["NotificationItem.test.tsx"]}}),`
`,t.jsx(g,{children:t.jsx(m.Provider,{value:n,children:t.jsx(C,{})})})]})}function uo(o={}){const{wrapper:i}={...u(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(l,{...o})}):l()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{uo as default};
