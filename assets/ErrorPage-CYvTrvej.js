import{j as r}from"./icons-BBmS8kV3.js";import{u as c,M as l,U as x}from"./blocks-KjokNA_c.js";import{P as g,T as f,C as m}from"./Tests-nYmf37QA.js";import{E as p}from"./index-_39K_qZp.js";import{r as u}from"./iframe-BKmc9y2H.js";import{s,H as E,E as i}from"./Header-Bnd9vDEc.js";import{F as b}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as e}from"./index-C5FkhLuA.js";import{a as j}from"./argsTypes-fLgjgmKq.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-BOQvLtwE.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const h="ErrorPage",n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-80936",v=`import { ErrorPage } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ minHeight: '560px' }}>
    <ErrorPage
      errorCode={403}
      description="Нет доступа к разделу"
      hint="Обратитесь к администратору для получения прав."
    />
  </div>
)
`,P=`import { ErrorPage } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ minHeight: '560px' }}>
    <ErrorPage
      errorCode={404}
      description="Страница не найдена"
      hint="Проверьте адрес или перейдите в нужный раздел через меню."
    />
  </div>
)
`,C=`import { ErrorPage } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ minHeight: '560px' }}>
    <ErrorPage
      errorCode={500}
      description="Временная ошибка сервиса"
      hint="Обновите страницу позже или повторите запрос."
    />
  </div>
)
`,N=`import { ErrorPage } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ minHeight: '560px' }}>
    <ErrorPage />
  </div>
)
`,k=()=>{const[t,o]=u.useState(0);return r.jsxs("div",{className:s.wrapper,children:[r.jsx(E,{title:"Error page",description:"ErrorPage отображает код ошибки, описание и подсказку для пользователя. Компонент поддерживает преднастроенные состояния для кодов 403 и 404, а также кастомные тексты.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${h}`,figmaLink:n}),r.jsx("div",{className:s.tabs,children:r.jsxs(e,{children:[r.jsx(e.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(e.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(e.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(i,{minHeight:700,description:"Состояние ошибки доступа с кодом 403.",code:v}),r.jsx(i,{minHeight:700,description:"Состояние ошибки отсутствующей страницы с кодом 404.",code:P}),r.jsx(i,{minHeight:700,description:"Кастомизация текста ошибки и подсказки для произвольного кода.",code:C}),r.jsx(i,{minHeight:700,description:"Отображение значений по умолчанию без передачи пропсов.",code:N}),r.jsx(g,{argsTypes:j})]}),Number(t)==1&&r.jsx(b,{url:n}),Number(t)==2&&r.jsx(f,{componentName:"ErrorPage"})]})};function a(t){return m||d("ComponentReference",!1),m.Provider||d("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(l,{title:"Components/ErrorPage/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-80936"},jest:["ErrorPage.test.tsx"]}}),`
`,r.jsx(x,{children:r.jsx(m.Provider,{value:p,children:r.jsx(k,{})})})]})}function ft(t={}){const{wrapper:o}={...c(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(a,{...t})}):a()}function d(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ft as default};
