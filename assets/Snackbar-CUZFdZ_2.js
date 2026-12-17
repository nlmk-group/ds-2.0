import{j as o}from"./icons-CTa7H593.js";import{u as k,M as x,U as f}from"./blocks-BmaaZSto.js";import{P as u,T as j,C as n}from"./Tests-B3vUAEZ5.js";import{a as S,S as a}from"./index-BxH6ziPo.js";import{r as C}from"./iframe-CKMXUIBj.js";import{s as c,H as g,E as i}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as m}from"./index-CnWro7GK.js";import{a as v}from"./argsTypes-j3NFeYoz.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="Snackbar",l="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=280-8187",w=()=>{const[t,r]=C.useState(0),e=p=>t===p;return o.jsxs("div",{className:c.wrapper,children:[o.jsx(g,{title:s,description:"Snackbar отображает краткие уведомления о событиях и поддерживает цветовые варианты, действия пользователя, таймер и автоскрытие.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:l}),o.jsx("div",{className:c.tabs,children:o.jsxs(m,{children:[o.jsx(m.Tab,{label:"Разработчику",active:e(0),onClick:()=>r(0)}),o.jsx(m.Tab,{label:"Дизайнеру",active:e(1),onClick:()=>r(1)}),o.jsx(m.Tab,{label:"Тестирование",active:e(2),onClick:()=>r(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{description:"Базовое отображение уведомления.",code:`import { Snackbar } from '@nlmk/ds-2.0';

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
