import{j as t}from"./icons-BBmS8kV3.js";import{u as d,M as u,U as c}from"./blocks-KjokNA_c.js";import{P as x,T as f,C as p}from"./Tests-nYmf37QA.js";import{I as m}from"./index-CNO1qzpO.js";import{r as v}from"./iframe-BKmc9y2H.js";import{s,H as g,E as o}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";import{T as r}from"./index-C5FkhLuA.js";import{a as S}from"./argsTypes-JUJyLhl0.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-4L37AADA.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=496-18891",b=()=>{const[e,i]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(g,{title:"InputSlider",description:"InputSlider используется для выбора одного числового значения в заданном диапазоне. Компонент поддерживает метку, отображение значения, позицию и суффикс значения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputSlider",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>i(2)})]})}),Number(e)===0&&t.jsxs(t.Fragment,{children:[t.jsx(o,{minHeight:350,description:"Базовый выбор значения в диапазоне.",code:`import { useState } from 'react';
import { InputSlider } from '@nlmk/ds-2.0';

const App = () => {
    const [value, setValue] = useState(20);

    return (
        <div style={{width: 'min(100%, 400px)', marginTop: '50px'}}>
            <InputSlider
                min={0}
                max={100}
                step={1}
                value={value}
                onChange={setValue}
            />
        </div>
    );
  };

export default App;
`}),t.jsx(o,{minHeight:420,description:"Позиция отображения значения через valuePosition.",code:`import { useState } from 'react';
import { InputSlider } from '@nlmk/ds-2.0';

const App = () => {
  const [valueTop, setValueTop] = useState(35);
  const [valueRight, setValueRight] = useState(70);

  return (
    <div style={{ width: 'min(100%, 400px)', marginTop: '50px', display: 'grid', gap: '52px' }}>
      <div style={{ paddingRight: '48px' }}>
        <InputSlider
          label="Позиция значения сверху"
          min={0}
          max={100}
          value={valueTop}
          onChange={setValueTop}
          showValue
          valuePosition="top"
        />
      </div>
      <div style={{ paddingRight: '48px' }}>
        <InputSlider
          label="Позиция значения справа"
          min={0}
          max={100}
          value={valueRight}
          onChange={setValueRight}
          showValue
          valuePosition="right"
        />
      </div>
    </div>
  );
};

export default App;
`}),t.jsx(o,{minHeight:350,description:"Кастомный суффикс значения через valueSuffix.",code:`import { useState } from 'react';
import { InputSlider } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState(450);

  return (
    <div style={{ width: 'min(100%, 400px)', marginTop: '50px' }}>
      <InputSlider
        label="Бюджет"
        min={0}
        max={1000}
        step={50}
        value={value}
        onChange={setValue}
        valueSuffix=" ₽"
      />
    </div>
  );
};

export default App;
`}),t.jsx(o,{minHeight:350,description:"Заблокированное состояние компонента.",code:`import { useState } from 'react';

import { InputSlider } from '@nlmk/ds-2.0';

const App = () => {
    const [value, setValue] = useState(500);

    return (
        <div style={{width: 'min(100%, 400px)', marginTop: '50px'}}>
            <InputSlider
                min={100}
                max={1000}
                step={10}
                value={value}
                onChange={setValue}
                disabled
            />
        </div>
    );
  };

export default App;
`}),t.jsx(x,{argsTypes:S})]}),Number(e)===1&&t.jsx(h,{url:n}),Number(e)===2&&t.jsx(f,{componentName:"InputSlider"})]})};function a(e){return p||l("ComponentReference",!1),p.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/InputSlider/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=496-18891"},jest:["InputSlider.test.tsx"]}}),`
`,t.jsx(c,{children:t.jsx(p.Provider,{value:m,children:t.jsx(b,{})})})]})}function ce(e={}){const{wrapper:i}={...d(),...e.components};return i?t.jsx(i,{...e,children:t.jsx(a,{...e})}):a()}function l(e,i){throw new Error("Expected "+(i?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ce as default};
