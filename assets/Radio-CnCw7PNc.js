import{j as e}from"./icons-CTa7H593.js";import{u as c,M as l,U as h}from"./blocks-BmaaZSto.js";import{P as u,T as f,C as i}from"./Tests-B3vUAEZ5.js";import{R as m}from"./index-CURm56Of.js";import{r as b}from"./iframe-CKMXUIBj.js";import{s,H as g,E as a}from"./Header-DskoMHD-.js";import{F as x}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as r}from"./index-CnWro7GK.js";import{a as C}from"./argsTypes-B4ZABe5Z.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27165",v=()=>{const[t,o]=b.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(g,{title:"Radio",description:"Radio используется для выбора одного значения из взаимоисключающих вариантов. Компонент поддерживает подпись, цветовые состояния и режим disabled.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Radio",figmaLink:p}),e.jsx("div",{className:s.tabs,children:e.jsxs(r,{children:[e.jsx(r.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(r.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(r.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(a,{description:"Выбор рабочей смены. Оба варианта используют одно значение в состоянии формы.",code:`import { useState } from 'react';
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
`}),e.jsx(u,{argsTypes:C})]}),Number(t)==1&&e.jsx(x,{url:p}),Number(t)==2&&e.jsx(f,{componentName:"Radio"})]})};function n(t){return i||d("ComponentReference",!1),i.Provider||d("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Components/Radio/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27165"},jest:["Radio.test.tsx"]}}),`
`,e.jsx(h,{children:e.jsx(i.Provider,{value:m,children:e.jsx(v,{})})})]})}function ut(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function d(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ut as default};
