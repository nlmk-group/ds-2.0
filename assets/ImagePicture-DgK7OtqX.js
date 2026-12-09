import{j as t}from"./icons-Bxu0fHTk.js";import{u as f,M as b,U as h}from"./blocks-BVi8fu1i.js";import{P as j,T as P,C as p}from"./Tests-B9Lz38xR.js";import{b as a}from"./index-m_ngY8aJ.js";import{r as I}from"./iframe-CnslZqWi.js";import{s,H as C,E as i}from"./Header-B-iapbzz.js";import{F as k}from"./FigmaEmbed-BAq65vY8.js";import{g as N}from"./utils-BWsSlcHq.js";import{T as m}from"./index-COjEWgVk.js";import{a as v}from"./argsTypes-CNqihCeg.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-79131",A=()=>{const[r,o]=I.useState(0),e=N("/img/image_career.jpg"),u=`import { ImagePicture } from '@nlmk/ds-2.0';

const App = () => {
  const path = '${e}';

  return (
    <ImagePicture src={path} alt="Описание изображения" />
  )
};

export default App;
`,g=`import { ImagePicture } from '@nlmk/ds-2.0';

const App = () => {
  const path = '${e}';

  return (
    <>
      <ImagePicture src={path} aspectRatio='ratio-16x9' />
      <ImagePicture src={path} aspectRatio='ratio-1x1' />
    </>
  )
};

export default App;
`,l=`import { ImagePicture } from '@nlmk/ds-2.0';

const App = () => {
  const path = '${e}';

  return (
    <>
      <ImagePicture src={path} radius='radius-8px' />
    </>
  )
};

export default App;
`,x=`import { ImagePicture } from '@nlmk/ds-2.0';

const App = () => {
  const path = '${e}';

  return (
    <ImagePicture src={path} zoom={false} />
  )
};

export default App;
`;return t.jsxs("div",{className:`${s.wrapper} ${s.subtlePreview}`,children:[t.jsx(C,{title:"ImagePicture",description:"ImagePicture отображает изображение с настройкой соотношения сторон, скругления и зума при наведении. Компонент также поддерживает состояние без изображения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ImagePicture",figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>o(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>o(1)}),t.jsx(m.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>o(2)})]})}),Number(r)===0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:700,description:"Базовое отображение изображения.",code:u}),t.jsx(i,{minHeight:900,description:"Сравнение соотношений сторон изображения.",code:g}),t.jsx(i,{minHeight:700,description:"Скругление углов через проп radius.",code:l}),t.jsx(i,{minHeight:700,description:"Отключение зума при наведении через zoom={false}.",code:x}),t.jsx(i,{minHeight:700,description:"Состояние компонента без переданного src.",code:`import { ImagePicture } from '@nlmk/ds-2.0';

const App = () => (
  <ImagePicture aspectRatio="ratio-4x3" radius="radius-4px" />
);

export default App;
`}),t.jsx(j,{argsTypes:v})]}),Number(r)===1&&t.jsx(k,{url:c}),Number(r)===2&&t.jsx(P,{componentName:"ImagePicture"})]})};function n(r){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(b,{title:"Components/ImagePicture/Info",component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-79131"},jest:["ImagePicture.test.tsx"]}}),`
`,t.jsx(h,{children:t.jsx(p.Provider,{value:a,children:t.jsx(A,{})})})]})}function lr(r={}){const{wrapper:o}={...f(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(n,{...r})}):n()}function d(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lr as default};
