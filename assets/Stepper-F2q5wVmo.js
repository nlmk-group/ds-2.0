import{r as u,j as t}from"./iframe-CabGkCS_.js";import{u as j,M as b,U as E}from"./blocks-CL9uMvdw.js";import{P as N,T as g,C as i}from"./Tests-CETZHIke.js";import{S as s}from"./index-Osk0gETt.js";import{s as a,H as h,E as n}from"./Header-B_Y03Jmf.js";import{F as C}from"./FigmaEmbed-C9zu61uC.js";/* empty css               */import{T as o}from"./index-DKLt4VjB.js";import{T as k}from"./index-BAQWJ3Cp.js";import{a as w}from"./argsTypes-D5EQFpoe.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cy26E_gj.js";import"./index-CxsAFT6-.js";import"./index-D-man3ZE.js";import"./index-CveYVvlQ.js";import"./useDialogFocus-D8Mp1rAO.js";import"./floating-ui.react-DkgFoXY_.js";import"./24-DlVSfyU9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CuNEDkrf.js";import"./index-MUMe13Dy.js";import"./usePreviewTheme-DnqOmxs3.js";import"./index-jU7FiUPH.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-Csnk4ab1.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";import"./types-CpBSVUgC.js";import"./index-dHOd9Xjj.js";import"./index-cg1KBR_J.js";import"./index-C-HGLGr2.js";import"./index-mAz9HND2.js";import"./index-DmlP0Oj1.js";import"./index-CQOrrZZj.js";import"./index-AjqQkkXA.js";import"./colorsMapping-C6bFIk14.js";import"./index-C9m6QOua.js";import"./index-BCO9_Tb4.js";import"./useFloatingReferenceSync-DdmMbSpb.js";import"./index-H8rm0Mk5.js";import"./types-TdnjS80C.js";import"./index-BxXH5dqL.js";import"./index-O1OKMHE7.js";import"./generateUUID-M57HTP56.js";import"./index-a6atPfH0.js";import"./index-CJ0P9QWF.js";import"./index-C0HVwN-3.js";import"./index-CMXyo3hS.js";import"./index-BtSZsOQg.js";import"./sizesMapping-D8QavrGc.js";import"./index-Dm_4FQsV.js";import"./index-C8qqPcaQ.js";import"./index-DBTaE3lf.js";import"./index-BRCIRZAT.js";import"./index-nAxxouUh.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-D3QhWgUH.js";import"./index-DaO1itJJ.js";import"./index-CjTJUjbJ.js";import"./index-BalXHbeC.js";import"./index-CStYGPjx.js";import"./index-CmeXreyM.js";import"./index-BPA3mrsq.js";import"./index-dM4Tg3nn.js";import"./index-CcSlx8rc.js";import"./index-DheK_T4s.js";import"./index-BVerwnUP.js";import"./index-FapY1ROb.js";import"./index-CkPb9iDR.js";import"./index-DK1NU5-u.js";import"./index-B3HmNYla.js";import"./index-DYyFBAKS.js";import"./index-DuGk7kI2.js";import"./index-a189saEz.js";import"./index-BELbf3Q-.js";import"./index-C_TYsr4Y.js";import"./index-DPawrLW8.js";import"./index-v0Q0Iav8.js";import"./index-BscQW9l0.js";import"./index-CtQMbUOI.js";import"./index-cuNpqYDb.js";import"./index-z35XAp2f.js";import"./index-DfoBd-6L.js";import"./index-W294-UF7.js";import"./index-Bf_dHNbx.js";import"./index-CgAEe9L5.js";import"./index-hB-B0nXK.js";import"./useThemeSwitcher-Cwmlxg15.js";import"./index-BIVMZlcs.js";import"./index-jvFJ4PJJ.js";import"./index-DPLdIrws.js";import"./ComboBox-ClAOCpXm.js";import"./index-BHQnFJn7.js";import"./index-7W2FBXP2.js";import"./TreeList-B6Tj82Kv.js";import"./constants-sQ2XHT_7.js";import"./index-DNxtMgyl.js";import"./copyToClipboard-BdIhqO8F.js";const m="Stepper",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689",v=()=>{const[e,r]=u.useState(0),S=`import { Box, Stepper } from '@nlmk/ds-2.0';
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
