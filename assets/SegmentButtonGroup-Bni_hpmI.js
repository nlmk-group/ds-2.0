import{r as B,j as t}from"./iframe-B4O91zr2.js";import{u as S,M as x,U as h}from"./blocks-BlakCDcR.js";import{P as T,T as b,C as p}from"./Tests-proyYKg2.js";import{S as a}from"./index-BdJ5zvzO.js";import{s,H as f,E as n}from"./Header-Bg6HIfeO.js";import{F as j}from"./FigmaEmbed-C4EjNGg4.js";/* empty css               */import{T as r}from"./index-DLViZt-g.js";import{a as G}from"./argsTypes-BnkuXYdV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-k28FMukM.js";import"./index-DFe19ajf.js";import"./index-CDazR1YD.js";import"./index-BOM_YDKN.js";import"./index-Cqcp9Js6.js";import"./useDialogFocus-B1al8-fy.js";import"./floating-ui.react-8Stg3hCF.js";import"./24-BobznWj5.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-DT1MK_7e.js";import"./usePreviewTheme-A5KeviS8.js";import"./index-OSOoiXIJ.js";import"./32-Db6L6z2r.js";import"./32-D94jt1lC.js";import"./24-DUYPWYVF.js";import"./24-BXVE6HVR.js";import"./24-Dwi2z0Wd.js";import"./24-At_qEZPV.js";import"./24-HH1e4UBx.js";import"./24-BpEtLLL8.js";import"./24-C5F9Y4vL.js";import"./24-BkP3DK1p.js";import"./24-CfgKu4GZ.js";import"./24-BQjfBwdk.js";import"./16-B7JiEiZm.js";import"./24-DHAjWUtc.js";import"./24-vBsfzmuq.js";import"./24-BeFEq-pe.js";import"./16-CKfWeBtZ.js";import"./16-f9__Y45n.js";import"./16-DvglqSBi.js";import"./16-DlF0hgAb.js";import"./16-CgHqJ2I2.js";import"./16-BapwAJFK.js";import"./types-CpBSVUgC.js";import"./index-D5vPXfOi.js";import"./index-CFgAk7J1.js";import"./index-fIZ9-v3y.js";import"./index-DywcMK3q.js";import"./index-DB7HniA4.js";import"./index-Q7K9NGei.js";import"./index-0GBtD3Ks.js";import"./colorsMapping-C6bFIk14.js";import"./index-C48z0OF0.js";import"./index-DEEMPWAj.js";import"./useFloatingReferenceSync-CX2M6TTQ.js";import"./index-CGEPKUFo.js";import"./types-TdnjS80C.js";import"./index-Dp7Zd5GY.js";import"./index-U6kB9wWh.js";import"./generateUUID-M57HTP56.js";import"./index-wWGmIw00.js";import"./index-CG05T3U-.js";import"./index-D6kH1P6i.js";import"./index-EIoPYT_e.js";import"./index-DfSe7asj.js";import"./sizesMapping-D8QavrGc.js";import"./index-DNJZ7VZw.js";import"./index-ayMkNiMm.js";import"./index-Q-rFXn8c.js";import"./index-BwAO-mjJ.js";import"./index-HcBmh2hC.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-J-5FkFf_.js";import"./index-D6r_BwFK.js";import"./index-Dbi5vVUH.js";import"./index-Buhn9Zzc.js";import"./index-Dm0GYntO.js";import"./index-MZwdgeQ2.js";import"./index-BU8ZNxap.js";import"./index--gVovWTi.js";import"./index-BJAV3znw.js";import"./index-BJoGyzUC.js";import"./index-DD4syyH2.js";import"./index-Iq-JzcNg.js";import"./index-Bug1wPVl.js";import"./index-DfLGGCVU.js";import"./index-vdyhFz_M.js";import"./index-Dr8xxrbl.js";import"./index-BNANap45.js";import"./index-CCcCj-k5.js";import"./index-NRD1_3me.js";import"./index-wUvKUyEp.js";import"./index-DY2mjRrB.js";import"./index-UTTBj7tt.js";import"./index-BnzhTJN0.js";import"./index-DZ9PvMQp.js";import"./index-C2tDGo-g.js";import"./index-Bvmab587.js";import"./index-B1PRMwjv.js";import"./index-DGdy9gY9.js";import"./index-D6ydYwAn.js";import"./index-oiHT3dIB.js";import"./index-cJr5yBuA.js";import"./index-BepYlbTz.js";import"./useThemeSwitcher-CTtnynh6.js";import"./index-D0TMe-jK.js";import"./index-CgnB3pzy.js";import"./index-QigxaKoP.js";import"./ComboBox-nZK_itNE.js";import"./index-BBTFnmz3.js";import"./index-DVmpTKSl.js";import"./TreeList-GKeCFNmQ.js";import"./constants-DLdej6I3.js";import"./index-Di5LZCF8.js";import"./copyToClipboard-BdIhqO8F.js";const m="SegmentButtonGroup",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301",C=()=>{const[o,e]=B.useState(0),g=`import { useState } from 'react';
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
