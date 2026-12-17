import{j as t}from"./icons-BVTK_0fk.js";import{u as d,M as u,U as c}from"./blocks-BVZXo54B.js";import{P as x,T as f,C as p}from"./Tests-6hm_MZZJ.js";import{I as m}from"./index-CEsbEVlZ.js";import{r as v}from"./iframe-CWxoAwKP.js";import{s,H as g,E as o}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";import{T as r}from"./index-3GPezEHN.js";import{a as S}from"./argsTypes-CzATskXZ.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-BnvGm6GV.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=496-18891",b=()=>{const[e,i]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(g,{title:"InputSlider",description:"InputSlider используется для выбора одного числового значения в заданном диапазоне. Компонент поддерживает метку, отображение значения, позицию и суффикс значения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/InputSlider",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>i(2)})]})}),Number(e)===0&&t.jsxs(t.Fragment,{children:[t.jsx(o,{minHeight:350,description:"Базовый выбор значения в диапазоне.",code:`import { useState } from 'react';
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
