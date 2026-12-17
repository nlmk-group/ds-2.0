import{j as t}from"./icons-CTa7H593.js";import{u as d,M as c,U as g}from"./blocks-BmaaZSto.js";import{P as x,T as y,C as e}from"./Tests-B3vUAEZ5.js";import{S as p}from"./index-CyP9RIVb.js";import{r as u}from"./iframe-CKMXUIBj.js";import{s as m,H as b,E as n}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const v={topComponent:{description:"Верхний компонент",type:{summary:"ReactNode"}},bottomComponent:{description:"Нижний компонент",type:{summary:"ReactNode"}},orientation:{description:"Ориентация разделителя",type:{summary:"ESplitterOrientation"}},topComponentSize:{description:"Размер верхней панели",type:{summary:"number"}},bottomComponentSize:{description:"Размер нижней панели",type:{summary:"number"}},isShowBottomComponent:{description:"Показ нижней панели",type:{summary:"boolean"}}},a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862",f=()=>{const[o,r]=u.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(b,{title:"Splitter",description:"Splitter разделяет область на две панели и позволяет пользователю интерактивно менять их размеры. Поддерживаются горизонтальная и вертикальная ориентации.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Splitter",figmaLink:a}),t.jsx("div",{className:m.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{stacked:!0,minHeight:280,description:"Базовое использование Splitter в горизонтальной ориентации.",code:`import React from 'react';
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

export default SplitterExample;`}),t.jsx(x,{argsTypes:v})]}),Number(o)===1&&t.jsx(h,{url:a}),Number(o)===2&&t.jsx(y,{componentName:"Splitter"})]})};function s(o){return e||l("ComponentReference",!1),e.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(c,{title:"Components/Splitter/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862"},jest:["Splitter.test.tsx"]}}),`
`,t.jsx(g,{children:t.jsx(e.Provider,{value:p,children:t.jsx(f,{})})})]})}function co(o={}){const{wrapper:r}={...d(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(s,{...o})}):s()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{co as default};
