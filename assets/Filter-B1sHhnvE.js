import{j as e}from"./icons-Bxu0fHTk.js";import{u as c,M as u,U as d}from"./blocks-BVi8fu1i.js";import{P as f,T as b,C as r}from"./Tests-B9Lz38xR.js";import{F as p}from"./index-CW3Rp6iJ.js";import{r as x}from"./iframe-CnslZqWi.js";import{s,H as v,E as l}from"./Header-B-iapbzz.js";import{F as C}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as g}from"./argsTypes-BVqokjoX.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-CjsGZ7pW.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-CnPuLgkO.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-IQUMG-jq.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38200",j=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(v,{title:"Filter",description:"Filter — компонент фильтрации данных по типу и значению. Поддерживает одиночный выбор (autocomplete) и мультивыбор (multiselect) с чекбоксами. Подходит для заголовков колонок таблицы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Filter",figmaLink:n}),e.jsx("div",{className:s.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:t===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:t===2,onClick:()=>o(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(l,{description:"Режим autocomplete (по умолчанию): клик по опции подставляет её в инпут и закрывает меню.",code:`import { Filter, IconSelectionContains24, IconEqualsSign24 } from '@nlmk/ds-2.0';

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
`,e.jsx(d,{children:e.jsx(r.Provider,{value:p,children:e.jsx(j,{})})})]})}function at(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(m,{...t})}):m()}function a(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{at as default};
