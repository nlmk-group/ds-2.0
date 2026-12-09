import{j as t}from"./icons-Bxu0fHTk.js";import{u,M as x,U as g}from"./blocks-BVi8fu1i.js";import{P as b,T as N,C as m}from"./Tests-B9Lz38xR.js";import{N as n}from"./index-DT2ALmfR.js";import{r as j}from"./iframe-CnslZqWi.js";import{s,H as y,E as a}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as r}from"./index-COjEWgVk.js";import{a as v}from"./argsTypes-CwSz4cXb.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const p="NotificationItem",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",C=()=>{const[o,i]=j.useState(0),e=f=>o===f;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(y,{title:p,description:"Строка категории уведомлений — текст слева, счётчик-бейдж справа. Кликабельна, доступна с клавиатуры. Чаще всего используется как кирпичик для собственной выпадающей панели, которая появляется при наведении на колокольчик в Header. Подойдёт и как самостоятельный элемент в любых списках — внутри Drawer, Dialog или собственного layout.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${p}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:e(0),onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:e(1),onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:e(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:280,description:"Откройте список уведомлений в шапке и выберите категорию.",code:`import { useState } from 'react';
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
`,t.jsx(g,{children:t.jsx(m.Provider,{value:n,children:t.jsx(C,{})})})]})}function co(o={}){const{wrapper:i}={...u(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(l,{...o})}):l()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{co as default};
