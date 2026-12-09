import{j as r}from"./icons-Bxu0fHTk.js";import{u as g,M as c,U as l}from"./blocks-BVi8fu1i.js";import{P as B,T as u,C as m}from"./Tests-B9Lz38xR.js";import{B as p}from"./index-nAHBpyLT.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as a,H as f,E as e}from"./Header-B-iapbzz.js";import{F as b}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as j}from"./argsTypes-OnHSxFid.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=247-12141",v=()=>{const[o,t]=x.useState(0);return r.jsxs("div",{className:a.wrapper,children:[r.jsx(f,{title:"Badge",description:"Badge отображает короткую статусную метку рядом с элементом интерфейса. Компонент поддерживает цвет, размер и вариант отображения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Badge",figmaLink:s}),r.jsx("div",{className:a.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>t(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>t(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>t(2)})]})}),Number(o)==0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:150,description:"Базовый Badge со значениями по умолчанию.",code:`import { Badge } from '@nlmk/ds-2.0';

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
`,r.jsx(l,{children:r.jsx(m.Provider,{value:p,children:r.jsx(v,{})})})]})}function ao(o={}){const{wrapper:t}={...g(),...o.components};return t?r.jsx(t,{...o,children:r.jsx(d,{...o})}):d()}function n(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ao as default};
