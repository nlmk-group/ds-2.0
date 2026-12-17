import{j as r}from"./icons-CTa7H593.js";import{u as c,M as l,U as x}from"./blocks-BmaaZSto.js";import{P as g,T as f,C as m}from"./Tests-B3vUAEZ5.js";import{E as p}from"./index-B9Q1yD5X.js";import{r as u}from"./iframe-CKMXUIBj.js";import{s,H as E,E as i}from"./Header-DskoMHD-.js";import{F as b}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as e}from"./index-CnWro7GK.js";import{a as j}from"./argsTypes-fLgjgmKq.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-DinipDe0.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const h="ErrorPage",n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-80936",v=`import { ErrorPage } from '@nlmk/ds-2.0';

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
`,r.jsx(x,{children:r.jsx(m.Provider,{value:p,children:r.jsx(k,{})})})]})}function ut(t={}){const{wrapper:o}={...c(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(a,{...t})}):a()}function d(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ut as default};
