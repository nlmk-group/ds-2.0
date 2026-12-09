import{j as s}from"./icons-Bxu0fHTk.js";import{P as o}from"./index-DgH76F88.js";import{a as t}from"./argsTypes-BsnBMKlz.js";import"./index-DWNCB1kg.js";const n="Progressar-module__wrapper___J0SmA",p={wrapper:n},i=e=>s.jsx("div",{className:p.wrapper,children:s.jsx(e,{})}),g={title:"Components/ProgressBar/Stories",component:o,argTypes:t,decorators:[i]},a=e=>s.jsx("div",{style:{width:"min(400px, 100%)"},children:s.jsx(o,{...e})});a.storyName="Индикатор прогресса · ProgressBar";const r=e=>s.jsx("div",{style:{width:"min(400px, 100%)"},children:s.jsx(o,{label:"Общий прогресс",...e})});r.storyName="ProgressBar с лейблом";r.args={percentage:50};const l=["ProgressBarDefault","ProgressBarWithLabel"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argsTypes: IProgressBarProps): JSX.Element => {
  return <div style={{
    width: 'min(400px, 100%)'
  }}>
      <ProgressBar {...argsTypes} />
    </div>;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(argsTypes: IProgressBarProps): JSX.Element => {
  return <div style={{
    width: 'min(400px, 100%)'
  }}>
      <ProgressBar label="Общий прогресс" {...argsTypes} />
    </div>;
}`,...r.parameters?.docs?.source}}};export{a as ProgressBarDefault,r as ProgressBarWithLabel,l as __namedExportsOrder,g as default};
