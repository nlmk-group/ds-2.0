import{j as t}from"./icons-Bxu0fHTk.js";import{u as d,M as l,U as x}from"./blocks-BVi8fu1i.js";import{P as c,T as g,C as r}from"./Tests-B9Lz38xR.js";import{I as m}from"./index-BJQh7V7o.js";import{r as b}from"./iframe-CnslZqWi.js";import{s as p,H as v,E as i}from"./Header-B-iapbzz.js";import{F as f}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as n}from"./index-COjEWgVk.js";import{a as h}from"./argsTypes-Dxk_Hz1n.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DVXslc-K.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=502-2809",R=()=>{const[e,o]=b.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(v,{title:"InputRange",description:"InputRange позволяет выбрать диапазон значений с помощью двух ползунков. Компонент поддерживает шаг изменения, состояние disabled и настройку отображения значений у ползунков.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputRange",figmaLink:a}),t.jsx("div",{className:p.tabs,children:t.jsxs(n,{children:[t.jsx(n.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>o(0)}),t.jsx(n.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>o(1)}),t.jsx(n.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>o(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовый выбор диапазона значений.",code:`import { InputRange } from '@nlmk/ds-2.0';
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
`}),t.jsx(c,{argsTypes:h})]}),Number(e)==1&&t.jsx(f,{url:a}),Number(e)==2&&t.jsx(g,{componentName:"InputRange"})]})};function s(e){return r||u("ComponentReference",!1),r.Provider||u("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/InputRange/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=502-2809"},jest:["InputRange.test.tsx"]}}),`
`,t.jsx(x,{children:t.jsx(r.Provider,{value:m,children:t.jsx(R,{})})})]})}function ue(e={}){const{wrapper:o}={...d(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(s,{...e})}):s()}function u(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ue as default};
