import{r as B,j as t}from"./iframe-CnbExXEm.js";import{u as S,M as x,U as h}from"./blocks-BQ4GJeGn.js";import{P as T,T as b,C as p}from"./Tests-DjBssjzi.js";import{S as a}from"./index-CPB16lFF.js";import{s,H as f,E as n}from"./Header-BkzIC0pl.js";import{F as j}from"./FigmaEmbed-Be5kIx0w.js";/* empty css               */import{T as r}from"./index-CaUuVdz3.js";import{a as G}from"./argsTypes-B-jksPFw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BJlOFzpm.js";import"./index-CwzBj-RV.js";import"./index-Da0eRnPl.js";import"./index-DcjALOaf.js";import"./index-DlshhsEK.js";import"./useDialogFocus-BKlGhuKg.js";import"./floating-ui.react-Ghpctf6x.js";import"./24-V08JSANy.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-Wc9x1H7S.js";import"./usePreviewTheme-C8hfmGRh.js";import"./index-CxZGDFdS.js";import"./32-DCboeng7.js";import"./32-Ipn7NBrD.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-CHRYvrBC.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DrOVZrx8.js";import"./24-DW7L_wZT.js";import"./24-DtjA_3aY.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-BRC24ipo.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";import"./types-CpBSVUgC.js";import"./index-Cr7kRVwr.js";import"./index-D3NThPvT.js";import"./index-CQyrKO20.js";import"./index-dnsaLNjv.js";import"./index-rOzHn3Hs.js";import"./index-CAHxBedr.js";import"./index-eECb8PDs.js";import"./colorsMapping-C6bFIk14.js";import"./index-u_CVoPMy.js";import"./index-CxLVTAYE.js";import"./useFloatingReferenceSync-e2RDMWsI.js";import"./index-BVk-n30J.js";import"./types-TdnjS80C.js";import"./index-Ddfqw5XZ.js";import"./index-CibKnx1v.js";import"./generateUUID-M57HTP56.js";import"./index-Bw2lc_C9.js";import"./index-BKTC6N8m.js";import"./index-CjUZ4Uuo.js";import"./index-pJ9yYn0-.js";import"./index-DguIn8v6.js";import"./sizesMapping-D8QavrGc.js";import"./index-5Z772TgI.js";import"./index-Bb29aTdi.js";import"./index-DK3hoK2H.js";import"./index-DU5Ir8fZ.js";import"./index-CzsND2au.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CruUrhJd.js";import"./index-yq6Tt7Ez.js";import"./index-CLXllQbg.js";import"./index-BM6_mbpa.js";import"./index-QAo-H_-O.js";import"./index-Bp29gNT5.js";import"./index-C9vPvNiS.js";import"./index-BkWMB79u.js";import"./index-46LX3OUT.js";import"./index-CslRzKr3.js";import"./index-B4-3u-Yz.js";import"./index-DOjIV6lB.js";import"./index-CuUl5YD-.js";import"./index-Cn6-_PN-.js";import"./index-Du7h3b6k.js";import"./index-Cycfw2mX.js";import"./index-C7Nnv-SW.js";import"./index-BYKWbqv2.js";import"./index-DpClrCVi.js";import"./index-qahXRtG0.js";import"./index-C55tzSSw.js";import"./index-CjtfHEly.js";import"./index-Cel-Hsrx.js";import"./index-xYSxKuQQ.js";import"./index-C6MxCb5_.js";import"./index-C5akzpmM.js";import"./index-BlhaSg7g.js";import"./index-Du_07zKq.js";import"./index-D1hmap8r.js";import"./index-Bz0McECb.js";import"./index-CjnDZ_FC.js";import"./index-BydYRxaa.js";import"./useThemeSwitcher-2SbVfcDN.js";import"./index-tbPs4kbd.js";import"./index-Cx2LDDHe.js";import"./index-DXjBFiqW.js";import"./ComboBox-CN3UXS_v.js";import"./index-CH5xkVLp.js";import"./index-C4wZGXCs.js";import"./TreeList-CYvt0b6M.js";import"./constants-h1Ku1gCB.js";import"./index-B5JSZaji.js";import"./copyToClipboard-BdIhqO8F.js";const m="SegmentButtonGroup",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-92301",C=()=>{const[o,e]=B.useState(0),g=`import { useState } from 'react';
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
