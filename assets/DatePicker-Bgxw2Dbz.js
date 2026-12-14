import{j as e}from"./icons-BBmS8kV3.js";import{u as d,M as u,U as l}from"./blocks-KjokNA_c.js";import{P as f,T as k,C as a}from"./Tests-nYmf37QA.js";import{D as s}from"./index-DH6TAKsE.js";import{r as D}from"./iframe-BKmc9y2H.js";import{s as m,H as h,E as r}from"./Header-Bnd9vDEc.js";import{F as x}from"./FigmaEmbed-BM6GO43p.js";import{T as i}from"./index-C5FkhLuA.js";import{a as v}from"./argsTypes-P2YiM8jH.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-DvpFdfnw.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation--fc4i0iU.js";import"./index-D41EM2V7.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./index-CT-jhm8M.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./index-BOQvLtwE.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-30529",g=()=>{const[t,o]=D.useState(0);return e.jsxs("div",{className:m.wrapper,children:[e.jsx(h,{title:"DatePicker",description:"DatePicker предназначен для выбора даты и времени в одном поле ввода. Компонент поддерживает режимы date/time/seconds, выбор периода и смен, ограничения диапазона и локализацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DatePicker",figmaLink:p}),e.jsx("div",{className:m.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:500,description:"Базовый DatePicker с выбором даты.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(new Date());

  return (
    <DatePicker value={value} onChange={setValue} />
  );
};
export default App;
`}),e.jsx(r,{minHeight:500,description:"Выбор даты и времени в режиме type=time.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(new Date());

  return (
    <DatePicker type="time" value={value} onChange={setValue} />
  );
};
export default App;
`}),e.jsx(r,{minHeight:500,description:"Выбор периода через type=period.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [valueFrom, setValueFrom] = useState(new Date());
  const [valueTo, setValueTo] = useState(new Date());

  return (
    <DatePicker type="period" valueFrom={valueFrom} valueTo={valueTo} onPeriodChange={(from, to) => { setValueFrom(from); setValueTo(to); }} />
  );
};
export default App;
`}),e.jsx(r,{minHeight:500,description:"Выбор времени с секундами через type=seconds.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(new Date());

  return (
    <DatePicker type="seconds" value={value} onChange={setValue} />
  );
};
export default App;
`}),e.jsx(r,{minHeight:600,description:"Выбор периода со сменами через type=shift.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const today = new Date();
  const dateTo = new Date();
  dateTo.setDate(today.getDate() + 3);

  const [valueFrom, setValueFrom] = useState(today);
  const [valueTo, setValueTo] = useState(dateTo);
  const [shiftFrom, setShiftFrom] = useState(1);
  const [shiftTo, setShiftTo] = useState(2);

  return (
    <DatePicker
      type="shift"
      valueFrom={valueFrom}
      valueTo={valueTo}
      shiftFrom={shiftFrom}
      shiftTo={shiftTo}
      shiftLength={3}
      onPeriodChange={(from, to, sFrom, sTo) => {
        setValueFrom(from || new Date());
        setValueTo(to || new Date());
        setShiftFrom(sFrom || 1);
        setShiftTo(sTo || 1);
      }}
    />
  );
};
export default App;
`}),e.jsx(r,{minHeight:500,description:"Ограничение доступного диапазона дат через enabledFrom и enabledTo.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(new Date());
  const currentYear = new Date().getFullYear();
  const from = new Date(currentYear, 0, 1);
  const to = new Date(currentYear, 11, 31);

  return (
    <DatePicker
      value={value}
      onChange={setValue}
      enabledFrom={from}
      enabledTo={to}
    />
  );
};
export default App;
`}),e.jsx(r,{minHeight:500,description:"Состояние ошибки и helperText.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(new Date());

  return (
    <DatePicker
      value={value}
      onChange={setValue}
      error
      helperText="Проверьте корректность даты"
    />
  );
};
export default App;
`}),e.jsx(r,{minHeight:500,description:"Сброс значения через reset и onReset.",code:`import { useState } from 'react';
import { DatePicker } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(new Date());

  return (
    <DatePicker
      value={value}
      onChange={setValue}
      reset
      onReset={() => setValue(new Date())}
    />
  );
};
export default App;
`}),e.jsx(f,{argsTypes:v})]}),Number(t)===1&&e.jsx(x,{url:p}),Number(t)===2&&e.jsx(k,{componentName:"DatePicker"})]})};function n(t){return a||c("ComponentReference",!1),a.Provider||c("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(u,{title:"Components/DatePicker/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-30529"},jest:["DatePicker.test.tsx"]}}),`
`,e.jsx(l,{children:e.jsx(a.Provider,{value:s,children:e.jsx(g,{})})})]})}function ht(t={}){const{wrapper:o}={...d(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ht as default};
