import{j as t}from"./icons-CTa7H593.js";import{u as l,M as c,U as x}from"./blocks-BmaaZSto.js";import{P as k,T as u,C as m}from"./Tests-B3vUAEZ5.js";import{r as f,S as p}from"./iframe-CKMXUIBj.js";import{s,H as h,E as r}from"./Header-DskoMHD-.js";import{F as L}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as j}from"./argsTypes-C7XJEty9.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=53-31464",b="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/SkeletonLoader",g=()=>{const[o,e]=f.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(h,{title:"SkeletonLoader",description:"SkeletonLoader отображает анимированные заглушки во время загрузки данных. Компонент поддерживает настройку размера, анимации и количества элементов.",isStable:!0,codeLink:b,figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>e(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>e(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>e(2)})]})}),Number(o)==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый skeleton-loader с анимацией wave.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <>
    <SkeletonLoader width="350px" />
  </>
)
`}),t.jsx(r,{description:"Skeleton-loader с анимацией pulse.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <>
    <SkeletonLoader width="350px" animation="pulse" />
  </>
)
`}),t.jsx(r,{description:"Отображение нескольких skeleton-блоков через count.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <>
    <SkeletonLoader width="115px" count={3} height="50px" />
    <SkeletonLoader width="177px" count={2} height="50px" />
  </>
)
`}),t.jsx(r,{minHeight:400,description:"Примеры разных размеров заглушек.",code:`import { SkeletonLoader } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ display: 'grid', gap: '12px' }}>
    <SkeletonLoader width="100%" height="24px" />
    <SkeletonLoader width="260px" height="48px" />
    <SkeletonLoader width="140px" height="140px" />
  </div>
)
`}),t.jsx(k,{argsTypes:j})]}),Number(o)==1&&t.jsx(L,{url:n}),Number(o)==2&&t.jsx(u,{componentName:"SkeletonLoader"})]})};function a(o){return m||d("ComponentReference",!1),m.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(c,{title:"Components/SkeletonLoader/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=53-31464"},jest:["SkeletonLoader.test.tsx"]}}),`
`,t.jsx(x,{children:t.jsx(m.Provider,{value:p,children:t.jsx(g,{})})})]})}function ko(o={}){const{wrapper:e}={...l(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(a,{...o})}):a()}function d(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ko as default};
