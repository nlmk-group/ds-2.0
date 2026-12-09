import{j as o}from"./icons-Bxu0fHTk.js";import{u as k,M as x,U as f}from"./blocks-BVi8fu1i.js";import{P as u,T as j,C as n}from"./Tests-B9Lz38xR.js";import{a as S,S as a}from"./index-Dfx0bLzR.js";import{r as C}from"./iframe-CnslZqWi.js";import{s as c,H as g,E as i}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as e}from"./index-COjEWgVk.js";import{a as v}from"./argsTypes-pll2DcWg.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="Snackbar",l="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=280-8187",w=()=>{const[t,r]=C.useState(0),m=p=>t===p;return o.jsxs("div",{className:c.wrapper,children:[o.jsx(g,{title:s,description:"Snackbar отображает краткие уведомления о событиях и поддерживает цветовые варианты, действия пользователя, таймер и автоскрытие.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:l}),o.jsx("div",{className:c.tabs,children:o.jsxs(e,{children:[o.jsx(e.Tab,{label:"Разработчику",active:m(0),onClick:()=>r(0)}),o.jsx(e.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>r(1)}),o.jsx(e.Tab,{label:"Тестирование",active:m(2),onClick:()=>r(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{description:"Базовое отображение уведомления.",code:`import { Snackbar } from '@nlmk/ds-2.0';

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
`,o.jsx(f,{children:o.jsx(n.Provider,{value:a,children:o.jsx(w,{})})})]})}function kt(t={}){const{wrapper:r}={...k(),...t.components};return r?o.jsx(r,{...t,children:o.jsx(d,{...t})}):d()}function b(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{kt as default};
