import{r as B,j as t}from"./iframe-CPNYF8eR.js";import{u as S,M as x,U as h}from"./blocks-7xFhVv0A.js";import{P as T,T as b,C as p}from"./Tests-s0sGo145.js";import{S as a}from"./index-CFrWEz3q.js";import{s,H as f,E as n}from"./Header-D4T4KXat.js";import{F as j}from"./FigmaEmbed-BCSt7uQX.js";/* empty css               */import{T as r}from"./index-C8nyLtxW.js";import{a as G}from"./argsTypes-BYr7P1OT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BhIy2PRV.js";import"./index-DPmL5Bl9.js";import"./index-BJQM5OjX.js";import"./index-BLeeFkzK.js";import"./index-BY7qvb3g.js";import"./useDialogFocus-CiQlpz-k.js";import"./floating-ui.react-BD3ZbiIu.js";import"./24-DaVgx-WW.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-BjA9QVhH.js";import"./usePreviewTheme-rJy30OOL.js";import"./index-B1vuFiZr.js";import"./32-ClQ4j-Xc.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-BBW2MCHg.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-DLjOFB-G.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";import"./types-CpBSVUgC.js";import"./index-EIDRyD3M.js";import"./index-ByYImPmN.js";import"./index-CIAUvQqy.js";import"./index-8qtyRiUn.js";import"./index-BWtlIK-v.js";import"./index-D3_IJEjR.js";import"./index-C3hscCO8.js";import"./colorsMapping-C6bFIk14.js";import"./index-DFnlU1xM.js";import"./index-iP1xIN4Q.js";import"./useFloatingReferenceSync-BAzZRcQf.js";import"./index-Cn-XUdL0.js";import"./types-TdnjS80C.js";import"./index-3KpsSriq.js";import"./index-BRPr2GUN.js";import"./generateUUID-M57HTP56.js";import"./index-pgyyGwDV.js";import"./index-5rUKwWwi.js";import"./index-BYDd4KGB.js";import"./index-BeAQk2Zu.js";import"./index-CVIoKQdn.js";import"./sizesMapping-D8QavrGc.js";import"./index-CREM2WbA.js";import"./index-DHcs9-k9.js";import"./index-suqH1Y25.js";import"./index-P5bL-c2H.js";import"./index-gvdPTPVp.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-Bx6rlK_c.js";import"./index-_Slqhjac.js";import"./index-CqsB0Qon.js";import"./index-Bj0MNQm-.js";import"./index-CObyf5YN.js";import"./index-DftbT5QW.js";import"./index-BBvWk5_4.js";import"./index-D7bU1yFl.js";import"./index-Am5N5GiH.js";import"./index-DpkD4Nv2.js";import"./index-sHejGIbP.js";import"./index-Br7g7aoa.js";import"./index-39gJ9T98.js";import"./index-Vy5H8S05.js";import"./index-Dw1VzL2x.js";import"./index-BXNNxpns.js";import"./index-Sv-yMP71.js";import"./index-CLGAGU0Q.js";import"./index-NTqi8GPp.js";import"./index-f2gXPstN.js";import"./index-DbUgqMSE.js";import"./index-C2HXIg4v.js";import"./index-CG2ejLtT.js";import"./index-DtdCxJ05.js";import"./index-Bri7zvjg.js";import"./index-9ssNqv8G.js";import"./index-Ch8IRNAG.js";import"./index-BM1d9Yu4.js";import"./index-B9Lm0uFG.js";import"./index-DGwwD9Vo.js";import"./index-CLvPILDW.js";import"./index-DVOgYAOx.js";import"./useThemeSwitcher-DIdrnGBC.js";import"./index-D3JDCnFz.js";import"./index-Ci6s4Uwa.js";import"./index-B9qpdgz4.js";import"./ComboBox-CW1uHGVy.js";import"./index-Br_CUQYH.js";import"./index-CGO1fCbg.js";import"./TreeList-Cpy6eT8P.js";import"./constants-K7ezbZTn.js";import"./index-CSEm67XF.js";import"./copyToClipboard-BdIhqO8F.js";const m="SegmentButtonGroup",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301",C=()=>{const[o,e]=B.useState(0),g=`import { useState } from 'react';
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
