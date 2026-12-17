import{j as t}from"./icons-BVTK_0fk.js";import{u as a,M as l,U as k}from"./blocks-BVZXo54B.js";import{P as f,T as x,C as p}from"./Tests-6hm_MZZJ.js";import{L as m}from"./index-D395StUB.js";import{r as u}from"./iframe-CWxoAwKP.js";import{s as n,H as h,E as r}from"./Header-BZNi_Na9.js";import{F as b}from"./FigmaEmbed-CYXHmJoM.js";import{T as e}from"./index-3GPezEHN.js";import{a as L}from"./argsTypes-BkAE8Ij_.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=302-6485",w=()=>{const[o,i]=u.useState(0);return t.jsxs("div",{className:n.wrapper,children:[t.jsx(h,{title:"Link",description:"Link используется для навигации по URL и поддерживает размеры, target, иконки и состояния disabled/preventRedirect.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Link",figmaLink:s}),t.jsx("div",{className:n.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>i(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>i(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>i(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{minHeight:200,description:"Базовая текстовая ссылка.",code:`import { Link } from '@nlmk/ds-2.0';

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
