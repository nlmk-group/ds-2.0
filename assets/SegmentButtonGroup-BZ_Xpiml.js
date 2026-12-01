import{r as B,j as t}from"./iframe-B8UwkBhu.js";import{u as S,M as x,U as h}from"./blocks-CgqJJTSQ.js";import{P as T,T as b,C as p}from"./Tests-myMetKXQ.js";import{S as a}from"./index-zV57HRSG.js";import{s,H as f,E as n}from"./Header-Qa-BxPo6.js";import{F as j}from"./FigmaEmbed-D3ybe_zn.js";/* empty css               */import{T as r}from"./index-omBAwLuc.js";import{a as G}from"./argsTypes-CY29Dmz1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DTqC-YfO.js";import"./index-Dwmkdfur.js";import"./index-DxLSnP6g.js";import"./index-Bcsk_bT0.js";import"./index-DNazQjpp.js";import"./useDialogFocus-CE_7x2qr.js";import"./floating-ui.react-DgF3wMGg.js";import"./24-BJxulpq6.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-DzuZQzCD.js";import"./usePreviewTheme-J8enOv7O.js";import"./index-C0cT703i.js";import"./32-DNhQrXTR.js";import"./32-CLSCBuO-.js";import"./24-Cq-jBBKL.js";import"./24-CRxPfL9N.js";import"./24-Ldhk1lK3.js";import"./24-CJvwds1E.js";import"./24-_4iaTk8R.js";import"./24-DELM8bpe.js";import"./24-DYIPEwFS.js";import"./24-CnzNG_Ua.js";import"./24-7QrXg6_b.js";import"./24-_CNHeHyf.js";import"./16-BKBDHG10.js";import"./24-C5pYQRLP.js";import"./24-r1GuUipa.js";import"./24-DzkyUHoy.js";import"./16-C_GSc2OV.js";import"./16-ipfdsITW.js";import"./16-C1wf1f35.js";import"./16-CfuSgdEk.js";import"./16-DmjCjq6H.js";import"./16-BPYvl1nG.js";import"./types-CpBSVUgC.js";import"./index-D5HNQRjx.js";import"./index-CHuL9mWI.js";import"./index-hqoFTx49.js";import"./index-BwCjOY9_.js";import"./index-DBpw6wBy.js";import"./index-BNwM-UVL.js";import"./index-wRzj2BH5.js";import"./colorsMapping-C6bFIk14.js";import"./index-DZS8aCgb.js";import"./index-Bqr2oSI3.js";import"./useFloatingReferenceSync-CJrJYfW0.js";import"./index-BFJDUT9c.js";import"./types-TdnjS80C.js";import"./index-mzJ5CjE4.js";import"./index-CEGeqjig.js";import"./generateUUID-M57HTP56.js";import"./index-m5YgcPzJ.js";import"./index-DNFwd7FN.js";import"./index-Mhqex42x.js";import"./index-i3xmnCUL.js";import"./index-D5xOunre.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_C_ThNv.js";import"./index-C9u0jPof.js";import"./index-BxcJasn9.js";import"./index-B0d7Kd_1.js";import"./index-DTUjDxTR.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CaSt4jGd.js";import"./index-jEMQKbdc.js";import"./index-CvlOFb2D.js";import"./index-DGnYvTV-.js";import"./index-CUegzU2L.js";import"./index-ZKsFU1c3.js";import"./index-BsTDvKxI.js";import"./index-DP7FPAKQ.js";import"./index-CCrfHyzY.js";import"./index-Conz3hVJ.js";import"./index-CHbVoXhk.js";import"./index-D74MAxAi.js";import"./index-B9vTbpt7.js";import"./index-BUh5636A.js";import"./index-BXlPdLaP.js";import"./index-Bu270XTk.js";import"./index-C1vKy_p_.js";import"./index-DvDbdApr.js";import"./index-BY5a5q3b.js";import"./index-CIunv2L8.js";import"./index-BZYEh9qa.js";import"./index-BflUegLX.js";import"./index-688l2_Sy.js";import"./index-Cx5lTFEt.js";import"./index-C4LlUVEh.js";import"./index-D5-_o_PD.js";import"./index-BS7K7Khn.js";import"./index-DC4Q9M_T.js";import"./index-Dw7nXUY6.js";import"./index-yIiPP4Xc.js";import"./index-CPbO-m4y.js";import"./index-TcT4ocJD.js";import"./useThemeSwitcher-C-qUbtj-.js";import"./index-R-Zd6uZD.js";import"./index-D8S7bqCK.js";import"./index-jXZjZcZp.js";import"./ComboBox-SEci0w36.js";import"./index-CAECeW5p.js";import"./index-ChNV0Y3l.js";import"./TreeList-DCOfi4Ai.js";import"./constants-Dwhky2cl.js";import"./index-40PUXq11.js";import"./copyToClipboard-BdIhqO8F.js";const m="SegmentButtonGroup",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301",C=()=>{const[o,e]=B.useState(0),g=`import { useState } from 'react';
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
