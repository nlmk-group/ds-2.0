import{j as t}from"./icons-BBmS8kV3.js";import{u as x,M as g,U as A}from"./blocks-KjokNA_c.js";import{P as u,T as j,C as p}from"./Tests-nYmf37QA.js";import{A as n}from"./index-D6rQDQaP.js";import{r as b}from"./iframe-BKmc9y2H.js";import{s as c,H as h,E as i}from"./Header-Bnd9vDEc.js";import{F as k}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{g as S}from"./utils-BWsSlcHq.js";import{T as m}from"./index-C5FkhLuA.js";import{a as C}from"./argsTypes-DPq13TrA.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="Avatar",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=410-50529",e=S("/img/avatar_mock.png"),I=()=>{const[r,o]=b.useState(0),a=f=>r===f;return t.jsxs("div",{className:c.wrapper,children:[t.jsx(h,{title:s,description:"Avatar отображает профиль пользователя в виде изображения, инициалов или стандартной иконки. Компонент поддерживает размеры, индикатор статуса, числовой индикатор и бейдж.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:c.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:a(0),onClick:()=>o(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:a(1),onClick:()=>o(1)}),t.jsx(m.Tab,{label:"Тестирование",active:a(2),onClick:()=>o(2)})]})}),r==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:220,description:"Базовый Avatar с иконкой пользователя.",code:`import { Avatar } from '@nlmk/ds-2.0';

const App = () => (
  <>
    <Avatar />
  </>
)
export default App
              `}),t.jsx(i,{description:"Размеры Avatar",code:`import { Avatar } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Avatar imageSrc="${e}" size="2xl" />
    <Avatar imageSrc="${e}" size="xl" />
    <Avatar imageSrc="${e}" size="l" />
    <Avatar imageSrc="${e}" size="m" />
    <Avatar imageSrc="${e}" size="s" />
  </>
)
              `}),t.jsx(i,{description:"Варианты контента: иконка, изображение и инициалы.",code:`import { Avatar } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Avatar />
    <Avatar imageSrc="${e}" />
    <Avatar userName='Антон' userSurname='Валуев' />
  </>
)
              `}),t.jsx(i,{description:"Fallback при ошибке загрузки imageSrc: переход к иконке.",code:`import { Avatar } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Avatar imageSrc="https://invalid-image-url.png" />
    <Avatar imageSrc="https://invalid-image-url.png" userName="Антон" userSurname="Валуев" />
  </>
)
              `}),t.jsx(i,{description:"Индикаторы состояния: online/offline и numberIndicator.",code:`import { Avatar } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Avatar online />
    <Avatar online={false} />
    <Avatar numberIndicator={8} />
  </>
)
              `}),t.jsx(i,{description:"Бейдж Avatar: стандартный и специальный через badgeSpecialIcon.",code:`import { Avatar, IconDoneCheckFilled16, IconBirthday16 } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Avatar badgeIconName={<IconDoneCheckFilled16 htmlColor="white" />} />
    <Avatar badgeIconName={<IconBirthday16 htmlColor="white" />} badgeSpecialIcon />
  </>
)
              `}),t.jsx(u,{argsTypes:C})]}),r==1&&t.jsx(k,{url:d}),r==2&&t.jsx(j,{componentName:s})]})};function l(r){return p||v("ComponentReference",!1),p.Provider||v("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(g,{title:"Components/Avatar/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=410-50529"},jest:["Avatar.test.tsx"]}}),`
`,t.jsx(A,{children:t.jsx(p.Provider,{value:n,children:t.jsx(I,{})})})]})}function gr(r={}){const{wrapper:o}={...x(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(l,{...r})}):l()}function v(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{gr as default};
