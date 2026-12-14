import{j as e}from"./icons-BBmS8kV3.js";import{u as c,M as l,U as h}from"./blocks-KjokNA_c.js";import{P as u,T as f,C as i}from"./Tests-nYmf37QA.js";import{R as m}from"./index-DmLp3x5l.js";import{r as b}from"./iframe-BKmc9y2H.js";import{s,H as g,E as a}from"./Header-Bnd9vDEc.js";import{F as x}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as r}from"./index-C5FkhLuA.js";import{a as C}from"./argsTypes-Bx9z8fTC.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27165",v=()=>{const[t,o]=b.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(g,{title:"Radio",description:"Radio используется для выбора одного значения из взаимоисключающих вариантов. Компонент поддерживает подпись, цветовые состояния и режим disabled.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Radio",figmaLink:p}),e.jsx("div",{className:s.tabs,children:e.jsxs(r,{children:[e.jsx(r.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(r.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(r.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(a,{description:"Выбор рабочей смены. Оба варианта используют одно значение в состоянии формы.",code:`import { useState } from 'react';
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
`,e.jsx(h,{children:e.jsx(i.Provider,{value:m,children:e.jsx(v,{})})})]})}function ht(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function d(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ht as default};
