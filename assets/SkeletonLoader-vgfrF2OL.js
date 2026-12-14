import{j as t}from"./icons-BBmS8kV3.js";import{u as l,M as c,U as x}from"./blocks-KjokNA_c.js";import{P as k,T as u,C as m}from"./Tests-nYmf37QA.js";import{r as f,S as p}from"./iframe-BKmc9y2H.js";import{s,H as h,E as r}from"./Header-Bnd9vDEc.js";import{F as L}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import{a as j}from"./argsTypes-CXUdb8Qd.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=53-31464",b="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/SkeletonLoader",g=()=>{const[o,e]=f.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(h,{title:"SkeletonLoader",description:"SkeletonLoader отображает анимированные заглушки во время загрузки данных. Компонент поддерживает настройку размера, анимации и количества элементов.",isStable:!0,codeLink:b,figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>e(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>e(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>e(2)})]})}),Number(o)==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый skeleton-loader с анимацией wave.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <>
    <SkeletonLoader width="350px" />
  </>
)
`}),t.jsx(r,{description:"Skeleton-loader с анимацией pulse.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <>
    <SkeletonLoader width="350px" animation="pulse" />
  </>
)
`}),t.jsx(r,{description:"Отображение нескольких skeleton-блоков через count.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <>
    <SkeletonLoader width="115px" count={3} height="50px" />
    <SkeletonLoader width="177px" count={2} height="50px" />
  </>
)
`}),t.jsx(r,{minHeight:400,description:"Примеры разных размеров заглушек.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ display: 'grid', gap: '12px' }}>
    <SkeletonLoader width="100%" height="24px" />
    <SkeletonLoader width="260px" height="48px" />
    <SkeletonLoader width="140px" height="140px" />
  </div>
)
`}),t.jsx(k,{argsTypes:j})]}),Number(o)==1&&t.jsx(L,{url:n}),Number(o)==2&&t.jsx(u,{componentName:"SkeletonLoader"})]})};function a(o){return m||d("ComponentReference",!1),m.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(c,{title:"Components/SkeletonLoader/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=53-31464"},jest:["SkeletonLoader.test.tsx"]}}),`
`,t.jsx(x,{children:t.jsx(m.Provider,{value:p,children:t.jsx(g,{})})})]})}function xo(o={}){const{wrapper:e}={...l(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(a,{...o})}):a()}function d(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xo as default};
