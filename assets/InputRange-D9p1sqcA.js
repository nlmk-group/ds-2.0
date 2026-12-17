import{j as t}from"./icons-CTa7H593.js";import{u as d,M as l,U as x}from"./blocks-BmaaZSto.js";import{P as c,T as g,C as n}from"./Tests-B3vUAEZ5.js";import{I as m}from"./index-D4A0wKMW.js";import{r as b}from"./iframe-CKMXUIBj.js";import{s as p,H as v,E as i}from"./Header-DskoMHD-.js";import{F as f}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as r}from"./index-CnWro7GK.js";import{a as h}from"./argsTypes-B4eIBkF7.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-76nUx7hr.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=502-2809",R=()=>{const[e,o]=b.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(v,{title:"InputRange",description:"InputRange позволяет выбрать диапазон значений с помощью двух ползунков. Компонент поддерживает шаг изменения, состояние disabled и настройку отображения значений у ползунков.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputRange",figmaLink:a}),t.jsx("div",{className:p.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>o(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>o(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>o(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовый выбор диапазона значений.",code:`import { InputRange } from '@nlmk/ds-2.0';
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
`,t.jsx(x,{children:t.jsx(n.Provider,{value:m,children:t.jsx(R,{})})})]})}function ce(e={}){const{wrapper:o}={...d(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(s,{...e})}):s()}function u(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ce as default};
