import{j as t,r as x}from"./iframe-B4O91zr2.js";import{B as h}from"./index-DT1MK_7e.js";import{B as w}from"./index-k28FMukM.js";import{S,E as C,a as n}from"./index-cJr5yBuA.js";import{g as E}from"./styles.module-G7Q0mNs_.js";import{a as g}from"./argsTypes-BFw9H-uG.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DFe19ajf.js";import"./index-CDazR1YD.js";import"./index-BOM_YDKN.js";import"./index-D6r_BwFK.js";const v=s=>t.jsx("div",{style:{minHeight:80},children:t.jsx(s,{})}),X={title:"Components/Stepper/Stories",component:S,decorators:[v],argTypes:g},d=[{stepName:"Шаг 1",index:0},{stepName:"Шаг 2",index:1},{stepName:"Шаг 3",index:2},{stepName:"Шаг 4",index:3,color:C.error},{stepName:"Шаг 5",index:4,state:n.disabled}],i=s=>t.jsx("div",{className:E.wrapper,children:t.jsx(S,{...s})});i.storyName="Шаги · Stepper";i.args={stepName:"Шаг 1",index:0,showStep:!0};const l=()=>{const[s,o]=x.useState(1),p=d.map(e=>({...e,state:e.state===n.disabled?n.disabled:e.index<=s?n.filled:n.notFilled}));return t.jsx("div",{className:E.wrapper,children:t.jsx(h,{flexDirection:"row",width:"100%",gap:16,st:{overflowX:"auto"},children:p.map((e,r)=>t.jsx(S,{currentStep:s,state:e.state,index:r,showStep:r!==p.length-1,stepName:e.stepName,onClick:()=>o(r)},r))})})};l.storyName="Stepper с несколькими шагами";l.parameters={controls:{disable:!0}};const c=()=>{const[s,o]=x.useState(0),[p,e]=x.useState(!1),r=d.map(a=>({...a,state:a.index<=s?n.filled:n.notFilled,color:p?C.success:C.brand})),f=()=>{if(s<d.length-1){o(a=>a+1);return}e(!0)},N=()=>{o(0),e(!1)};return t.jsxs("div",{className:E.wrapper,children:[t.jsx(h,{flexDirection:"row",width:"100%",gap:16,st:{overflowX:"auto"},children:r.map((a,m)=>t.jsx(S,{currentStep:s,state:a.state,index:m,color:a.color,showStep:m!==r.length-1,stepName:a.stepName,onClick:()=>o(m)},m))}),t.jsx(h,{pt:24,gap:8,children:p?t.jsx(w,{variant:"secondary",onClick:N,children:"Начать заново"}):t.jsx(w,{onClick:f,children:s===d.length-1?"Завершить процесс":"Следующий шаг"})})]})};c.storyName="Пример Stepper с интерактивным сценарием";c.parameters={controls:{disable:!0}};const u=()=>{const[s,o]=x.useState(1),p=d.map(e=>({...e,state:e.state===n.disabled?n.disabled:e.index<=s?n.filled:n.notFilled}));return t.jsx("div",{className:E.wrapper,children:t.jsx(h,{flexDirection:"row",width:"100%",gap:16,st:{overflowX:"auto"},children:p.map((e,r)=>t.jsx(S,{currentStep:s,state:e.state,color:e.color,index:r,showStep:r!==p.length-1,stepName:e.stepName,onClick:()=>o(r)},r))})})};u.storyName="Stepper с индикатором ошибки";u.parameters={controls:{disable:!0}};const A=["StepperDefault","StepperWithSteps","StepperWithInteractive","StepperWithError"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argTypes: IStepperProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Stepper {...argTypes} />
    </div>;
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const [currentStep, setCurrentStep] = useState(1);
  const steps = BASE_STEPS.map(step => ({
    ...step,
    state: step.state === EStepState.disabled ? EStepState.disabled : step.index <= currentStep ? EStepState.filled : EStepState.notFilled
  }));
  return <div className={styles.wrapper}>
      <Box flexDirection="row" width="100%" gap={16} st={{
      overflowX: 'auto'
    }}>
        {steps.map((step, i) => <Stepper currentStep={currentStep} key={i} state={step.state} index={i} showStep={i !== steps.length - 1} stepName={step.stepName} onClick={() => setCurrentStep(i)} />)}
      </Box>
    </div>;
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const steps = BASE_STEPS.map(step => ({
    ...step,
    state: step.index <= currentStep ? EStepState.filled : EStepState.notFilled,
    color: isCompleted ? EStepColor.success : EStepColor.brand
  }));
  const handleNext = () => {
    if (currentStep < BASE_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
      return;
    }
    setIsCompleted(true);
  };
  const handleReset = () => {
    setCurrentStep(0);
    setIsCompleted(false);
  };
  return <div className={styles.wrapper}>
      <Box flexDirection="row" width="100%" gap={16} st={{
      overflowX: 'auto'
    }}>
        {steps.map((step, i) => <Stepper currentStep={currentStep} key={i} state={step.state} index={i} color={step.color} showStep={i !== steps.length - 1} stepName={step.stepName} onClick={() => setCurrentStep(i)} />)}
      </Box>
      <Box pt={24} gap={8}>
        {!isCompleted ? <Button onClick={handleNext}>
            {currentStep === BASE_STEPS.length - 1 ? 'Завершить процесс' : 'Следующий шаг'}
          </Button> : <Button variant="secondary" onClick={handleReset}>
            Начать заново
          </Button>}
      </Box>
    </div>;
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  const [currentStep, setCurrentStep] = useState(1);
  const steps = BASE_STEPS.map(step => ({
    ...step,
    state: step.state === EStepState.disabled ? EStepState.disabled : step.index <= currentStep ? EStepState.filled : EStepState.notFilled
  }));
  return <div className={styles.wrapper}>
      <Box flexDirection="row" width="100%" gap={16} st={{
      overflowX: 'auto'
    }}>
        {steps.map((step, i) => <Stepper currentStep={currentStep} key={i} state={step.state} color={step.color} index={i} showStep={i !== steps.length - 1} stepName={step.stepName} onClick={() => setCurrentStep(i)} />)}
      </Box>
    </div>;
}`,...u.parameters?.docs?.source}}};export{i as StepperDefault,u as StepperWithError,c as StepperWithInteractive,l as StepperWithSteps,A as __namedExportsOrder,X as default};
