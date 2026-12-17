import{j as o}from"./icons-BVTK_0fk.js";import{u as k,M as x,U as f}from"./blocks-BVZXo54B.js";import{P as u,T as j,C as n}from"./Tests-6hm_MZZJ.js";import{a as S,S as a}from"./index-DlGvqKTs.js";import{r as C}from"./iframe-CWxoAwKP.js";import{s as c,H as g,E as i}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as m}from"./index-3GPezEHN.js";import{a as v}from"./argsTypes-C0dCYssM.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="Snackbar",l="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=280-8187",w=()=>{const[t,r]=C.useState(0),e=p=>t===p;return o.jsxs("div",{className:c.wrapper,children:[o.jsx(g,{title:s,description:"Snackbar отображает краткие уведомления о событиях и поддерживает цветовые варианты, действия пользователя, таймер и автоскрытие.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:l}),o.jsx("div",{className:c.tabs,children:o.jsxs(m,{children:[o.jsx(m.Tab,{label:"Разработчику",active:e(0),onClick:()=>r(0)}),o.jsx(m.Tab,{label:"Дизайнеру",active:e(1),onClick:()=>r(1)}),o.jsx(m.Tab,{label:"Тестирование",active:e(2),onClick:()=>r(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{description:"Базовое отображение уведомления.",code:`import { Snackbar } from '@nlmk/ds-2.0';

export default () => (
  <Snackbar>Snackbar по умолчанию</Snackbar>
)
              `}),o.jsx(i,{minHeight:600,description:"Цветовые варианты уведомления.",code:`import { Snackbar } from '@nlmk/ds-2.0';

const colors = [${Object.values(S).map(p=>`"${p}"`).join(", ")}]
export default () => (
  <>
    {colors.map(color => {
      return <Snackbar key={color} color={color}>Варианты цвета Snackbar</Snackbar>
    })}
  </>
)
              `}),o.jsx(i,{description:"Уведомление с иконкой, действием и кнопкой закрытия.",code:`import { Snackbar } from '@nlmk/ds-2.0';

export default () => (
  <Snackbar
    color="light-sky"
    startIcon
    actionButton={() => console.log('Action clicked')}
    actionText="Открыть"
    onClose={() => console.log('Close clicked')}
  >
    Уведомление с действием и кнопкой закрытия.
  </Snackbar>
)`}),o.jsx(i,{description:"Автоматическое скрытие с таймером обратного отсчета.",code:`import { Snackbar } from '@nlmk/ds-2.0';

export default () => (
  <Snackbar
    color="red"
    type="fill"
    showCountdown
    autoHideDuration={10000}
    onClose={() => console.log('Snackbar hidden')}
  >
    Автоматическое скрытие с таймером.
  </Snackbar>
)`}),o.jsx(u,{argsTypes:v})]}),t==1&&o.jsx(h,{url:l}),t==2&&o.jsx(j,{componentName:s})]})};function d(t){return n||b("ComponentReference",!1),n.Provider||b("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(x,{title:"Components/Snackbar/Info",component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=280-8187"},jest:["Snackbar.test.tsx"]}}),`
`,o.jsx(f,{children:o.jsx(n.Provider,{value:a,children:o.jsx(w,{})})})]})}function jt(t={}){const{wrapper:r}={...k(),...t.components};return r?o.jsx(r,{...t,children:o.jsx(d,{...t})}):d()}function b(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{jt as default};
