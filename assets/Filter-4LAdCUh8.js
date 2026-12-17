import{j as e}from"./icons-BVTK_0fk.js";import{u as c,M as u,U as d}from"./blocks-BVZXo54B.js";import{P as f,T as b,C as r}from"./Tests-6hm_MZZJ.js";import{F as p}from"./index-Db6KUmYi.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s,H as v,E as l}from"./Header-BZNi_Na9.js";import{F as C}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as g}from"./argsTypes-BVqokjoX.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-CTM0uotH.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-C6CLn-qN.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-BZMHXrPf.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const m="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38200",j=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(v,{title:"Filter",description:"Filter — компонент фильтрации данных по типу и значению. Поддерживает одиночный выбор (autocomplete) и мультивыбор (multiselect) с чекбоксами. Подходит для заголовков колонок таблицы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Filter",figmaLink:m}),e.jsx("div",{className:s.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:t===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:t===2,onClick:()=>o(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(l,{description:"Режим autocomplete (по умолчанию): клик по опции подставляет её в инпут и закрывает меню.",code:`import { Filter, IconSelectionContains24, IconEqualsSign24 } from '@nlmk/ds-2.0';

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
