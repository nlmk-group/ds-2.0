import{j as r}from"./icons-Bxu0fHTk.js";import{u as c,M as l,U as x}from"./blocks-BVi8fu1i.js";import{P as g,T as f,C as m}from"./Tests-B9Lz38xR.js";import{E as p}from"./index-ByxkeKOc.js";import{r as u}from"./iframe-CnslZqWi.js";import{s,H as E,E as i}from"./Header-B-iapbzz.js";import{F as b}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as e}from"./index-COjEWgVk.js";import{a as j}from"./argsTypes-fLgjgmKq.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-BdhlgwVE.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const h="ErrorPage",n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-80936",v=`import { ErrorPage } from '@nlmk/ds-2.0';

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
`,r.jsx(x,{children:r.jsx(m.Provider,{value:p,children:r.jsx(k,{})})})]})}function lt(t={}){const{wrapper:o}={...c(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(a,{...t})}):a()}function d(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lt as default};
