import{j as e}from"./icons-BBmS8kV3.js";import{u as d,M as l,U as u}from"./blocks-KjokNA_c.js";import{P as f,T,C as m}from"./Tests-nYmf37QA.js";import{T as p}from"./index-BN43nfdd.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s,H as k,E as o}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";import{T as r}from"./index-C5FkhLuA.js";import{a as P}from"./argsTypes-BUh4jHQM.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./hook-B_q8gLKF.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-DvpFdfnw.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation--fc4i0iU.js";import"./index-D41EM2V7.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./index-BOQvLtwE.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=6041-110931",g="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/TimePicker",b=()=>{const[t,i]=x.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(k,{title:"TimePicker",description:"TimePicker используется для выбора времени и периодов времени. Поддерживает single и period режимы, валидацию ввода и рендер панели через портал.",isStable:!0,codeLink:g,figmaLink:n}),e.jsx("div",{className:s.tabs,children:e.jsxs(r,{children:[e.jsx(r.Tab,{label:"Разработчику",active:t===0,onClick:()=>i(0)}),e.jsx(r.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>i(1)}),e.jsx(r.Tab,{label:"Тестирование",active:t===2,onClick:()=>i(2)})]})}),t===0&&e.jsxs(e.Fragment,{children:[e.jsx(o,{minHeight:500,description:"Базовый controlled-сценарий с кнопкой сброса (`reset` + `onReset`).",code:`import { TimePicker } from '@nlmk/ds-2.0';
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
`,e.jsx(u,{children:e.jsx(m.Provider,{value:p,children:e.jsx(b,{})})})]})}function Tt(t={}){const{wrapper:i}={...d(),...t.components};return i?e.jsx(i,{...t,children:e.jsx(a,{...t})}):a()}function c(t,i){throw new Error("Expected "+(i?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Tt as default};
