import{j as e}from"./icons-Bxu0fHTk.js";import{u as d,M as l,U as u}from"./blocks-BVi8fu1i.js";import{P as f,T,C as m}from"./Tests-B9Lz38xR.js";import{T as p}from"./index-DdVDuWR_.js";import{r as x}from"./iframe-CnslZqWi.js";import{s,H as k,E as o}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";import{T as r}from"./index-COjEWgVk.js";import{a as P}from"./argsTypes-DQDniwcW.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./hook-tNaY6cSR.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-zjGfe83f.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./index-BdhlgwVE.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=6041-110931",g="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/TimePicker",b=()=>{const[t,i]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(k,{title:"TimePicker",description:"TimePicker используется для выбора времени и периодов времени. Поддерживает single и period режимы, валидацию ввода и рендер панели через портал.",isStable:!0,codeLink:g,figmaLink:n}),e.jsx("div",{className:s.tabs,children:e.jsxs(r,{children:[e.jsx(r.Tab,{label:"Разработчику",active:t===0,onClick:()=>i(0)}),e.jsx(r.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>i(1)}),e.jsx(r.Tab,{label:"Тестирование",active:t===2,onClick:()=>i(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(o,{minHeight:500,description:"Базовый controlled-сценарий с кнопкой сброса (`reset` + `onReset`).",code:`import { TimePicker } from '@nlmk/ds-2.0';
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
`,e.jsx(u,{children:e.jsx(m.Provider,{value:p,children:e.jsx(b,{})})})]})}function lt(t={}){const{wrapper:i}={...d(),...t.components};return i?e.jsx(i,{...t,children:e.jsx(a,{...t})}):a()}function c(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lt as default};
