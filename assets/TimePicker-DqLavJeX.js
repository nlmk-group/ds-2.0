import{j as e}from"./icons-BVTK_0fk.js";import{u as d,M as l,U as u}from"./blocks-BVZXo54B.js";import{P as f,T,C as m}from"./Tests-6hm_MZZJ.js";import{T as p}from"./index-DJ44FvcL.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s,H as k,E as o}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";import{T as r}from"./index-3GPezEHN.js";import{a as P}from"./argsTypes-B2yYfZ9a.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./hook-CVAl4uoc.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-srW8AnuV.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation-vVQKMggN.js";import"./index-iVOMVOaX.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./index-Cw4DtkDV.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=6041-110931",g="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/TimePicker",b=()=>{const[t,i]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(k,{title:"TimePicker",description:"TimePicker используется для выбора времени и периодов времени. Поддерживает single и period режимы, валидацию ввода и рендер панели через портал.",isStable:!0,codeLink:g,figmaLink:n}),e.jsx("div",{className:s.tabs,children:e.jsxs(r,{children:[e.jsx(r.Tab,{label:"Разработчику",active:t===0,onClick:()=>i(0)}),e.jsx(r.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>i(1)}),e.jsx(r.Tab,{label:"Тестирование",active:t===2,onClick:()=>i(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(o,{minHeight:500,description:"Базовый controlled-сценарий с кнопкой сброса (`reset` + `onReset`).",code:`import { TimePicker } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [time, setTime] = useState<Date | undefined>(new Date());

  return (
    <TimePicker
      value={time}
      onChange={setTime}
      reset={true}
      onReset={() => setTime(undefined)}
    />
  );
};

export default App;
`}),e.jsx(o,{minHeight:500,description:"Одиночный выбор времени с лейблом.",code:`import { TimePicker } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [time, setTime] = useState<Date | undefined>(new Date());

  return (
    <TimePicker
      label="Время"
      value={time}
      onChange={setTime}
    />
  );
};

export default App;
`}),e.jsx(o,{minHeight:500,description:"Режим периода через `type=period` и обработчик `onPeriodChange`.",code:`import { TimePicker } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [valueFrom, setValueFrom] = useState<Date | undefined>(new Date());
  const [valueTo, setValueTo] = useState<Date | undefined>(new Date());

  return (
    <TimePicker
      type="period"
      valueFrom={valueFrom}
      valueTo={valueTo}
      onPeriodChange={(nextFrom, nextTo) => {
        setValueFrom(nextFrom);
        setValueTo(nextTo);
      }}
      label="Период"
    />
  );
};

export default App;
`}),e.jsx(o,{minHeight:300,description:"Отключенное состояние (`disabled`).",code:`import { TimePicker } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [time, setTime] = useState<Date | undefined>(new Date());

  return (
    <TimePicker
      disabled
      value={time}
      onChange={setTime}
    />
  );
};

export default App;
`}),e.jsx(o,{minHeight:500,description:"Рендер выпадающей панели через портал (`withPortal`) для контейнеров с `overflow: hidden`.",code:`import { TimePicker } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [time, setTime] = useState<Date | undefined>(new Date());

  return (
    <div style={{ overflow: 'hidden', height: '200px', paddingTop: '8px' }}>
      {/* withPortal предотвращает обрезку выпадающей панели */}
      <TimePicker
        value={time}
        onChange={setTime}
        withPortal={true}
        label="Время (с порталом)"
      />
    </div>
  );
};

export default App;
`}),e.jsx(f,{argsTypes:P})]}),t===1&&e.jsx(h,{url:n}),t===2&&e.jsx(T,{componentName:"TimePicker"})]})};function a(t){return m||c("ComponentReference",!1),m.Provider||c("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Components/TimePicker/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=6041-110931"},jest:["TimePicker.test.tsx"]}}),`
`,e.jsx(u,{children:e.jsx(m.Provider,{value:p,children:e.jsx(b,{})})})]})}function xt(t={}){const{wrapper:i}={...d(),...t.components};return i?e.jsx(i,{...t,children:e.jsx(a,{...t})}):a()}function c(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xt as default};
