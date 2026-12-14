import{j as t}from"./icons-BBmS8kV3.js";import{u as d,M as c,U as g}from"./blocks-KjokNA_c.js";import{P as x,T as y,C as e}from"./Tests-nYmf37QA.js";import{S as p}from"./index-CZWsan5I.js";import{r as u}from"./iframe-BKmc9y2H.js";import{s as m,H as b,E as n}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const v={topComponent:{description:"Верхний компонент",type:{summary:"ReactNode"}},bottomComponent:{description:"Нижний компонент",type:{summary:"ReactNode"}},orientation:{description:"Ориентация разделителя",type:{summary:"ESplitterOrientation"}},topComponentSize:{description:"Размер верхней панели",type:{summary:"number"}},bottomComponentSize:{description:"Размер нижней панели",type:{summary:"number"}},isShowBottomComponent:{description:"Показ нижней панели",type:{summary:"boolean"}}},a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862",f=()=>{const[o,r]=u.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(b,{title:"Splitter",description:"Splitter разделяет область на две панели и позволяет пользователю интерактивно менять их размеры. Поддерживаются горизонтальная и вертикальная ориентации.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Splitter",figmaLink:a}),t.jsx("div",{className:m.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{stacked:!0,minHeight:280,description:"Базовое использование Splitter в горизонтальной ориентации.",code:`import React from 'react';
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
`,t.jsx(g,{children:t.jsx(e.Provider,{value:p,children:t.jsx(f,{})})})]})}function lo(o={}){const{wrapper:r}={...d(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(s,{...o})}):s()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lo as default};
