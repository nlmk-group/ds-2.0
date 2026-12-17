import{j as e}from"./icons-CTa7H593.js";import{u as d,M as u,U as l}from"./blocks-BmaaZSto.js";import{P as f,T as k,C as a}from"./Tests-B3vUAEZ5.js";import{D as m}from"./index-CdjRcXWx.js";import{r as D}from"./iframe-CKMXUIBj.js";import{s,H as h,E as r}from"./Header-DskoMHD-.js";import{F as x}from"./FigmaEmbed-DoTuYw3g.js";import{T as i}from"./index-CnWro7GK.js";import{a as v}from"./argsTypes-CFdvVel6.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-aYqxeRTP.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation-CGzgXqXI.js";import"./index-Dx4Ckvy2.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./index-BZ1119Cg.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./index-DinipDe0.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-30529",g=()=>{const[t,o]=D.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(h,{title:"DatePicker",description:"DatePicker предназначен для выбора даты и времени в одном поле ввода. Компонент поддерживает режимы date/time/seconds, выбор периода и смен, ограничения диапазона и локализацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DatePicker",figmaLink:p}),e.jsx("div",{className:s.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:500,description:"Базовый DatePicker с выбором даты.",code:`import { useState } from 'react';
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
`}),e.jsx(f,{argsTypes:v})]}),Number(t)===1&&e.jsx(x,{url:p}),Number(t)===2&&e.jsx(k,{componentName:"DatePicker"})]})};function n(t){return a||c("ComponentReference",!1),a.Provider||c("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(u,{title:"Components/DatePicker/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-30529"},jest:["DatePicker.test.tsx"]}}),`
`,e.jsx(l,{children:e.jsx(a.Provider,{value:m,children:e.jsx(g,{})})})]})}function xt(t={}){const{wrapper:o}={...d(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xt as default};
