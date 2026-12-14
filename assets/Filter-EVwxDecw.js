import{j as e}from"./icons-BBmS8kV3.js";import{u as c,M as u,U as d}from"./blocks-KjokNA_c.js";import{P as f,T as b,C as r}from"./Tests-nYmf37QA.js";import{F as p}from"./index-Tk8n9P-r.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s,H as v,E as l}from"./Header-Bnd9vDEc.js";import{F as C}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import{a as g}from"./argsTypes-BVqokjoX.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-3Be1n6zf.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-BOaJBi47.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-PJ_-OMvF.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38200",j=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(v,{title:"Filter",description:"Filter — компонент фильтрации данных по типу и значению. Поддерживает одиночный выбор (autocomplete) и мультивыбор (multiselect) с чекбоксами. Подходит для заголовков колонок таблицы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Filter",figmaLink:n}),e.jsx("div",{className:s.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:t===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:t===2,onClick:()=>o(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(l,{description:"Режим autocomplete (по умолчанию): клик по опции подставляет её в инпут и закрывает меню.",code:`import { Filter, IconSelectionContains24, IconEqualsSign24 } from '@nlmk/ds-2.0';

const filterTypeOptions = [
  { value: 'contains', label: 'Содержит', icon: <IconSelectionContains24 /> },
  { value: 'equals', label: 'Равно', icon: <IconEqualsSign24 /> }
];

const filterValueOptions = [
  { value: 'new', label: 'Новое' },
  { value: 'inProgress', label: 'В работе' },
  { value: 'processed', label: 'Обработано' }
];

const App = () => (
  <Filter
    filterTypeOptions={filterTypeOptions}
    filterValueOptions={filterValueOptions}
    defaultFilterType="contains"
    placeholder="Поиск ..."
    onFilterChange={(value, filterType) => {
      console.log(value, filterType);
    }}
  />
);

export default App;
`}),e.jsx(l,{description:"Режим multiselect (controlled): чекбоксы в меню, меню остаётся открытым, выбранные значения хранит родитель.",code:`import { Filter, IconMultipleChoice24 } from '@nlmk/ds-2.0';
import { useState } from 'react';

const filterTypeOptions = [
  { value: 'oneOf', label: 'Один из', icon: <IconMultipleChoice24 /> }
];

const filterValueOptions = [
  { value: 'cancelled', label: 'Аннулировано' },
  { value: 'inProgress', label: 'В работе' },
  { value: 'addition', label: 'Дополнение' },
  { value: 'new', label: 'Новое' },
  { value: 'processed', label: 'Обработано' }
];

const App = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <Filter
      mode="multiselect"
      filterTypeOptions={filterTypeOptions}
      filterValueOptions={filterValueOptions}
      selectedValues={selected}
      onSelectedValuesChange={setSelected}
      placeholder="Фильтр"
    />
  );
};

export default App;
`}),e.jsx(l,{description:"Режим multiselect (uncontrolled): начальный набор выбранных значений задаётся через defaultSelectedValues.",code:`import { Filter, IconMultipleChoice24 } from '@nlmk/ds-2.0';

const filterTypeOptions = [
  { value: 'oneOf', label: 'Один из', icon: <IconMultipleChoice24 /> }
];

const filterValueOptions = [
  { value: 'new', label: 'Новое' },
  { value: 'inProgress', label: 'В работе' },
  { value: 'processed', label: 'Обработано' }
];

const App = () => (
  <Filter
    mode="multiselect"
    filterTypeOptions={filterTypeOptions}
    filterValueOptions={filterValueOptions}
    defaultSelectedValues={['new', 'inProgress']}
    onSelectedValuesChange={values => console.log(values)}
    placeholder="Фильтр"
  />
);

export default App;
`}),e.jsx(f,{argsTypes:g})]}),t===1&&e.jsx(C,{url:n}),t===2&&e.jsx(b,{componentName:"Filter"})]})};function m(t){return r||a("ComponentReference",!1),r.Provider||a("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(u,{title:"Components/Filter/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38200"},jest:["Filter.test.tsx"]}}),`
`,e.jsx(d,{children:e.jsx(r.Provider,{value:p,children:e.jsx(j,{})})})]})}function dt(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(m,{...t})}):m()}function a(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{dt as default};
