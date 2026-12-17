import{j as t}from"./icons-BVTK_0fk.js";import{u as x,M as g,U as A}from"./blocks-BVZXo54B.js";import{P as u,T as j,C as p}from"./Tests-6hm_MZZJ.js";import{A as n}from"./index-Cfl-MaiH.js";import{r as b}from"./iframe-CWxoAwKP.js";import{s as c,H as h,E as i}from"./Header-BZNi_Na9.js";import{F as k}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{g as S}from"./utils-BWsSlcHq.js";import{T as m}from"./index-3GPezEHN.js";import{a as C}from"./argsTypes-CXy-mcrR.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="Avatar",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=410-50529",e=S("/img/avatar_mock.png"),I=()=>{const[r,o]=b.useState(0),a=f=>r===f;return t.jsxs("div",{className:c.wrapper,children:[t.jsx(h,{title:s,description:"Avatar отображает профиль пользователя в виде изображения, инициалов или стандартной иконки. Компонент поддерживает размеры, индикатор статуса, числовой индикатор и бейдж.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:c.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:a(0),onClick:()=>o(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:a(1),onClick:()=>o(1)}),t.jsx(m.Tab,{label:"Тестирование",active:a(2),onClick:()=>o(2)})]})}),r==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:220,description:"Базовый Avatar с иконкой пользователя.",code:`import { Avatar } from '@nlmk/ds-2.0';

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
