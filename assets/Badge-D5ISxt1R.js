import{j as r}from"./icons-BVTK_0fk.js";import{u as g,M as c,U as l}from"./blocks-BVZXo54B.js";import{P as B,T as u,C as m}from"./Tests-6hm_MZZJ.js";import{B as p}from"./index-BdWzvDyD.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s as a,H as f,E as e}from"./Header-BZNi_Na9.js";import{F as b}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as j}from"./argsTypes-BqhnSDN3.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=247-12141",v=()=>{const[o,t]=x.useState(0);return r.jsxs("div",{className:a.wrapper,children:[r.jsx(f,{title:"Badge",description:"Badge отображает короткую статусную метку рядом с элементом интерфейса. Компонент поддерживает цвет, размер и вариант отображения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Badge",figmaLink:s}),r.jsx("div",{className:a.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>t(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>t(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>t(2)})]})}),Number(o)==0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:150,description:"Базовый Badge со значениями по умолчанию.",code:`import { Badge } from '@nlmk/ds-2.0';

export default () =>(
  <Badge>1</Badge>
)`}),r.jsx(e,{description:"Цветовые варианты Badge: brand, grey, error, warning и success.",code:`import { Badge } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Badge>1</Badge>
    <Badge color="grey">1</Badge>
    <Badge color="error">1</Badge>
    <Badge color="warning">1</Badge>
    <Badge color="success">1</Badge>
  </>
)`}),r.jsx(e,{description:"Варианты отображения Badge: solid и outline.",code:`import { Badge } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Badge variant="outline">1</Badge>
    <Badge color="grey" variant="outline">1</Badge>
    <Badge color="error" variant="outline">1</Badge>
    <Badge color="warning" variant="outline">1</Badge>
    <Badge color="success" variant="outline">1</Badge>
  </>
)`}),r.jsx(e,{description:"Размеры Badge",code:`import { Badge } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Badge size="l">1</Badge>
    <Badge size="m">1</Badge>
    <Badge size="s">1</Badge>
    <Badge size="xs">1</Badge>
  </>
)`}),r.jsx(e,{description:"Кастомизация Badge через className и style.",code:`import { Badge } from '@nlmk/ds-2.0';

export default () =>(
  <Badge
    className="custom-badge"
    style={{ marginRight: 8 }}
  >
    New
  </Badge>
)`}),r.jsx(B,{argsTypes:j})]}),Number(o)==1&&r.jsx(b,{url:s}),Number(o)==2&&r.jsx(u,{componentName:"Badge"})]})};function d(o){return m||n("ComponentReference",!1),m.Provider||n("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(c,{title:"Components/Badge/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=247-12141"},jest:["Badge.test.tsx"]}}),`
`,r.jsx(l,{children:r.jsx(m.Provider,{value:p,children:r.jsx(v,{})})})]})}function co(o={}){const{wrapper:t}={...g(),...o.components};return t?r.jsx(t,{...o,children:r.jsx(d,{...o})}):d()}function n(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{co as default};
