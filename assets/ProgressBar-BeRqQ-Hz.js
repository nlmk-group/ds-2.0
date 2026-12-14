import{j as r}from"./icons-BBmS8kV3.js";import{u as l,M as c,U as g}from"./blocks-KjokNA_c.js";import{P as x,T as f,C as p}from"./Tests-nYmf37QA.js";import{P as m}from"./index-DGSNYDvP.js";import{r as u}from"./iframe-BKmc9y2H.js";import{s,H as b,E as e}from"./Header-Bnd9vDEc.js";import{F as B}from"./FigmaEmbed-BM6GO43p.js";import{T as i}from"./index-C5FkhLuA.js";import{a as j}from"./argsTypes-BsnBMKlz.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=548-102967",h=()=>{const[o,t]=u.useState(0);return r.jsxs("div",{className:s.wrapper,children:[r.jsx(b,{title:"ProgressBar",description:"ProgressBar отображает процент выполнения процесса и текущее состояние прогресса. Компонент поддерживает подпись и автоматически ограничивает значение диапазоном от 0 до 100.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ProgressBar",figmaLink:a}),r.jsx("div",{className:s.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>t(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>t(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>t(2)})]})}),Number(o)===0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:200,description:"Базовое отображение прогресса через percentage.",code:`import { ProgressBar } from '@nlmk/ds-2.0';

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
`,r.jsx(g,{children:r.jsx(p.Provider,{value:m,children:r.jsx(h,{})})})]})}function xo(o={}){const{wrapper:t}={...l(),...o.components};return t?r.jsx(t,{...o,children:r.jsx(n,{...o})}):n()}function d(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xo as default};
