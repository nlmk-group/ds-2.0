import{j as s}from"./icons-BBmS8kV3.js";import{r as l}from"./iframe-BKmc9y2H.js";import{I as p}from"./index-Cv0PacZv.js";import{a as m}from"./argsTypes-C5N6eJrw.js";import"./index-4L37AADA.js";import"./index-BKAk75dW.js";const g="InputRange-module__wrapper___KlSAO",c={wrapper:g},i=a=>s.jsx("div",{className:c.wrapper,children:s.jsx(a,{})}),C={title:"Components/InputRange/Stories",component:p,decorators:[i],argTypes:m},e=a=>{const[t,r]=l.useState({min:20,max:80}),u=o=>{r(o)};return s.jsx(p,{...a,value:t,onChange:u})};e.storyName="Выбор диапазона · InputRange";e.args={min:20,max:80,step:1};const n=a=>{const[t,r]=l.useState({min:0,max:80}),u=o=>{r(o)};return s.jsx(p,{...a,value:t,onChange:u,disabled:!0})};n.args={min:0,max:80,step:1};n.storyName="InputRange в состоянии disabled";const S=["InputRangeDefault","InputRangeDisabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(argsTypes: IInputRangeProps): JSX.Element => {
  const [value, setInputRangeValue] = useState({
    min: 20,
    max: 80
  });
  const handleValuesChange = (newValues: {
    min: number;
    max: number;
  }) => {
    setInputRangeValue(newValues);
  };
  return <InputRange {...argsTypes} value={value} onChange={handleValuesChange} />;
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argsTypes: IInputRangeProps): JSX.Element => {
  const [value, setInputRangeValue] = useState({
    min: 0,
    max: 80
  });
  const handleValuesChange = (newValues: {
    min: number;
    max: number;
  }) => {
    setInputRangeValue(newValues);
  };
  return <InputRange {...argsTypes} value={value} onChange={handleValuesChange} disabled />;
}`,...n.parameters?.docs?.source}}};export{e as InputRangeDefault,n as InputRangeDisabled,S as __namedExportsOrder,C as default};
