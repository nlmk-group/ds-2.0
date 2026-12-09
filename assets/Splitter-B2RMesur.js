import{j as t}from"./icons-Bxu0fHTk.js";import{u as d,M as c,U as g}from"./blocks-BVi8fu1i.js";import{P as x,T as y,C as i}from"./Tests-B9Lz38xR.js";import{S as p}from"./index-D3316kcP.js";import{r as u}from"./iframe-CnslZqWi.js";import{s as m,H as b,E as n}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as e}from"./index-COjEWgVk.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const v={topComponent:{description:"Верхний компонент",type:{summary:"ReactNode"}},bottomComponent:{description:"Нижний компонент",type:{summary:"ReactNode"}},orientation:{description:"Ориентация разделителя",type:{summary:"ESplitterOrientation"}},topComponentSize:{description:"Размер верхней панели",type:{summary:"number"}},bottomComponentSize:{description:"Размер нижней панели",type:{summary:"number"}},isShowBottomComponent:{description:"Показ нижней панели",type:{summary:"boolean"}}},a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862",f=()=>{const[o,r]=u.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(b,{title:"Splitter",description:"Splitter разделяет область на две панели и позволяет пользователю интерактивно менять их размеры. Поддерживаются горизонтальная и вертикальная ориентации.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Splitter",figmaLink:a}),t.jsx("div",{className:m.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{stacked:!0,minHeight:280,description:"Базовое использование Splitter в горизонтальной ориентации.",code:`import React from 'react';
import { Splitter, Box, Typography } from '@nlmk/ds-2.0';

const SplitterExample = () => {
  const topComponent = (
    <Box
      alignItems="flex-start"
      gap="16px"
      style={{
        minHeight: '100%',
        boxSizing: 'border-box',
        padding: '16px',
        background: 'var(--unique-background)'
      }}
    >
      <Typography variant="Heading4" color="var(--steel-90)">
        Информация
      </Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">
        Верхняя панель со скроллом при необходимости.
        Разделитель можно перетаскивать для изменения размеров панелей.
      </Typography>
    </Box>
  );

  const bottomComponent = (
    <Box
      alignItems="flex-start"
      gap="16px"
      style={{
        minHeight: '100%',
        boxSizing: 'border-box',
        padding: '16px',
        background: 'var(--unique-background)'
      }}
    >
      <Typography variant="Heading4" color="var(--steel-90)">
        Информация
      </Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">
        Нижняя панель со скроллом при необходимости.
        Разделитель можно перетаскивать для изменения размеров панелей.
      </Typography>
    </Box>
  );

  return (
    <>
      <div style={{ width: '100%', height: '320px' }}>
        <Splitter
          topComponent={topComponent}
          bottomComponent={bottomComponent}
        />
      </div>
    </>
  );
};

export default SplitterExample;`}),t.jsx(n,{stacked:!0,minHeight:280,description:"Вертикальная ориентация разделителя через orientation='vertical'.",code:`import React from 'react';
import { Splitter, Box, Typography } from '@nlmk/ds-2.0';

const SplitterExample = () => {
  const leftPanel = (
    <Box alignItems="flex-start" gap="12px" style={{ minHeight: '100%', boxSizing: 'border-box', padding: '16px', background: 'var(--unique-background)' }}>
      <Typography variant="Heading4" color="var(--steel-90)">Левая панель</Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">Контент для левой части вертикального разделителя.</Typography>
    </Box>
  );

  const rightPanel = (
    <Box alignItems="flex-start" gap="12px" style={{ minHeight: '100%', boxSizing: 'border-box', padding: '16px', background: 'var(--unique-background)' }}>
      <Typography variant="Heading4" color="var(--steel-90)">Правая панель</Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">Контент для правой части вертикального разделителя.</Typography>
    </Box>
  );

  return (
    <div style={{ width: '100%', height: '300px' }}>
      <Splitter
        orientation="vertical"
        topComponent={leftPanel}
        bottomComponent={rightPanel}
      />
    </div>
  );
};

export default SplitterExample;`}),t.jsx(x,{argsTypes:v})]}),Number(o)===1&&t.jsx(h,{url:a}),Number(o)===2&&t.jsx(y,{componentName:"Splitter"})]})};function s(o){return i||l("ComponentReference",!1),i.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(c,{title:"Components/Splitter/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862"},jest:["Splitter.test.tsx"]}}),`
`,t.jsx(g,{children:t.jsx(i.Provider,{value:p,children:t.jsx(f,{})})})]})}function no(o={}){const{wrapper:r}={...d(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(s,{...o})}):s()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{no as default};
