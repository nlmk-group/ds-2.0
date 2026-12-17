import{j as o}from"./icons-CTa7H593.js";import{u,M as g,U as x}from"./blocks-BmaaZSto.js";import{P as h,T as v,C as e}from"./Tests-B3vUAEZ5.js";import{T as a}from"./index-DBH8VCRT.js";import{r as f}from"./iframe-CKMXUIBj.js";import{s as n,H as B,E as s}from"./Header-DskoMHD-.js";import{F as T}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as r}from"./index-CnWro7GK.js";import{a as M}from"./argsTypes-4cOEv4yF.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const m="Typography",d="https://www.figma.com/design/7GI4zrw0ZKhFKb6oMWvAK9/NLMK-Typo?node-id=5635-99311&t=GnmwsdqmCXZcM99O-1",b=()=>{const[t,i]=f.useState(0),p=y=>t===y;return o.jsxs("div",{className:n.wrapper,children:[o.jsx(B,{title:m,description:"Стили заголовков, основного текста и подписей.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:d}),o.jsx("div",{className:n.tabs,children:o.jsxs(r,{children:[o.jsx(r.Tab,{label:"Разработчику",active:p(0),onClick:()=>i(0)}),o.jsx(r.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>i(1)}),o.jsx(r.Tab,{label:"Тестирование",active:p(2),onClick:()=>i(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(s,{description:"Иерархия текста в производственной сводке",code:`import { Box, Typography } from '@nlmk/ds-2.0';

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
`,o.jsx(x,{children:o.jsx(e.Provider,{value:a,children:o.jsx(b,{})})})]})}function gt(t={}){const{wrapper:i}={...u(),...t.components};return i?o.jsx(i,{...t,children:o.jsx(l,{...t})}):l()}function c(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{gt as default};
