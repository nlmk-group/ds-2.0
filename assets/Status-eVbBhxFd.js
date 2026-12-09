import{j as t}from"./icons-Bxu0fHTk.js";import{u,M as l,U as d}from"./blocks-BVi8fu1i.js";import{P as S,T as f,C as m}from"./Tests-B9Lz38xR.js";import{S as s}from"./index-tlD8Y6os.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as p,H as C,E as i}from"./Header-B-iapbzz.js";import{F as j}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as e}from"./index-COjEWgVk.js";import{a as b}from"./argsTypes-CyFnv2Ca.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DVxCwWzN.js";import"./IconFrame-DhQHX0SH.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469",g=()=>{const[o,r]=x.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(C,{title:"Status",description:"Status используется для отображения текущего состояния объекта и поддерживает цвет, заливку, размер и пользовательскую иконку.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Status",figmaLink:n}),t.jsx("div",{className:p.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:150,description:"Базовое отображение статуса.",code:`import { Status } from '@nlmk/ds-2.0';

export default () => (
  <Status icon="IconCloudDoneOutlined24">Опубликован</Status>
)`}),t.jsx(i,{description:"Цветовые состояния статуса через prop color.",code:`import { Status } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Status icon="IconCloudDoneOutlined24">Опубликован</Status>
    <Status icon="IconBlockCloseOutlined24" color="error">Отменён</Status>
    <Status icon="IconAllDoneDoubleCheckOutlined24" color="success">Закреплён</Status>
    <Status icon="IconPeopleCheckDoneOutlined24" color="warning">В работе</Status>
    <Status icon="IconEditPenOutlined24" color="grey">Черновик</Status>
  </>
)`}),t.jsx(i,{description:"Варианты заливки фона через prop fill.",code:`import { Status } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Status icon="IconCloudDoneOutlined24" fill="solid">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" fill="clear">Опубликован</Status>
  </>
)`}),t.jsx(i,{minHeight:230,description:"Сравнение размеров статуса.",code:`import { Status } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Status icon="IconCloudDoneOutlined16" size="s">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" size="m">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" size="l">Опубликован</Status>
  </>
)`}),t.jsx(i,{minHeight:170,description:"Передача пользовательской иконки как JSX-элемента.",code:`import { Status, IconCloudDoneOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <Status icon={<IconCloudDoneOutlined24 htmlColor="var(--spectrum-green-50)" />} color="success">
    Опубликован
  </Status>
)`}),t.jsx(S,{argsTypes:b})]}),Number(o)==1&&t.jsx(j,{url:n}),Number(o)==2&&t.jsx(f,{componentName:"Status"})]})};function a(o){return m||c("ComponentReference",!1),m.Provider||c("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/Status/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469"},jest:["Status.test.tsx"]}}),`
`,t.jsx(d,{children:t.jsx(m.Provider,{value:s,children:t.jsx(g,{})})})]})}function no(o={}){const{wrapper:r}={...u(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function c(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{no as default};
