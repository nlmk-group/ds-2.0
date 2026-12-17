import{j as o}from"./icons-BVTK_0fk.js";import{u,M as g,U as x}from"./blocks-BVZXo54B.js";import{P as h,T as v,C as e}from"./Tests-6hm_MZZJ.js";import{T as a}from"./index-Ct0C4eys.js";import{r as f}from"./iframe-CWxoAwKP.js";import{s as n,H as B,E as s}from"./Header-BZNi_Na9.js";import{F as T}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as r}from"./index-3GPezEHN.js";import{a as M}from"./argsTypes-D_bVJQ_G.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const m="Typography",d="https://www.figma.com/design/7GI4zrw0ZKhFKb6oMWvAK9/NLMK-Typo?node-id=5635-99311&t=GnmwsdqmCXZcM99O-1",b=()=>{const[t,i]=f.useState(0),p=y=>t===y;return o.jsxs("div",{className:n.wrapper,children:[o.jsx(B,{title:m,description:"Стили заголовков, основного текста и подписей.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:d}),o.jsx("div",{className:n.tabs,children:o.jsxs(r,{children:[o.jsx(r.Tab,{label:"Разработчику",active:p(0),onClick:()=>i(0)}),o.jsx(r.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>i(1)}),o.jsx(r.Tab,{label:"Тестирование",active:p(2),onClick:()=>i(2)})]})}),t==0&&o.jsxs(o.Fragment,{children:[o.jsx(s,{description:"Иерархия текста в производственной сводке",code:`import { Box, Typography } from '@nlmk/ds-2.0';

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
