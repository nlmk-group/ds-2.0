import{j as t}from"./icons-Bxu0fHTk.js";import{u as d,M as u,U as c}from"./blocks-BVi8fu1i.js";import{P as x,T as f,C as p}from"./Tests-B9Lz38xR.js";import{I as m}from"./index-Bke7ReAY.js";import{r as v}from"./iframe-CnslZqWi.js";import{s,H as g,E as o}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";import{T as r}from"./index-COjEWgVk.js";import{a as S}from"./argsTypes-fkvOy1zG.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DVXslc-K.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=496-18891",b=()=>{const[e,i]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(g,{title:"InputSlider",description:"InputSlider используется для выбора одного числового значения в заданном диапазоне. Компонент поддерживает метку, отображение значения, позицию и суффикс значения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputSlider",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>i(2)})]})}),Number(e)===0&&t.jsxs(t.Fragment,{children:[t.jsx(o,{minHeight:350,description:"Базовый выбор значения в диапазоне.",code:`import { useState } from 'react';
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
`,t.jsx(c,{children:t.jsx(p.Provider,{value:m,children:t.jsx(b,{})})})]})}function le(e={}){const{wrapper:i}={...d(),...e.components};return i?t.jsx(i,{...e,children:t.jsx(a,{...e})}):a()}function l(e,i){throw new Error("Expected "+(i?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{le as default};
