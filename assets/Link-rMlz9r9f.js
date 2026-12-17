import{j as t}from"./icons-CTa7H593.js";import{u as a,M as l,U as k}from"./blocks-BmaaZSto.js";import{P as f,T as x,C as p}from"./Tests-B3vUAEZ5.js";import{L as m}from"./index-VsIT_ZLG.js";import{r as u}from"./iframe-CKMXUIBj.js";import{s as n,H as h,E as r}from"./Header-DskoMHD-.js";import{F as b}from"./FigmaEmbed-DoTuYw3g.js";import{T as e}from"./index-CnWro7GK.js";import{a as L}from"./argsTypes-BPtUuOFV.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=302-6485",w=()=>{const[o,i]=u.useState(0);return t.jsxs("div",{className:n.wrapper,children:[t.jsx(h,{title:"Link",description:"Link используется для навигации по URL и поддерживает размеры, target, иконки и состояния disabled/preventRedirect.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Link",figmaLink:s}),t.jsx("div",{className:n.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>i(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>i(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>i(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{minHeight:200,description:"Базовая текстовая ссылка.",code:`import { Link } from '@nlmk/ds-2.0';

const App = () => (
  <Link href="https://www.w3schools.com/">Ссылка</Link>
);

export default App;
`}),t.jsx(r,{minHeight:220,description:"Заблокированная ссылка через disabled.",code:`import { Link } from '@nlmk/ds-2.0';

const App = () => (
  <Link href="https://www.w3schools.com/"
    disabled
  >
    Заблокированная ссылка
  </Link>
);

export default App;
`}),t.jsx(r,{description:"Ссылка с иконками слева и справа от текста.",code:`import { Link, Icon } from '@nlmk/ds-2.0';

const App = () => (
  <Link href="https://www.w3schools.com/"
    leftIcon={<Icon name='IconBunkerOutlined16' />}
    rightIcon={<Icon name='IconBunkerOutlined16' />}
  >
    Ссылка с иконками
  </Link>
);

export default App;
`}),t.jsx(r,{description:"Открытие ссылки в новой вкладке через target.",code:`import { Link } from '@nlmk/ds-2.0';

const App = () => (
  <Link href="https://www.w3schools.com/" target="blank">
    Открыть в новой вкладке
  </Link>
);

export default App;
`}),t.jsx(r,{description:"Перехват клика без перехода через preventRedirect.",code:`import { Link } from '@nlmk/ds-2.0';

const App = () => (
  <Link
    href="https://www.w3schools.com/"
    preventRedirect
    onClick={() => console.log('Ссылка нажата без перехода')}
  >
    Ссылка без перехода
  </Link>
);

export default App;
`}),t.jsx(f,{argsTypes:L})]}),Number(o)===1&&t.jsx(b,{url:s}),Number(o)===2&&t.jsx(x,{componentName:"Link"})]})};function c(o){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/Link/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=302-6485"},jest:["Link.test.tsx"]}}),`
`,t.jsx(k,{children:t.jsx(p.Provider,{value:m,children:t.jsx(w,{})})})]})}function uo(o={}){const{wrapper:i}={...a(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(c,{...o})}):c()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{uo as default};
