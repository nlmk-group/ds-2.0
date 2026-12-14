import{j as t}from"./icons-BBmS8kV3.js";import{u,M as l,U as d}from"./blocks-KjokNA_c.js";import{P as S,T as f,C as m}from"./Tests-nYmf37QA.js";import{S as s}from"./index-DUtc2BX9.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s as p,H as C,E as i}from"./Header-Bnd9vDEc.js";import{F as j}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as e}from"./index-C5FkhLuA.js";import{a as b}from"./argsTypes-DrFWsF1_.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-C2lrAaNz.js";import"./IconFrame-VQdVOthk.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469",g=()=>{const[o,r]=x.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(C,{title:"Status",description:"Status используется для отображения текущего состояния объекта и поддерживает цвет, заливку, размер и пользовательскую иконку.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Status",figmaLink:n}),t.jsx("div",{className:p.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:150,description:"Базовое отображение статуса.",code:`import { Status } from '@nlmk/ds-2.0';

export default () => (
  <Status icon="IconCloudDoneOutlined24">Опубликован</Status>
)`}),t.jsx(i,{description:"Цветовые состояния статуса через prop color.",code:`import { Status } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Status icon="IconCloudDoneOutlined24">Опубликован</Status>
    <Status icon="IconBlockCloseOutlined24" color="error">Отменён</Status>
    <Status icon="IconAllDoneDoubleCheckOutlined24" color="success">Закреплён</Status>
    <Status icon="IconPeopleCheckDoneOutlined24" color="warning">В работе</Status>
    <Status icon="IconEditPenOutlined24" color="grey">Черновик</Status>
  </>
)`}),t.jsx(i,{description:"Варианты заливки фона через prop fill.",code:`import { Status } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Status icon="IconCloudDoneOutlined24" fill="solid">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" fill="clear">Опубликован</Status>
  </>
)`}),t.jsx(i,{minHeight:230,description:"Сравнение размеров статуса.",code:`import { Status } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Status icon="IconCloudDoneOutlined16" size="s">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" size="m">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" size="l">Опубликован</Status>
  </>
)`}),t.jsx(i,{minHeight:170,description:"Передача пользовательской иконки как JSX-элемента.",code:`import { Status, IconCloudDoneOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <Status icon={<IconCloudDoneOutlined24 htmlColor="var(--spectrum-green-50)" />} color="success">
    Опубликован
  </Status>
)`}),t.jsx(S,{argsTypes:b})]}),Number(o)==1&&t.jsx(j,{url:n}),Number(o)==2&&t.jsx(f,{componentName:"Status"})]})};function a(o){return m||c("ComponentReference",!1),m.Provider||c("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/Status/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469"},jest:["Status.test.tsx"]}}),`
`,t.jsx(d,{children:t.jsx(m.Provider,{value:s,children:t.jsx(g,{})})})]})}function uo(o={}){const{wrapper:r}={...u(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function c(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{uo as default};
