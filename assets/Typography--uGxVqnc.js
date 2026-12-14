import{j as o}from"./icons-BBmS8kV3.js";import{u,M as g,U as x}from"./blocks-KjokNA_c.js";import{P as h,T as v,C as e}from"./Tests-nYmf37QA.js";import{T as a}from"./index-BKAk75dW.js";import{r as f}from"./iframe-BKmc9y2H.js";import{s as n,H as B,E as s}from"./Header-Bnd9vDEc.js";import{F as T}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as r}from"./index-C5FkhLuA.js";import{a as M}from"./argsTypes-B0OWRump.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const m="Typography",d="https://www.figma.com/design/7GI4zrw0ZKhFKb6oMWvAK9/NLMK-Typo?node-id=5635-99311&t=GnmwsdqmCXZcM99O-1",b=()=>{const[t,i]=f.useState(0),p=y=>t===y;return o.jsxs("div",{className:n.wrapper,children:[o.jsx(B,{title:m,description:"Стили заголовков, основного текста и подписей.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:d}),o.jsx("div",{className:n.tabs,children:o.jsxs(r,{children:[o.jsx(r.Tab,{label:"Разработчику",active:p(0),onClick:()=>i(0)}),o.jsx(r.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>i(1)}),o.jsx(r.Tab,{label:"Тестирование",active:p(2),onClick:()=>i(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(s,{description:"Иерархия текста в производственной сводке",code:`import { Box, Typography } from '@nlmk/ds-2.0';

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
`,o.jsx(x,{children:o.jsx(e.Provider,{value:a,children:o.jsx(b,{})})})]})}function ut(t={}){const{wrapper:i}={...u(),...t.components};return i?o.jsx(i,{...t,children:o.jsx(l,{...t})}):l()}function c(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ut as default};
