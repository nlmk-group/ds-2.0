import{j as e}from"./icons-CTa7H593.js";import{u as c,M as u,U as d}from"./blocks-BmaaZSto.js";import{P as f,T as b,C as r}from"./Tests-B3vUAEZ5.js";import{F as p}from"./index-BmTsRgE3.js";import{r as x}from"./iframe-CKMXUIBj.js";import{s,H as v,E as l}from"./Header-DskoMHD-.js";import{F as C}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as g}from"./argsTypes-BVqokjoX.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BvzkzXzb.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-B907due8.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-Dpbhlx34.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const m="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38200",j=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(v,{title:"Filter",description:"Filter — компонент фильтрации данных по типу и значению. Поддерживает одиночный выбор (autocomplete) и мультивыбор (multiselect) с чекбоксами. Подходит для заголовков колонок таблицы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Filter",figmaLink:m}),e.jsx("div",{className:s.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:t===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:t===2,onClick:()=>o(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(l,{description:"Режим autocomplete (по умолчанию): клик по опции подставляет её в инпут и закрывает меню.",code:`import { Filter, IconSelectionContains24, IconEqualsSign24 } from '@nlmk/ds-2.0';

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
`}),e.jsx(f,{argsTypes:g})]}),t===1&&e.jsx(C,{url:m}),t===2&&e.jsx(b,{componentName:"Filter"})]})};function n(t){return r||a("ComponentReference",!1),r.Provider||a("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(u,{title:"Components/Filter/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38200"},jest:["Filter.test.tsx"]}}),`
`,e.jsx(d,{children:e.jsx(r.Provider,{value:p,children:e.jsx(j,{})})})]})}function ft(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function a(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ft as default};
