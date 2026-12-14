import{j as t}from"./icons-BBmS8kV3.js";import{u as d,M as l,U as x}from"./blocks-KjokNA_c.js";import{P as c,T as g,C as n}from"./Tests-nYmf37QA.js";import{I as m}from"./index-Cv0PacZv.js";import{r as b}from"./iframe-BKmc9y2H.js";import{s as p,H as v,E as i}from"./Header-Bnd9vDEc.js";import{F as f}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as r}from"./index-C5FkhLuA.js";import{a as h}from"./argsTypes-C5N6eJrw.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-4L37AADA.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=502-2809",R=()=>{const[e,o]=b.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(v,{title:"InputRange",description:"InputRange позволяет выбрать диапазон значений с помощью двух ползунков. Компонент поддерживает шаг изменения, состояние disabled и настройку отображения значений у ползунков.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputRange",figmaLink:a}),t.jsx("div",{className:p.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>o(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>o(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>o(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовый выбор диапазона значений.",code:`import { InputRange } from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [value, setInputRangeValue] = useState({ min: 20, max: 80 });

  const handleValuesChange = (newValues: { min: number; max: number }) => {
    setInputRangeValue(newValues);
  };

  return (
    <div style={{ width: 'min(100%, 500px)', boxSizing: 'border-box', padding: '30px 12px' }}>
      <InputRange
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={handleValuesChange}
      />
    </div>
  );
};
`}),t.jsx(i,{description:"Позиция значений у ползунка через thumbValuePosition.",code:`import { InputRange } from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [valueTop, setValueTop] = useState({ min: 15, max: 65 });
  const [valueBottom, setValueBottom] = useState({ min: 25, max: 90 });
  const [valueNone, setValueNone] = useState({ min: 10, max: 40 });

  return (
    <div style={{ width: 'min(100%, 500px)', boxSizing: 'border-box', padding: '30px 12px', display: 'grid', gap: '44px' }}>
      <div style={{ paddingTop: '8px' }}>
        <InputRange min={0} max={100} value={valueTop} onChange={setValueTop} thumbValuePosition="top" />
      </div>
      <div style={{ paddingTop: '8px' }}>
        <InputRange min={0} max={100} value={valueBottom} onChange={setValueBottom} thumbValuePosition="bottom" />
      </div>
      <div style={{ paddingTop: '8px' }}>
        <InputRange min={0} max={100} value={valueNone} onChange={setValueNone} thumbValuePosition="none" />
      </div>
    </div>
  );
};
`}),t.jsx(i,{description:"Диапазон с крупным шагом изменения через step.",code:`import { InputRange } from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [value, setInputRangeValue] = useState({ min: 100, max: 700 });

  return (
    <div style={{ width: 'min(100%, 500px)', boxSizing: 'border-box', padding: '30px 12px' }}>
      <InputRange
        min={0}
        max={1000}
        step={50}
        value={value}
        onChange={setInputRangeValue}
      />
    </div>
  );
};
`}),t.jsx(i,{description:"Заблокированное состояние компонента.",code:`import { InputRange } from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [value, setInputRangeValue] = useState({ min: 20, max: 80 });

  const handleValuesChange = (newValues: { min: number; max: number }) => {
    setInputRangeValue(newValues);
  };

  return (
    <div style={{ width: 'min(100%, 500px)', boxSizing: 'border-box', padding: '30px 12px' }}>
      <InputRange
        min={0}
        max={100}
        step={1}
        value={value}
        disabled
        onChange={handleValuesChange}
      />
    </div>
  );
};
`}),t.jsx(c,{argsTypes:h})]}),Number(e)==1&&t.jsx(f,{url:a}),Number(e)==2&&t.jsx(g,{componentName:"InputRange"})]})};function s(e){return n||u("ComponentReference",!1),n.Provider||u("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/InputRange/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=502-2809"},jest:["InputRange.test.tsx"]}}),`
`,t.jsx(x,{children:t.jsx(n.Provider,{value:m,children:t.jsx(R,{})})})]})}function xe(e={}){const{wrapper:o}={...d(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(s,{...e})}):s()}function u(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xe as default};
