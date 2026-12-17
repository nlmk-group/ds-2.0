import{j as t}from"./icons-CTa7H593.js";import{u as d,M as u,U as c}from"./blocks-BmaaZSto.js";import{P as x,T as f,C as p}from"./Tests-B3vUAEZ5.js";import{I as m}from"./index-B6Xu_jRe.js";import{r as v}from"./iframe-CKMXUIBj.js";import{s,H as g,E as o}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";import{T as r}from"./index-CnWro7GK.js";import{a as S}from"./argsTypes-CNt1K4jv.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-76nUx7hr.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=496-18891",b=()=>{const[e,i]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(g,{title:"InputSlider",description:"InputSlider используется для выбора одного числового значения в заданном диапазоне. Компонент поддерживает метку, отображение значения, позицию и суффикс значения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputSlider",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>i(2)})]})}),Number(e)===0&&t.jsxs(t.Fragment,{children:[t.jsx(o,{minHeight:350,description:"Базовый выбор значения в диапазоне.",code:`import { useState } from 'react';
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
`,t.jsx(c,{children:t.jsx(p.Provider,{value:m,children:t.jsx(b,{})})})]})}function xe(e={}){const{wrapper:i}={...d(),...e.components};return i?t.jsx(i,{...e,children:t.jsx(a,{...e})}):a()}function l(e,i){throw new Error("Expected "+(i?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xe as default};
