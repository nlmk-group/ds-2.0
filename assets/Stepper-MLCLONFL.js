import{r as u,j as t}from"./iframe-B8UwkBhu.js";import{u as j,M as b,U as E}from"./blocks-CgqJJTSQ.js";import{P as N,T as g,C as i}from"./Tests-myMetKXQ.js";import{S as s}from"./index-CPbO-m4y.js";import{s as a,H as h,E as n}from"./Header-Qa-BxPo6.js";import{F as C}from"./FigmaEmbed-D3ybe_zn.js";/* empty css               */import{T as o}from"./index-omBAwLuc.js";import{T as k}from"./index-DxLSnP6g.js";import{a as w}from"./argsTypes-CfsU8JeB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DTqC-YfO.js";import"./index-Dwmkdfur.js";import"./index-Bcsk_bT0.js";import"./index-DNazQjpp.js";import"./useDialogFocus-CE_7x2qr.js";import"./floating-ui.react-DgF3wMGg.js";import"./24-BJxulpq6.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-DzuZQzCD.js";import"./index-jEMQKbdc.js";import"./usePreviewTheme-J8enOv7O.js";import"./index-C0cT703i.js";import"./32-DNhQrXTR.js";import"./32-CLSCBuO-.js";import"./24-Cq-jBBKL.js";import"./24-CRxPfL9N.js";import"./24-Ldhk1lK3.js";import"./24-CJvwds1E.js";import"./24-_4iaTk8R.js";import"./24-DELM8bpe.js";import"./24-DYIPEwFS.js";import"./24-CnzNG_Ua.js";import"./24-7QrXg6_b.js";import"./24-_CNHeHyf.js";import"./16-BKBDHG10.js";import"./24-C5pYQRLP.js";import"./24-r1GuUipa.js";import"./24-DzkyUHoy.js";import"./16-C_GSc2OV.js";import"./16-ipfdsITW.js";import"./16-C1wf1f35.js";import"./16-CfuSgdEk.js";import"./16-DmjCjq6H.js";import"./16-BPYvl1nG.js";import"./types-CpBSVUgC.js";import"./index-D5HNQRjx.js";import"./index-CHuL9mWI.js";import"./index-hqoFTx49.js";import"./index-BwCjOY9_.js";import"./index-DBpw6wBy.js";import"./index-BNwM-UVL.js";import"./index-wRzj2BH5.js";import"./colorsMapping-C6bFIk14.js";import"./index-DZS8aCgb.js";import"./index-Bqr2oSI3.js";import"./useFloatingReferenceSync-CJrJYfW0.js";import"./index-BFJDUT9c.js";import"./types-TdnjS80C.js";import"./index-mzJ5CjE4.js";import"./index-CEGeqjig.js";import"./generateUUID-M57HTP56.js";import"./index-m5YgcPzJ.js";import"./index-DNFwd7FN.js";import"./index-Mhqex42x.js";import"./index-i3xmnCUL.js";import"./index-D5xOunre.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_C_ThNv.js";import"./index-C9u0jPof.js";import"./index-BxcJasn9.js";import"./index-B0d7Kd_1.js";import"./index-DTUjDxTR.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CaSt4jGd.js";import"./index-CvlOFb2D.js";import"./index-DGnYvTV-.js";import"./index-CUegzU2L.js";import"./index-ZKsFU1c3.js";import"./index-BsTDvKxI.js";import"./index-DP7FPAKQ.js";import"./index-CCrfHyzY.js";import"./index-Conz3hVJ.js";import"./index-CHbVoXhk.js";import"./index-D74MAxAi.js";import"./index-B9vTbpt7.js";import"./index-BUh5636A.js";import"./index-BXlPdLaP.js";import"./index-Bu270XTk.js";import"./index-C1vKy_p_.js";import"./index-DvDbdApr.js";import"./index-BY5a5q3b.js";import"./index-CIunv2L8.js";import"./index-BZYEh9qa.js";import"./index-BflUegLX.js";import"./index-688l2_Sy.js";import"./index-Cx5lTFEt.js";import"./index-zV57HRSG.js";import"./index-C4LlUVEh.js";import"./index-D5-_o_PD.js";import"./index-BS7K7Khn.js";import"./index-DC4Q9M_T.js";import"./index-Dw7nXUY6.js";import"./index-yIiPP4Xc.js";import"./index-TcT4ocJD.js";import"./useThemeSwitcher-C-qUbtj-.js";import"./index-R-Zd6uZD.js";import"./index-D8S7bqCK.js";import"./index-jXZjZcZp.js";import"./ComboBox-SEci0w36.js";import"./index-CAECeW5p.js";import"./index-ChNV0Y3l.js";import"./TreeList-DCOfi4Ai.js";import"./constants-Dwhky2cl.js";import"./index-40PUXq11.js";import"./copyToClipboard-BdIhqO8F.js";const m="Stepper",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=50-13689",v=()=>{const[e,r]=u.useState(0),S=`import { Box, Stepper } from '@nlmk/ds-2.0';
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
