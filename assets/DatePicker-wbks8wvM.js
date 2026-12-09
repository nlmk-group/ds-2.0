import{j as e}from"./icons-Bxu0fHTk.js";import{u as d,M as u,U as l}from"./blocks-BVi8fu1i.js";import{P as f,T as k,C as a}from"./Tests-B9Lz38xR.js";import{D as s}from"./index-DSNjC6nJ.js";import{r as D}from"./iframe-CnslZqWi.js";import{s as m,H as h,E as r}from"./Header-B-iapbzz.js";import{F as x}from"./FigmaEmbed-BAq65vY8.js";import{T as i}from"./index-COjEWgVk.js";import{a as v}from"./argsTypes-JXkN4x-Z.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-zjGfe83f.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-DhWBFelq.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./index-BdhlgwVE.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-30529",g=()=>{const[t,o]=D.useState(0);return e.jsxs("div",{className:m.wrapper,children:[e.jsx(h,{title:"DatePicker",description:"DatePicker предназначен для выбора даты и времени в одном поле ввода. Компонент поддерживает режимы date/time/seconds, выбор периода и смен, ограничения диапазона и локализацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DatePicker",figmaLink:p}),e.jsx("div",{className:m.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:500,description:"Базовый DatePicker с выбором даты.",code:`import { useState } from 'react';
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
`,e.jsx(l,{children:e.jsx(a.Provider,{value:s,children:e.jsx(g,{})})})]})}function ft(t={}){const{wrapper:o}={...d(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ft as default};
