import{j as t}from"./icons-Bxu0fHTk.js";import{u as x,M as g,U as A}from"./blocks-BVi8fu1i.js";import{P as u,T as j,C as p}from"./Tests-B9Lz38xR.js";import{A as n}from"./index-CamiQXQT.js";import{r as b}from"./iframe-CnslZqWi.js";import{s as c,H as h,E as i}from"./Header-B-iapbzz.js";import{F as k}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{g as S}from"./utils-BWsSlcHq.js";import{T as m}from"./index-COjEWgVk.js";import{a as C}from"./argsTypes-SNwxL9DG.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="Avatar",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=410-50529",e=S("/img/avatar_mock.png"),I=()=>{const[r,o]=b.useState(0),a=f=>r===f;return t.jsxs("div",{className:c.wrapper,children:[t.jsx(h,{title:s,description:"Avatar отображает профиль пользователя в виде изображения, инициалов или стандартной иконки. Компонент поддерживает размеры, индикатор статуса, числовой индикатор и бейдж.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:c.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:a(0),onClick:()=>o(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:a(1),onClick:()=>o(1)}),t.jsx(m.Tab,{label:"Тестирование",active:a(2),onClick:()=>o(2)})]})}),r==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:220,description:"Базовый Avatar с иконкой пользователя.",code:`import { Avatar } from '@nlmk/ds-2.0';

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
`,t.jsx(A,{children:t.jsx(p.Provider,{value:n,children:t.jsx(I,{})})})]})}function vr(r={}){const{wrapper:o}={...x(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(l,{...r})}):l()}function v(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{vr as default};
