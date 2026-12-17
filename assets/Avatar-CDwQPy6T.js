import{j as t}from"./icons-CTa7H593.js";import{u as x,M as g,U as A}from"./blocks-BmaaZSto.js";import{P as u,T as j,C as p}from"./Tests-B3vUAEZ5.js";import{A as n}from"./index-gXlN0ytP.js";import{r as b}from"./iframe-CKMXUIBj.js";import{s as c,H as h,E as i}from"./Header-DskoMHD-.js";import{F as k}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{g as S}from"./utils-BWsSlcHq.js";import{T as m}from"./index-CnWro7GK.js";import{a as C}from"./argsTypes-BZAGYS4S.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="Avatar",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=410-50529",e=S("/img/avatar_mock.png"),I=()=>{const[r,o]=b.useState(0),a=f=>r===f;return t.jsxs("div",{className:c.wrapper,children:[t.jsx(h,{title:s,description:"Avatar отображает профиль пользователя в виде изображения, инициалов или стандартной иконки. Компонент поддерживает размеры, индикатор статуса, числовой индикатор и бейдж.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:c.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:a(0),onClick:()=>o(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:a(1),onClick:()=>o(1)}),t.jsx(m.Tab,{label:"Тестирование",active:a(2),onClick:()=>o(2)})]})}),r==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:220,description:"Базовый Avatar с иконкой пользователя.",code:`import { Avatar } from '@nlmk/ds-2.0';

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
`,t.jsx(A,{children:t.jsx(p.Provider,{value:n,children:t.jsx(I,{})})})]})}function Ar(r={}){const{wrapper:o}={...x(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(l,{...r})}):l()}function v(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Ar as default};
