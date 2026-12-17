import{j as e}from"./icons-BVTK_0fk.js";import{u as d,M as u,U as l}from"./blocks-BVZXo54B.js";import{P as f,T as k,C as a}from"./Tests-6hm_MZZJ.js";import{D as m}from"./index-Cu1k3bU2.js";import{r as D}from"./iframe-CWxoAwKP.js";import{s,H as h,E as r}from"./Header-BZNi_Na9.js";import{F as x}from"./FigmaEmbed-CYXHmJoM.js";import{T as i}from"./index-3GPezEHN.js";import{a as v}from"./argsTypes-DFdHubeP.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-srW8AnuV.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation-vVQKMggN.js";import"./index-iVOMVOaX.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-D_yUn7Bx.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./index-Cw4DtkDV.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-30529",g=()=>{const[t,o]=D.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(h,{title:"DatePicker",description:"DatePicker предназначен для выбора даты и времени в одном поле ввода. Компонент поддерживает режимы date/time/seconds, выбор периода и смен, ограничения диапазона и локализацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DatePicker",figmaLink:p}),e.jsx("div",{className:s.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:500,description:"Базовый DatePicker с выбором даты.",code:`import { useState } from 'react';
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
