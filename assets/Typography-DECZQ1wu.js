import{j as o}from"./icons-Bxu0fHTk.js";import{u,M as g,U as x}from"./blocks-BVi8fu1i.js";import{P as h,T as v,C as e}from"./Tests-B9Lz38xR.js";import{T as a}from"./index-DWNCB1kg.js";import{r as f}from"./iframe-CnslZqWi.js";import{s as n,H as B,E as s}from"./Header-B-iapbzz.js";import{F as T}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as r}from"./index-COjEWgVk.js";import{a as M}from"./argsTypes-DRyVk8w3.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const m="Typography",d="https://www.figma.com/design/7GI4zrw0ZKhFKb6oMWvAK9/NLMK-Typo?node-id=5635-99311&t=GnmwsdqmCXZcM99O-1",b=()=>{const[t,i]=f.useState(0),p=y=>t===y;return o.jsxs("div",{className:n.wrapper,children:[o.jsx(B,{title:m,description:"Стили заголовков, основного текста и подписей.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:d}),o.jsx("div",{className:n.tabs,children:o.jsxs(r,{children:[o.jsx(r.Tab,{label:"Разработчику",active:p(0),onClick:()=>i(0)}),o.jsx(r.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>i(1)}),o.jsx(r.Tab,{label:"Тестирование",active:p(2),onClick:()=>i(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(s,{description:"Иерархия текста в производственной сводке",code:`import { Box, Typography } from '@nlmk/ds-2.0';

const App = () => (
  <Box flexDirection="column" gap={12}>
    <Typography variant="Caption">Сменный отчёт · 08:00–20:00</Typography>
    <Typography variant="Heading2">Выпуск стали</Typography>
    <Typography variant="Body1">За смену выплавлено 2 450 тонн стали. Все партии прошли контроль качества.</Typography>
    <Typography variant="Body1-Medium">Следующая проба в 20:30</Typography>
  </Box>
);

export default App;`}),o.jsx(s,{description:"Выберите стиль, чтобы сравнить размер, интерлиньяж и начертание на одном тексте.",code:`import { useState } from 'react';
import { Box, Typography } from '@nlmk/ds-2.0';

const SECTIONS = [
  { title: 'Заголовки (Headings)', variants: ['Heading1', 'Heading2', 'Heading3', 'Heading4'] },
  {
    title: 'Подзаголовки (Subheadings)',
    variants: ['Subheading1', 'Subheading2', 'Subheading2-Medium', 'Subheading3', 'Subheading3-Medium']
  },
  { title: 'Основной текст 18px (Body)', variants: ['Body', 'Body-Medium', 'Body-Bold'] },
  {
    title: 'Текст 16px (Body1)',
    variants: ['Body1', 'Body1-Medium', 'Body1Table-Medium', 'Body1Mono-Medium', 'Body1Mono-Bold', 'Body1-Bold']
  },
  {
    title: 'Текст 14px (Body2)',
    variants: ['Body2', 'Body2-Medium', 'Body2Mono-Medium', 'Body2Mono-Bold', 'Body2-Bold']
  },
  {
    title: 'Подписи 12px (Caption)',
    variants: ['Caption', 'Caption-Medium', 'Caption-Bold', 'CaptionMono', 'CaptionMono-Medium', 'CaptionMono-Bold']
  },
  { title: 'Дополнительный (Additional)', variants: ['Additional-Bold'] }
];

const App = () => {
  const [variant, setVariant] = useState('Body1');
  return (
    <Box flexDirection="column" gap={20}>
      <label>Стиль текста{' '}
        <select value={variant} onChange={event => setVariant(event.target.value)}>
          {SECTIONS.map(section => (
            <optgroup key={section.title} label={section.title}>
              {section.variants.map(value => <option key={value}>{value}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <Typography variant={variant}>Участок непрерывного литья стали</Typography>
    </Box>
  );
};

export default App;`}),o.jsx(h,{argsTypes:M})]}),t==1&&o.jsx(T,{url:d}),t==2&&o.jsx(v,{componentName:m})]})};function l(t){return e||c("ComponentReference",!1),e.Provider||c("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(g,{title:"Components/Typography/Info",component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/file/7GI4zrw0ZKhFKb6oMWvAK9/Typography?node-id=5635%3A99311&t=mHvj1XkP8SBQL42a-0"},jest:["Typography.test.tsx"]}}),`
`,o.jsx(x,{children:o.jsx(e.Provider,{value:a,children:o.jsx(b,{})})})]})}function lt(t={}){const{wrapper:i}={...u(),...t.components};return i?o.jsx(i,{...t,children:o.jsx(l,{...t})}):l()}function c(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lt as default};
