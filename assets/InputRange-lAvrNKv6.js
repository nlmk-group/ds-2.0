import{j as t}from"./icons-BVTK_0fk.js";import{u as d,M as l,U as x}from"./blocks-BVZXo54B.js";import{P as c,T as g,C as n}from"./Tests-6hm_MZZJ.js";import{I as m}from"./index-Bply1RPt.js";import{r as b}from"./iframe-CWxoAwKP.js";import{s as p,H as v,E as i}from"./Header-BZNi_Na9.js";import{F as f}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as r}from"./index-3GPezEHN.js";import{a as h}from"./argsTypes-BMJ9wTpt.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-BnvGm6GV.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=502-2809",R=()=>{const[e,o]=b.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(v,{title:"InputRange",description:"InputRange позволяет выбрать диапазон значений с помощью двух ползунков. Компонент поддерживает шаг изменения, состояние disabled и настройку отображения значений у ползунков.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputRange",figmaLink:a}),t.jsx("div",{className:p.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>o(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>o(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>o(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовый выбор диапазона значений.",code:`import { InputRange } from '@nlmk/ds-2.0';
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
