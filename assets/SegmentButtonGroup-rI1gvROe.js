import{r as B,j as t}from"./iframe-DD-KNQMR.js";import{u as S,M as x,U as h}from"./blocks-I25jMrgI.js";import{P as T,T as b,C as p}from"./Tests-BQH4TRjr.js";import{S as a}from"./index-Omwn-eHb.js";import{s,H as f,E as n}from"./Header-BIHUxFMj.js";import{F as j}from"./FigmaEmbed-B06ydoit.js";/* empty css               */import{T as r}from"./index-BH6pLuzk.js";import{a as G}from"./argsTypes-CiZObvwr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-oSx86ezw.js";import"./index-BbL7bnoe.js";import"./index-wEUvWrkx.js";import"./index-DNqTmbVA.js";import"./index-DEsRz4Ji.js";import"./useDialogFocus-CjEp0F7y.js";import"./floating-ui.react-D71ktba-.js";import"./24-2094vHXJ.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CHjqiUR3.js";import"./usePreviewTheme-wZC8k2MS.js";import"./index-IbxHml48.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";import"./types-CpBSVUgC.js";import"./index-4QP_kr1e.js";import"./index-DNbOCLGj.js";import"./index-W5dxY5mZ.js";import"./index-BZ3qTEqC.js";import"./index-O1bn1mBz.js";import"./index-D8xuTTVz.js";import"./index-S6WA12YC.js";import"./colorsMapping-C6bFIk14.js";import"./index-HwKKEeiy.js";import"./index-DQmGgRb6.js";import"./useFloatingReferenceSync-BbAeP0xU.js";import"./index-CirRgzhJ.js";import"./types-TdnjS80C.js";import"./index-BJ3tL48f.js";import"./index-BsIy1idt.js";import"./generateUUID-M57HTP56.js";import"./index-D47UamL1.js";import"./index-B9-8czDo.js";import"./index-BINArbbh.js";import"./index-CJvFu9Dk.js";import"./index-B_W9lZ8j.js";import"./sizesMapping-D8QavrGc.js";import"./index-CKEGh5BY.js";import"./index-CvRiYldx.js";import"./index-QSZXlXLe.js";import"./index-B8TLO3-9.js";import"./index-CP5cshs1.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-MdF8X9xx.js";import"./index-CCfV7e1D.js";import"./index-BUxgENhR.js";import"./index-qIvWjUWa.js";import"./index-Cp1mfkCH.js";import"./index-BG-zVY4w.js";import"./index-B3P4UJHg.js";import"./index-CLIZdLvz.js";import"./index-Ce-f11lo.js";import"./index-DSJh1qSy.js";import"./index-D6bI4kOb.js";import"./index-BRnQ2SP2.js";import"./index-Drs_hHwe.js";import"./index-oxVkHGmi.js";import"./index-BLeK-dL3.js";import"./index-CxwVKtGS.js";import"./index-DR_wHqqy.js";import"./index-B0tIiSSk.js";import"./index-a7N1lKME.js";import"./index-obrdPO9W.js";import"./index-CIxIuxDl.js";import"./index-B_IcxGVl.js";import"./index-DcAtmZb4.js";import"./index-hNeN4L4X.js";import"./index-Bfjejusd.js";import"./index-TcmKbOr5.js";import"./index-ClNsMnS9.js";import"./index-B9ZKGvcr.js";import"./index-Z03fbDEg.js";import"./index-BWi2K1qb.js";import"./index-CmeZwsip.js";import"./index-Bq7W_QTK.js";import"./useThemeSwitcher-bb_zjvto.js";import"./index-QabpuOF1.js";import"./index-DF6dEYdZ.js";import"./index-D-vW5_Tx.js";import"./ComboBox-DxbJD7zG.js";import"./index-BE7xfF87.js";import"./index-D2ABXNvf.js";import"./TreeList-CBsvvHgd.js";import"./constants-BA4BEMKM.js";import"./index-D48_bd6A.js";import"./copyToClipboard-BdIhqO8F.js";const m="SegmentButtonGroup",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301",C=()=>{const[o,e]=B.useState(0),g=`import { useState } from 'react';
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
`,t.jsx(h,{children:t.jsx(p.Provider,{value:a,children:t.jsx(C,{})})})]})}function Uo(o={}){const{wrapper:e}={...S(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(u,{...o})}):u()}function d(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Uo as default};
