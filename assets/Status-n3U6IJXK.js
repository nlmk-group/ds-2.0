import{j as t}from"./icons-CTa7H593.js";import{u,M as l,U as d}from"./blocks-BmaaZSto.js";import{P as S,T as f,C as m}from"./Tests-B3vUAEZ5.js";import{S as s}from"./index-MqfXIvlh.js";import{r as x}from"./iframe-CKMXUIBj.js";import{s as p,H as C,E as i}from"./Header-DskoMHD-.js";import{F as j}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as e}from"./index-CnWro7GK.js";import{a as b}from"./argsTypes-Y0WBryUA.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-CPNEMPC8.js";import"./IconFrame-8ncqHy29.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469",g=()=>{const[o,r]=x.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(C,{title:"Status",description:"Status используется для отображения текущего состояния объекта и поддерживает цвет, заливку, размер и пользовательскую иконку.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Status",figmaLink:n}),t.jsx("div",{className:p.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:150,description:"Базовое отображение статуса.",code:`import { Status } from '@nlmk/ds-2.0';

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
`,t.jsx(d,{children:t.jsx(m.Provider,{value:s,children:t.jsx(g,{})})})]})}function lo(o={}){const{wrapper:r}={...u(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function c(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lo as default};
