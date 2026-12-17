import{j as t}from"./icons-CTa7H593.js";import{u,M as x,U as g}from"./blocks-BmaaZSto.js";import{P as b,T as N,C as m}from"./Tests-B3vUAEZ5.js";import{N as n}from"./index-BCQa7vo_.js";import{r as j}from"./iframe-CKMXUIBj.js";import{s,H as y,E as a}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as r}from"./index-CnWro7GK.js";import{a as v}from"./argsTypes-DChhv9xD.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const p="NotificationItem",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",C=()=>{const[o,i]=j.useState(0),e=f=>o===f;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(y,{title:p,description:"Строка категории уведомлений — текст слева, счётчик-бейдж справа. Кликабельна, доступна с клавиатуры. Чаще всего используется как кирпичик для собственной выпадающей панели, которая появляется при наведении на колокольчик в Header. Подойдёт и как самостоятельный элемент в любых списках — внутри Drawer, Dialog или собственного layout.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${p}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:e(0),onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:e(1),onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:e(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:280,description:"Откройте список уведомлений в шапке и выберите категорию.",code:`import { useState } from 'react';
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
`,t.jsx(g,{children:t.jsx(m.Provider,{value:n,children:t.jsx(C,{})})})]})}function xo(o={}){const{wrapper:i}={...u(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(l,{...o})}):l()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xo as default};
