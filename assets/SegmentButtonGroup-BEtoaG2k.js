import{r as B,j as t}from"./iframe-CabGkCS_.js";import{u as S,M as x,U as h}from"./blocks-CL9uMvdw.js";import{P as T,T as b,C as p}from"./Tests-CETZHIke.js";import{S as a}from"./index-CtQMbUOI.js";import{s,H as f,E as n}from"./Header-B_Y03Jmf.js";import{F as j}from"./FigmaEmbed-C9zu61uC.js";/* empty css               */import{T as r}from"./index-DKLt4VjB.js";import{a as G}from"./argsTypes-pf7ZIAGm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cy26E_gj.js";import"./index-CxsAFT6-.js";import"./index-BAQWJ3Cp.js";import"./index-D-man3ZE.js";import"./index-CveYVvlQ.js";import"./useDialogFocus-D8Mp1rAO.js";import"./floating-ui.react-DkgFoXY_.js";import"./24-DlVSfyU9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CuNEDkrf.js";import"./usePreviewTheme-DnqOmxs3.js";import"./index-jU7FiUPH.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-Csnk4ab1.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";import"./types-CpBSVUgC.js";import"./index-dHOd9Xjj.js";import"./index-cg1KBR_J.js";import"./index-C-HGLGr2.js";import"./index-mAz9HND2.js";import"./index-DmlP0Oj1.js";import"./index-CQOrrZZj.js";import"./index-AjqQkkXA.js";import"./colorsMapping-C6bFIk14.js";import"./index-C9m6QOua.js";import"./index-BCO9_Tb4.js";import"./useFloatingReferenceSync-DdmMbSpb.js";import"./index-H8rm0Mk5.js";import"./types-TdnjS80C.js";import"./index-BxXH5dqL.js";import"./index-O1OKMHE7.js";import"./generateUUID-M57HTP56.js";import"./index-a6atPfH0.js";import"./index-CJ0P9QWF.js";import"./index-C0HVwN-3.js";import"./index-CMXyo3hS.js";import"./index-BtSZsOQg.js";import"./sizesMapping-D8QavrGc.js";import"./index-Dm_4FQsV.js";import"./index-C8qqPcaQ.js";import"./index-DBTaE3lf.js";import"./index-BRCIRZAT.js";import"./index-nAxxouUh.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-D3QhWgUH.js";import"./index-MUMe13Dy.js";import"./index-DaO1itJJ.js";import"./index-CjTJUjbJ.js";import"./index-BalXHbeC.js";import"./index-CStYGPjx.js";import"./index-CmeXreyM.js";import"./index-BPA3mrsq.js";import"./index-dM4Tg3nn.js";import"./index-CcSlx8rc.js";import"./index-DheK_T4s.js";import"./index-BVerwnUP.js";import"./index-FapY1ROb.js";import"./index-CkPb9iDR.js";import"./index-DK1NU5-u.js";import"./index-B3HmNYla.js";import"./index-DYyFBAKS.js";import"./index-DuGk7kI2.js";import"./index-a189saEz.js";import"./index-BELbf3Q-.js";import"./index-C_TYsr4Y.js";import"./index-DPawrLW8.js";import"./index-v0Q0Iav8.js";import"./index-BscQW9l0.js";import"./index-cuNpqYDb.js";import"./index-z35XAp2f.js";import"./index-DfoBd-6L.js";import"./index-W294-UF7.js";import"./index-Bf_dHNbx.js";import"./index-CgAEe9L5.js";import"./index-Osk0gETt.js";import"./index-hB-B0nXK.js";import"./useThemeSwitcher-Cwmlxg15.js";import"./index-BIVMZlcs.js";import"./index-jvFJ4PJJ.js";import"./index-DPLdIrws.js";import"./ComboBox-ClAOCpXm.js";import"./index-BHQnFJn7.js";import"./index-7W2FBXP2.js";import"./TreeList-B6Tj82Kv.js";import"./constants-sQ2XHT_7.js";import"./index-DNxtMgyl.js";import"./copyToClipboard-BdIhqO8F.js";const m="SegmentButtonGroup",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301",C=()=>{const[o,e]=B.useState(0),g=`import { useState } from 'react';
import { SegmentButtonGroup, SegmentButton, Typography } from '@nlmk/ds-2.0';

export default () => {
  const [active, setActive] = useState(0);

  return (
    <SegmentButtonGroup>
      <SegmentButton buttonIndex={0} active={active === 0} onClick={() => setActive(0)}>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Сталь</Typography>
      </SegmentButton>
      <SegmentButton buttonIndex={1} active={active === 1} onClick={() => setActive(1)}>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Цинк</Typography>
      </SegmentButton>
      <SegmentButton buttonIndex={2} active={active === 2} onClick={() => setActive(2)}>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Чугун</Typography>
      </SegmentButton>
    </SegmentButtonGroup>
  );
}
`,l=`import { useState } from 'react';
import { SegmentButtonGroup, SegmentButton, Typography } from '@nlmk/ds-2.0';

export default () => {
  const [activeM, setActiveM] = useState(0);
  const [activeS, setActiveS] = useState(0);

  return (
    <div style={{ display: 'grid', gap: '16px' }}>
      <SegmentButtonGroup size="m">
        <SegmentButton buttonIndex={0} active={activeM === 0} onClick={() => setActiveM(0)}>
          <Typography variant="Body1-Bold" color="var(--steel-90)">Размер M</Typography>
        </SegmentButton>
        <SegmentButton buttonIndex={1} active={activeM === 1} onClick={() => setActiveM(1)}>
          <Typography variant="Body1-Bold" color="var(--steel-90)">Опция</Typography>
        </SegmentButton>
      </SegmentButtonGroup>

      <SegmentButtonGroup size="s">
        <SegmentButton buttonIndex={0} active={activeS === 0} onClick={() => setActiveS(0)}>
          <Typography variant="Body1-Bold" color="var(--steel-90)">Размер S</Typography>
        </SegmentButton>
        <SegmentButton buttonIndex={1} active={activeS === 1} onClick={() => setActiveS(1)}>
          <Typography variant="Body1-Bold" color="var(--steel-90)">Опция</Typography>
        </SegmentButton>
      </SegmentButtonGroup>
    </div>
  );
}
`,y=`import { SegmentButtonGroup, SegmentButton, Typography } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ display: 'grid', gap: '16px' }}>
    <SegmentButtonGroup disabled>
      <SegmentButton buttonIndex={0}>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Группа disabled</Typography>
      </SegmentButton>
      <SegmentButton buttonIndex={1}>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Опция</Typography>
      </SegmentButton>
    </SegmentButtonGroup>

    <SegmentButtonGroup>
      <SegmentButton buttonIndex={0} active>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Активная</Typography>
      </SegmentButton>
      <SegmentButton buttonIndex={1} disabled>
        <Typography variant="Body1-Bold" color="var(--steel-90)">Локально disabled</Typography>
      </SegmentButton>
    </SegmentButtonGroup>
  </div>
);
`,i=v=>o===v;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(f,{title:m,description:"SegmentButtonGroup объединяет переключаемые кнопки в единый контрол, где активен только один вариант. Компонент поддерживает размеры и блокировку всей группы или отдельных кнопок.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:i(0),onClick:()=>e(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>e(1)}),t.jsx(r.Tab,{label:"Тестирование",active:i(2),onClick:()=>e(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{minHeight:420,description:"Базовое переключение активного сегмента.",code:g}),t.jsx(n,{minHeight:420,description:"Размеры группы сегментов через prop size.",code:l}),t.jsx(n,{minHeight:420,description:"Блокировка всей группы и отдельной кнопки.",code:y}),t.jsx(T,{argsTypes:G})]}),o==1&&t.jsx(j,{url:c}),o==2&&t.jsx(b,{componentName:m})]})};function u(o){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(x,{title:"Components/SegmentButtonGroup/Info",component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301"},jest:["SegmentButtonGroup.test.tsx"]}}),`
`,t.jsx(h,{children:t.jsx(p.Provider,{value:a,children:t.jsx(C,{})})})]})}function Po(o={}){const{wrapper:e}={...S(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(u,{...o})}):u()}function d(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Po as default};
