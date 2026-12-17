import{j as t}from"./icons-BVTK_0fk.js";import{u,M as j,U as b}from"./blocks-BVZXo54B.js";import{P as E,T as N,C as i}from"./Tests-6hm_MZZJ.js";import{S as m}from"./index-Bbhh9QDz.js";import{r as g}from"./iframe-CWxoAwKP.js";import{s as a,H as h,E as n}from"./Header-BZNi_Na9.js";import{F as C}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as o}from"./index-3GPezEHN.js";import{T as k}from"./index-Ct0C4eys.js";import{a as w}from"./argsTypes-B4YgfMe-.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-Cw4DtkDV.js";import"./index-D_yUn7Bx.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="Stepper",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689",v=()=>{const[e,r]=g.useState(0),S=`import { Box, Stepper } from '@nlmk/ds-2.0';
import React, { useState } from 'react';
import { EStepState } from '@nlmk/ds-2.0';

const App = () => {
  const [currentStep, setCurrentStep] = React.useState(1);

  const baseSteps = [
    { stepName: 'Заявка', index: 0 },
    { stepName: 'Материалы', index: 1 },
    { stepName: 'Проверка', index: 2 },
    { stepName: 'Согласование', index: 3 },
    { stepName: 'Отгрузка', index: 4, state: EStepState.disabled }
  ];

  const steps = baseSteps.map(step => {
    if (step.state === EStepState.disabled) return step;
    const state = step.index <= currentStep ? EStepState.filled : EStepState.notFilled;
    return { ...step, state };
  });

  return (
    <div style={{ width: '100%' }}>
      <Box flexDirection="row" width="100%" gap={16}>
        {steps.map((step, i) => (
          <Stepper
            currentStep={currentStep}
            key={i}
            state={step.state}
            index={i}
            showStep={i !== steps.length - 1}
            stepName={step.stepName}
            onClick={() => setCurrentStep(i)}
          />
        ))}
      </Box>
    </div>
  );
}

export default App;
`,x=`import { Box, Stepper } from '@nlmk/ds-2.0';
import React from 'react';
import { EStepState, EStepColor } from '@nlmk/ds-2.0';

const App = () => {
  const steps = [
    { stepName: 'Заявка', state: EStepState.filled, color: EStepColor.success },
    { stepName: 'Материалы', state: EStepState.filled, color: EStepColor.success },
    { stepName: 'Проверка', state: EStepState.error, color: EStepColor.error },
    { stepName: 'Согласование', state: EStepState.notFilled, color: EStepColor.brand }
  ];

  return (
    <Box flexDirection="row" width="100%" gap={16}>
      {steps.map((step, i) => (
        <Stepper
          currentStep={2}
          key={i}
          state={step.state}
          color={step.color}
          index={i}
          showStep={i !== steps.length - 1}
          stepName={step.stepName}
        />
      ))}
    </Box>
  );
}

export default App;
`,p=f=>e===f;return t.jsxs("div",{className:a.wrapper,children:[t.jsx(h,{title:s,description:"Stepper отображает последовательность шагов и их состояние в процессе выполнения. Компонент поддерживает интерактивный выбор шага и визуальные состояния успеха, ошибки и блокировки.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:c}),t.jsx("div",{className:a.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:p(0),onClick:()=>r(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>r(1)}),t.jsx(o.Tab,{label:"Тестирование",active:p(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{stacked:!0,description:"Интерактивный stepper с переходом между шагами.",code:S}),t.jsx(n,{stacked:!0,description:"Состояния stepper с ошибкой и цветовым акцентом.",code:x}),t.jsx(E,{argsTypes:w})]}),e==1&&t.jsx(C,{url:c}),e==2&&t.jsx(k,{variant:"Heading4",color:"primary",children:t.jsx(N,{componentName:s})})]})};function d(e){return i||l("ComponentReference",!1),i.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(j,{title:"Components/Stepper/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689"},jest:["Stepper.test.tsx"]}}),`
`,t.jsx(b,{children:t.jsx(i.Provider,{value:m,children:t.jsx(v,{})})})]})}function je(e={}){const{wrapper:r}={...u(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(d,{...e})}):d()}function l(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{je as default};
