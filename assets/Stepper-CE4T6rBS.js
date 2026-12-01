import{r as u,j as t}from"./iframe-DD-KNQMR.js";import{u as j,M as b,U as E}from"./blocks-I25jMrgI.js";import{P as N,T as g,C as i}from"./Tests-BQH4TRjr.js";import{S as s}from"./index-CmeZwsip.js";import{s as a,H as h,E as n}from"./Header-BIHUxFMj.js";import{F as C}from"./FigmaEmbed-B06ydoit.js";/* empty css               */import{T as o}from"./index-BH6pLuzk.js";import{T as k}from"./index-wEUvWrkx.js";import{a as w}from"./argsTypes-BX99iYfL.js";import"./preload-helper-PPVm8Dsz.js";import"./index-oSx86ezw.js";import"./index-BbL7bnoe.js";import"./index-DNqTmbVA.js";import"./index-DEsRz4Ji.js";import"./useDialogFocus-CjEp0F7y.js";import"./floating-ui.react-D71ktba-.js";import"./24-2094vHXJ.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CHjqiUR3.js";import"./index-CCfV7e1D.js";import"./usePreviewTheme-wZC8k2MS.js";import"./index-IbxHml48.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";import"./types-CpBSVUgC.js";import"./index-4QP_kr1e.js";import"./index-DNbOCLGj.js";import"./index-W5dxY5mZ.js";import"./index-BZ3qTEqC.js";import"./index-O1bn1mBz.js";import"./index-D8xuTTVz.js";import"./index-S6WA12YC.js";import"./colorsMapping-C6bFIk14.js";import"./index-HwKKEeiy.js";import"./index-DQmGgRb6.js";import"./useFloatingReferenceSync-BbAeP0xU.js";import"./index-CirRgzhJ.js";import"./types-TdnjS80C.js";import"./index-BJ3tL48f.js";import"./index-BsIy1idt.js";import"./generateUUID-M57HTP56.js";import"./index-D47UamL1.js";import"./index-B9-8czDo.js";import"./index-BINArbbh.js";import"./index-CJvFu9Dk.js";import"./index-B_W9lZ8j.js";import"./sizesMapping-D8QavrGc.js";import"./index-CKEGh5BY.js";import"./index-CvRiYldx.js";import"./index-QSZXlXLe.js";import"./index-B8TLO3-9.js";import"./index-CP5cshs1.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-MdF8X9xx.js";import"./index-BUxgENhR.js";import"./index-qIvWjUWa.js";import"./index-Cp1mfkCH.js";import"./index-BG-zVY4w.js";import"./index-B3P4UJHg.js";import"./index-CLIZdLvz.js";import"./index-Ce-f11lo.js";import"./index-DSJh1qSy.js";import"./index-D6bI4kOb.js";import"./index-BRnQ2SP2.js";import"./index-Drs_hHwe.js";import"./index-oxVkHGmi.js";import"./index-BLeK-dL3.js";import"./index-CxwVKtGS.js";import"./index-DR_wHqqy.js";import"./index-B0tIiSSk.js";import"./index-a7N1lKME.js";import"./index-obrdPO9W.js";import"./index-CIxIuxDl.js";import"./index-B_IcxGVl.js";import"./index-DcAtmZb4.js";import"./index-hNeN4L4X.js";import"./index-Omwn-eHb.js";import"./index-Bfjejusd.js";import"./index-TcmKbOr5.js";import"./index-ClNsMnS9.js";import"./index-B9ZKGvcr.js";import"./index-Z03fbDEg.js";import"./index-BWi2K1qb.js";import"./index-Bq7W_QTK.js";import"./useThemeSwitcher-bb_zjvto.js";import"./index-QabpuOF1.js";import"./index-DF6dEYdZ.js";import"./index-D-vW5_Tx.js";import"./ComboBox-DxbJD7zG.js";import"./index-BE7xfF87.js";import"./index-D2ABXNvf.js";import"./TreeList-CBsvvHgd.js";import"./constants-BA4BEMKM.js";import"./index-D48_bd6A.js";import"./copyToClipboard-BdIhqO8F.js";const m="Stepper",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689",v=()=>{const[e,r]=u.useState(0),S=`import { Box, Stepper } from '@nlmk/ds-2.0';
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
`,t.jsx(E,{children:t.jsx(i.Provider,{value:s,children:t.jsx(v,{})})})]})}function Pe(e={}){const{wrapper:r}={...j(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(d,{...e})}):d()}function l(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Pe as default};
