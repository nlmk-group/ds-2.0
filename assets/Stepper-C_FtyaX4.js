import{r as u,j as t}from"./iframe-CPNYF8eR.js";import{u as j,M as b,U as E}from"./blocks-7xFhVv0A.js";import{P as N,T as g,C as i}from"./Tests-s0sGo145.js";import{S as s}from"./index-CLvPILDW.js";import{s as a,H as h,E as n}from"./Header-D4T4KXat.js";import{F as C}from"./FigmaEmbed-BCSt7uQX.js";/* empty css               */import{T as o}from"./index-C8nyLtxW.js";import{T as k}from"./index-BJQM5OjX.js";import{a as w}from"./argsTypes-rMixW41J.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BhIy2PRV.js";import"./index-DPmL5Bl9.js";import"./index-BLeeFkzK.js";import"./index-BY7qvb3g.js";import"./useDialogFocus-CiQlpz-k.js";import"./floating-ui.react-BD3ZbiIu.js";import"./24-DaVgx-WW.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-BjA9QVhH.js";import"./index-_Slqhjac.js";import"./usePreviewTheme-rJy30OOL.js";import"./index-B1vuFiZr.js";import"./32-ClQ4j-Xc.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-BBW2MCHg.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-DLjOFB-G.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";import"./types-CpBSVUgC.js";import"./index-EIDRyD3M.js";import"./index-ByYImPmN.js";import"./index-CIAUvQqy.js";import"./index-8qtyRiUn.js";import"./index-BWtlIK-v.js";import"./index-D3_IJEjR.js";import"./index-C3hscCO8.js";import"./colorsMapping-C6bFIk14.js";import"./index-DFnlU1xM.js";import"./index-iP1xIN4Q.js";import"./useFloatingReferenceSync-BAzZRcQf.js";import"./index-Cn-XUdL0.js";import"./types-TdnjS80C.js";import"./index-3KpsSriq.js";import"./index-BRPr2GUN.js";import"./generateUUID-M57HTP56.js";import"./index-pgyyGwDV.js";import"./index-5rUKwWwi.js";import"./index-BYDd4KGB.js";import"./index-BeAQk2Zu.js";import"./index-CVIoKQdn.js";import"./sizesMapping-D8QavrGc.js";import"./index-CREM2WbA.js";import"./index-DHcs9-k9.js";import"./index-suqH1Y25.js";import"./index-P5bL-c2H.js";import"./index-gvdPTPVp.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-Bx6rlK_c.js";import"./index-CqsB0Qon.js";import"./index-Bj0MNQm-.js";import"./index-CObyf5YN.js";import"./index-DftbT5QW.js";import"./index-BBvWk5_4.js";import"./index-D7bU1yFl.js";import"./index-Am5N5GiH.js";import"./index-DpkD4Nv2.js";import"./index-sHejGIbP.js";import"./index-Br7g7aoa.js";import"./index-39gJ9T98.js";import"./index-Vy5H8S05.js";import"./index-Dw1VzL2x.js";import"./index-BXNNxpns.js";import"./index-Sv-yMP71.js";import"./index-CLGAGU0Q.js";import"./index-NTqi8GPp.js";import"./index-f2gXPstN.js";import"./index-DbUgqMSE.js";import"./index-C2HXIg4v.js";import"./index-CG2ejLtT.js";import"./index-DtdCxJ05.js";import"./index-CFrWEz3q.js";import"./index-Bri7zvjg.js";import"./index-9ssNqv8G.js";import"./index-Ch8IRNAG.js";import"./index-BM1d9Yu4.js";import"./index-B9Lm0uFG.js";import"./index-DGwwD9Vo.js";import"./index-DVOgYAOx.js";import"./useThemeSwitcher-DIdrnGBC.js";import"./index-D3JDCnFz.js";import"./index-Ci6s4Uwa.js";import"./index-B9qpdgz4.js";import"./ComboBox-CW1uHGVy.js";import"./index-Br_CUQYH.js";import"./index-CGO1fCbg.js";import"./TreeList-Cpy6eT8P.js";import"./constants-K7ezbZTn.js";import"./index-CSEm67XF.js";import"./copyToClipboard-BdIhqO8F.js";const m="Stepper",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689",v=()=>{const[e,r]=u.useState(0),S=`import { Box, Stepper } from '@nlmk/ds-2.0';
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
`,p=f=>e===f;return t.jsxs("div",{className:a.wrapper,children:[t.jsx(h,{title:m,description:"Stepper отображает последовательность шагов и их состояние в процессе выполнения. Компонент поддерживает интерактивный выбор шага и визуальные состояния успеха, ошибки и блокировки.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:c}),t.jsx("div",{className:a.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:p(0),onClick:()=>r(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>r(1)}),t.jsx(o.Tab,{label:"Тестирование",active:p(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{stacked:!0,description:"Интерактивный stepper с переходом между шагами.",code:S}),t.jsx(n,{stacked:!0,description:"Состояния stepper с ошибкой и цветовым акцентом.",code:x}),t.jsx(N,{argsTypes:w})]}),e==1&&t.jsx(C,{url:c}),e==2&&t.jsx(k,{variant:"Heading4",color:"primary",children:t.jsx(g,{componentName:m})})]})};function d(e){return i||l("ComponentReference",!1),i.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(b,{title:"Components/Stepper/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689"},jest:["Stepper.test.tsx"]}}),`
`,t.jsx(E,{children:t.jsx(i.Provider,{value:s,children:t.jsx(v,{})})})]})}function Le(e={}){const{wrapper:r}={...j(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(d,{...e})}):d()}function l(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Le as default};
