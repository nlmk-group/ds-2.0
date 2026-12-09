import{j as e}from"./icons-Bxu0fHTk.js";import{u as c,M as l,U as h}from"./blocks-BVi8fu1i.js";import{P as u,T as f,C as i}from"./Tests-B9Lz38xR.js";import{R as m}from"./index-C-l58G4B.js";import{r as b}from"./iframe-CnslZqWi.js";import{s,H as g,E as a}from"./Header-B-iapbzz.js";import{F as x}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as r}from"./index-COjEWgVk.js";import{a as C}from"./argsTypes-xZjdWhL0.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27165",v=()=>{const[t,o]=b.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(g,{title:"Radio",description:"Radio используется для выбора одного значения из взаимоисключающих вариантов. Компонент поддерживает подпись, цветовые состояния и режим disabled.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Radio",figmaLink:n}),e.jsx("div",{className:s.tabs,children:e.jsxs(r,{children:[e.jsx(r.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(r.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(r.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(a,{description:"Выбор рабочей смены. Оба варианта используют одно значение в состоянии формы.",code:`import { useState } from 'react';
import { Radio } from '@nlmk/ds-2.0';

export default function ShiftSelector() {
  const [shift, setShift] = useState('day');
  const selectShift = (event: React.ChangeEvent<HTMLInputElement>) => setShift(event.target.value);

  return (
    <fieldset style={{
      display: 'grid', gap: 8, margin: 0, padding: '8px 16px 16px',
      border: '1px solid var(--unique-divider)', borderRadius: 4
    }}>
      <legend style={{ paddingInline: 4 }}>Рабочая смена</legend>
      <Radio name="shift" value="day" label="Дневная" checked={shift === 'day'} onChange={selectShift} />
      <Radio name="shift" value="night" label="Ночная" checked={shift === 'night'} onChange={selectShift} />
    </fieldset>
  );
}`}),e.jsx(a,{description:"Цветовые состояния radio-кнопки через prop color.",code:`import { useState } from 'react';
import { Radio } from '@nlmk/ds-2.0';

export default () => {
  const [checked, setChecked] = useState('brand');

  const handleChange = event => {
    setChecked(event.target.value);
  };

  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      <Radio name="status" checked={checked === 'brand'} onChange={handleChange} value="brand" label="Основной" color="brand" />
      <Radio name="status" checked={checked === 'error'} onChange={handleChange} value="error" label="Ошибка" color="error" />
      <Radio name="status" checked={checked === 'success'} onChange={handleChange} value="success" label="Успех" color="success" />
    </div>
  );
}
`}),e.jsx(a,{description:"Недоступный вариант в группе через disabled.",code:`import { useState } from 'react';
import { Radio } from '@nlmk/ds-2.0';

export default () => {
  const [checked, setChecked] = useState('enabled');

  const handleChange = event => {
    setChecked(event.target.value);
  };

  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      <Radio name="availability" checked={checked === 'enabled'} onChange={handleChange} value="enabled" label="Доступный вариант" />
      <Radio name="availability" checked={checked === 'disabled'} onChange={handleChange} value="disabled" label="Недоступный вариант" disabled />
    </div>
  );
}
`}),e.jsx(u,{argsTypes:C})]}),Number(t)==1&&e.jsx(x,{url:n}),Number(t)==2&&e.jsx(f,{componentName:"Radio"})]})};function p(t){return i||d("ComponentReference",!1),i.Provider||d("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Components/Radio/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27165"},jest:["Radio.test.tsx"]}}),`
`,e.jsx(h,{children:e.jsx(i.Provider,{value:m,children:e.jsx(v,{})})})]})}function dt(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(p,{...t})}):p()}function d(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{dt as default};
