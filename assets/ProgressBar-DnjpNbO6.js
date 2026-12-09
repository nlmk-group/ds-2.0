import{j as r}from"./icons-Bxu0fHTk.js";import{u as l,M as c,U as g}from"./blocks-BVi8fu1i.js";import{P as x,T as f,C as p}from"./Tests-B9Lz38xR.js";import{P as s}from"./index-DgH76F88.js";import{r as u}from"./iframe-CnslZqWi.js";import{s as m,H as b,E as e}from"./Header-B-iapbzz.js";import{F as B}from"./FigmaEmbed-BAq65vY8.js";import{T as i}from"./index-COjEWgVk.js";import{a as j}from"./argsTypes-BsnBMKlz.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=548-102967",h=()=>{const[o,t]=u.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(b,{title:"ProgressBar",description:"ProgressBar отображает процент выполнения процесса и текущее состояние прогресса. Компонент поддерживает подпись и автоматически ограничивает значение диапазоном от 0 до 100.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ProgressBar",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>t(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>t(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>t(2)})]})}),Number(o)===0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:200,description:"Базовое отображение прогресса через percentage.",code:`import { ProgressBar } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 400px)', marginTop: '50px' }}>
    <ProgressBar percentage={60} />
  </div>
);
`}),r.jsx(e,{minHeight:200,description:"Прогресс с подписью через label.",code:`import { ProgressBar } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 400px)', marginTop: '50px' }}>
    <ProgressBar percentage={50} label="Прогресс" />
  </div>
);
`}),r.jsx(e,{minHeight:260,description:"Граничные значения прогресса: начало и завершение.",code:`import { ProgressBar } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 400px)', marginTop: '50px', display: 'grid', gap: '16px' }}>
    <ProgressBar percentage={0} label="Начало процесса" />
    <ProgressBar percentage={100} label="Процесс завершен" />
  </div>
);
`}),r.jsx(e,{minHeight:220,description:"Ограничение значения прогресса при превышении диапазона.",code:`import { ProgressBar } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 400px)', marginTop: '50px' }}>
    <ProgressBar percentage={135} label="Значение ограничивается 100%" />
  </div>
);
`}),r.jsx(x,{argsTypes:j})]}),Number(o)===1&&r.jsx(B,{url:a}),Number(o)===2&&r.jsx(f,{componentName:"ProgressBar"})]})};function n(o){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(c,{title:"Components/ProgressBar/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=548-102967"},jest:["ProgressBar.test.tsx"]}}),`
`,r.jsx(g,{children:r.jsx(p.Provider,{value:s,children:r.jsx(h,{})})})]})}function lo(o={}){const{wrapper:t}={...l(),...o.components};return t?r.jsx(t,{...o,children:r.jsx(n,{...o})}):n()}function d(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lo as default};
