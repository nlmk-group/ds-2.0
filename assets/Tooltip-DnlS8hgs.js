import{j as o}from"./icons-Bxu0fHTk.js";import{u as b,M as y,U as h}from"./blocks-BVi8fu1i.js";import{P as g,T as B,C as n}from"./Tests-B9Lz38xR.js";import{T as s}from"./index-dLPr_oGS.js";import{r as j}from"./iframe-CnslZqWi.js";import{s as m,H as k,E as r}from"./Header-B-iapbzz.js";import{F as C}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as p}from"./index-COjEWgVk.js";import{a as A}from"./argsTypes-C4nLJv9-.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const e=`{{
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '12px',
  padding: '30px',
  margin: '0 auto',
  height: '180px',
  color: 'var(--steel-90)'
}}`,a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=560-4267",I=()=>{const[t,i]=j.useState(0),d=`import { Tooltip, Button } from '@nlmk/ds-2.0';

const App = () => (
  <div style=${e}>
    <Tooltip description="Сюда вы можете добавить текст подсказки для компонента">
      <Button variant="secondary">Наведи на меня курсор</Button>
    </Tooltip>
  </div>
);

export default App;
`,u=`import { Tooltip, Button } from '@nlmk/ds-2.0';

const App = () => (
  <div style=${e}>
    <Tooltip placement="top" description="Tooltip on top">
      <Button variant="secondary">Сверху</Button>
    </Tooltip>
    <Tooltip placement="bottom" description="Tooltip on bottom">
      <Button variant="secondary">Снизу</Button>
    </Tooltip>
    <Tooltip placement="left" description="Tooltip on left">
      <Button variant="secondary">Слева</Button>
    </Tooltip>
    <Tooltip placement="right" description="Tooltip on right">
      <Button variant="secondary">Справа</Button>
    </Tooltip>
  </div>
);

export default App;
`,T=`import { Tooltip, Button } from '@nlmk/ds-2.0';

const App = () => (
  <div style=${e}>
    <Tooltip behavior="hover" description="Tooltip on hover">
      <Button variant="secondary">Открытие по hover</Button>
    </Tooltip>
    <Tooltip behavior="click" description="Tooltip on click">
      <Button variant="secondary">Открытие по click</Button>
    </Tooltip>
    <Tooltip behavior="focus" description="Tooltip on focus">
      <Button variant="secondary">Открытие по focus</Button>
    </Tooltip>
  </div>
);

export default App;
`,v=`import { Tooltip, Button } from '@nlmk/ds-2.0';

const App = () => (
  <div style=${e}>
    <Tooltip description="Для disabled-элементов добавьте обертку">
      <span>
        <Button variant="secondary" disabled>
          Недоступная кнопка
        </Button>
      </span>
    </Tooltip>
  </div>
);

export default App;
`,x=`import { Tooltip, Button } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style=${e}>
      <Button variant="secondary" onClick={() => setIsOpen((prev) => !prev)}>
        Переключить тултип
      </Button>
      <Tooltip
        isOpen={isOpen}
        behavior="click"
        clickable={true}
        description="Управляемое состояние через isOpen"
      >
        <Button variant="primary">Целевой элемент</Button>
      </Tooltip>
    </div>
  );
};

export default App;
`,f=`import { Tooltip, Button, Typography, Icon, Box } from '@nlmk/ds-2.0';

const RenderCustom = () => (
  <div>
    <Box color="var(--unique-white)" gap="8px" alignItems="center" paddingSpace="xs">
      <Icon name="IconDoneCheckOutlined16" color="success" />
      <Typography variant="Caption-Medium">Первый пункт</Typography>
    </Box>
    <Box color="var(--unique-white)" gap="8px" alignItems="center" paddingSpace="xs">
      <Icon name="IconDoneCheckOutlined16" color="success" />
      <Typography variant="Caption-Medium">Второй пункт</Typography>
    </Box>
  </div>
);

const App = () => (
  <div style=${e}>
    <Tooltip
      behavior="click"
      title="Тултип с кастомным контентом"
      description="За кастомный контент отвечает проп render"
      render={<RenderCustom />}
    >
      <Button variant="secondary">Нажми для открытия</Button>
    </Tooltip>
  </div>
);

export default App;
`;return o.jsxs("div",{className:m.wrapper,children:[o.jsx(k,{title:"Tooltip",description:"Tooltip отображает дополнительную информацию относительно целевого элемента. Поддерживает разные сценарии открытия, позиции, управляемое состояние и кастомный контент.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Tooltip",figmaLink:a}),o.jsx("div",{className:m.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>i(0)}),o.jsx(p.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>i(1)}),o.jsx(p.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>i(2)})]})}),Number(t)==0&&o.jsxs(o.Fragment,{children:[o.jsx(r,{description:"Базовое использование тултипа с текстовым описанием.",code:d}),o.jsx(r,{description:"Варианты позиционирования через `placement`.",code:u}),o.jsx(r,{description:"Сценарии открытия через `behavior`: `hover`, `click`, `focus`.",code:T}),o.jsx(r,{description:"Использование с disabled-элементом через wrapper (`span`).",code:v}),o.jsx(r,{description:"Управляемое отображение через `isOpen` и интерактивность контента через `clickable`.",code:x}),o.jsx(r,{description:"Тултип с кастомной JSX-разметкой через `render`.",code:f}),o.jsx(g,{argsTypes:A})]}),Number(t)==1&&o.jsx(C,{url:a}),Number(t)==2&&o.jsx(B,{componentName:"Tooltip"})]})};function c(t){return n||l("ComponentReference",!1),n.Provider||l("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(y,{title:"Components/Tooltip/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=560-4267"},jest:["Tooltip.test.tsx"]}}),`
`,o.jsx(h,{children:o.jsx(n.Provider,{value:s,children:o.jsx(I,{})})})]})}function vt(t={}){const{wrapper:i}={...b(),...t.components};return i?o.jsx(i,{...t,children:o.jsx(c,{...t})}):c()}function l(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{vt as default};
