import{j as o}from"./icons-BBmS8kV3.js";import{u as k,M as x,U as f}from"./blocks-KjokNA_c.js";import{P as u,T as j,C as n}from"./Tests-nYmf37QA.js";import{a as S,S as a}from"./index-CItrkSE1.js";import{r as C}from"./iframe-BKmc9y2H.js";import{s as c,H as g,E as i}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as m}from"./index-C5FkhLuA.js";import{a as v}from"./argsTypes-pGgAUAXH.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="Snackbar",l="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=280-8187",w=()=>{const[t,r]=C.useState(0),e=p=>t===p;return o.jsxs("div",{className:c.wrapper,children:[o.jsx(g,{title:s,description:"Snackbar отображает краткие уведомления о событиях и поддерживает цветовые варианты, действия пользователя, таймер и автоскрытие.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:l}),o.jsx("div",{className:c.tabs,children:o.jsxs(m,{children:[o.jsx(m.Tab,{label:"Разработчику",active:e(0),onClick:()=>r(0)}),o.jsx(m.Tab,{label:"Дизайнеру",active:e(1),onClick:()=>r(1)}),o.jsx(m.Tab,{label:"Тестирование",active:e(2),onClick:()=>r(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{description:"Базовое отображение уведомления.",code:`import { Snackbar } from '@nlmk/ds-2.0';

export default () => (
  <Snackbar>Snackbar по умолчанию</Snackbar>
)
              `}),o.jsx(i,{minHeight:600,description:"Цветовые варианты уведомления.",code:`import { Snackbar } from '@nlmk/ds-2.0';

const colors = [${Object.values(S).map(p=>`"${p}"`).join(", ")}]
export default () => (
  <>
    {colors.map(color => {
      return <Snackbar key={color} color={color}>Варианты цвета Snackbar</Snackbar>
    })}
  </>
)
              `}),o.jsx(i,{description:"Уведомление с иконкой, действием и кнопкой закрытия.",code:`import { Snackbar } from '@nlmk/ds-2.0';

export default () => (
  <Snackbar
    color="light-sky"
    startIcon
    actionButton={() => console.log('Action clicked')}
    actionText="Открыть"
    onClose={() => console.log('Close clicked')}
  >
    Уведомление с действием и кнопкой закрытия.
  </Snackbar>
)`}),o.jsx(i,{description:"Автоматическое скрытие с таймером обратного отсчета.",code:`import { Snackbar } from '@nlmk/ds-2.0';

export default () => (
  <Snackbar
    color="red"
    type="fill"
    showCountdown
    autoHideDuration={10000}
    onClose={() => console.log('Snackbar hidden')}
  >
    Автоматическое скрытие с таймером.
  </Snackbar>
)`}),o.jsx(u,{argsTypes:v})]}),t==1&&o.jsx(h,{url:l}),t==2&&o.jsx(j,{componentName:s})]})};function d(t){return n||b("ComponentReference",!1),n.Provider||b("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(x,{title:"Components/Snackbar/Info",component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=280-8187"},jest:["Snackbar.test.tsx"]}}),`
`,o.jsx(f,{children:o.jsx(n.Provider,{value:a,children:o.jsx(w,{})})})]})}function ut(t={}){const{wrapper:r}={...k(),...t.components};return r?o.jsx(r,{...t,children:o.jsx(d,{...t})}):d()}function b(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ut as default};
