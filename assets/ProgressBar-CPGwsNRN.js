import{j as r}from"./icons-CTa7H593.js";import{u as l,M as c,U as g}from"./blocks-BmaaZSto.js";import{P as x,T as f,C as p}from"./Tests-B3vUAEZ5.js";import{P as m}from"./index-DUlxCfvD.js";import{r as u}from"./iframe-CKMXUIBj.js";import{s,H as b,E as e}from"./Header-DskoMHD-.js";import{F as B}from"./FigmaEmbed-DoTuYw3g.js";import{T as i}from"./index-CnWro7GK.js";import{a as j}from"./argsTypes-BsnBMKlz.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=548-102967",h=()=>{const[o,t]=u.useState(0);return r.jsxs("div",{className:s.wrapper,children:[r.jsx(b,{title:"ProgressBar",description:"ProgressBar отображает процент выполнения процесса и текущее состояние прогресса. Компонент поддерживает подпись и автоматически ограничивает значение диапазоном от 0 до 100.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ProgressBar",figmaLink:a}),r.jsx("div",{className:s.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>t(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>t(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>t(2)})]})}),Number(o)===0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:200,description:"Базовое отображение прогресса через percentage.",code:`import { ProgressBar } from '@nlmk/ds-2.0';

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
`}),r.jsx(x,{argsTypes:j})]}),Number(o)===1&&r.jsx(B,{url:a}),Number(o)===2&&r.jsx(f,{componentName:"ProgressBar"})]})};function n(o){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(c,{title:"Components/ProgressBar/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=548-102967"},jest:["ProgressBar.test.tsx"]}}),`
`,r.jsx(g,{children:r.jsx(p.Provider,{value:m,children:r.jsx(h,{})})})]})}function fo(o={}){const{wrapper:t}={...l(),...o.components};return t?r.jsx(t,{...o,children:r.jsx(n,{...o})}):n()}function d(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{fo as default};
