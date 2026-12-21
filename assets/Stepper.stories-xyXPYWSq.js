import{j as t,r as x}from"./iframe-C6o54-al.js";import"./index-OXxp8_ry.js";import{B as w}from"./index-9JwVWYRz.js";import{B as C}from"./index-hzsFB6kn.js";import"./index-xOuBM5Az.js";import"./index-CnITh6yk.js";import{S,E,a as p}from"./index-B8TaVyu2.js";import{g as h}from"./styles.module-G7Q0mNs_.js";import{a as y}from"./argsTypes-C-NciKlO.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-CzrJcCSQ.js";import"./index-D-D7MA8s.js";import"./index-DrG0R28r.js";const f="StepperStories-module__preview___BwOE8",_="StepperStories-module__steps___Rzwu7",N={preview:f,steps:_},j=s=>t.jsx("div",{className:N.preview,children:t.jsx(s,{})}),G={title:"Components/Stepper/Stories",component:S,decorators:[j],argTypes:y},u=[{stepName:"Шаг 1",index:0},{stepName:"Шаг 2",index:1},{stepName:"Шаг 3",index:2},{stepName:"Шаг 4",index:3,color:E.error},{stepName:"Шаг 5",index:4,state:p.disabled}],i=s=>t.jsx("div",{className:h.wrapper,children:t.jsx(S,{...s})});i.storyName="Шаги · Stepper";i.args={stepName:"Шаг 1",index:0,showStep:!0};const l=()=>{const[s,o]=x.useState(1),a=u.map(e=>({...e,state:e.state===p.disabled?p.disabled:e.index<=s?p.filled:p.notFilled}));return t.jsx("div",{className:h.wrapper,children:t.jsx("div",{className:N.steps,children:a.map((e,r)=>t.jsx(S,{currentStep:s,state:e.state,index:r,showStep:r!==a.length-1,stepName:e.stepName,onClick:()=>o(r)},r))})})};l.storyName="Stepper с несколькими шагами";l.parameters={controls:{disable:!0}};const c=()=>{const[s,o]=x.useState(0),[a,e]=x.useState(!1),r=u.map(n=>({...n,state:n.index<=s?p.filled:p.notFilled,color:a?E.success:E.brand})),v=()=>{if(s<u.length-1){o(n=>n+1);return}e(!0)},g=()=>{o(0),e(!1)};return t.jsxs("div",{className:h.wrapper,children:[t.jsx("div",{className:N.steps,children:r.map((n,m)=>t.jsx(S,{currentStep:s,state:n.state,index:m,color:n.color,showStep:m!==r.length-1,stepName:n.stepName,onClick:()=>o(m)},m))}),t.jsx(w,{pt:24,gap:8,children:a?t.jsx(C,{variant:"secondary",onClick:g,children:"Начать заново"}):t.jsx(C,{onClick:v,children:s===u.length-1?"Завершить процесс":"Следующий шаг"})})]})};c.storyName="Пример Stepper с интерактивным сценарием";c.parameters={controls:{disable:!0}};const d=()=>{const[s,o]=x.useState(1),a=u.map(e=>({...e,state:e.state===p.disabled?p.disabled:e.index<=s?p.filled:p.notFilled}));return t.jsx("div",{className:h.wrapper,children:t.jsx("div",{className:N.steps,children:a.map((e,r)=>t.jsx(S,{currentStep:s,state:e.state,color:e.color,index:r,showStep:r!==a.length-1,stepName:e.stepName,onClick:()=>o(r)},r))})})};d.storyName="Stepper с индикатором ошибки";d.parameters={controls:{disable:!0}};const H=["StepperDefault","StepperWithSteps","StepperWithInteractive","StepperWithError"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argTypes: IStepperProps): JSX.Element => {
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
      <div className={layout.steps}>
        {steps.map((step, i) => <Stepper currentStep={currentStep} key={i} state={step.state} index={i} showStep={i !== steps.length - 1} stepName={step.stepName} onClick={() => setCurrentStep(i)} />)}
      </div>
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
      <div className={layout.steps}>
        {steps.map((step, i) => <Stepper currentStep={currentStep} key={i} state={step.state} index={i} color={step.color} showStep={i !== steps.length - 1} stepName={step.stepName} onClick={() => setCurrentStep(i)} />)}
      </div>
      <Box pt={24} gap={8}>
        {!isCompleted ? <Button onClick={handleNext}>
            {currentStep === BASE_STEPS.length - 1 ? 'Завершить процесс' : 'Следующий шаг'}
          </Button> : <Button variant="secondary" onClick={handleReset}>
            Начать заново
          </Button>}
      </Box>
    </div>;
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const [currentStep, setCurrentStep] = useState(1);
  const steps = BASE_STEPS.map(step => ({
    ...step,
    state: step.state === EStepState.disabled ? EStepState.disabled : step.index <= currentStep ? EStepState.filled : EStepState.notFilled
  }));
  return <div className={styles.wrapper}>
      <div className={layout.steps}>
        {steps.map((step, i) => <Stepper currentStep={currentStep} key={i} state={step.state} color={step.color} index={i} showStep={i !== steps.length - 1} stepName={step.stepName} onClick={() => setCurrentStep(i)} />)}
      </div>
    </div>;
}`,...d.parameters?.docs?.source}}};export{i as StepperDefault,d as StepperWithError,c as StepperWithInteractive,l as StepperWithSteps,H as __namedExportsOrder,G as default};
