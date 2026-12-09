import{j as s}from"./icons-Bxu0fHTk.js";import{r as l}from"./iframe-CnslZqWi.js";import{I as p}from"./index-BJQh7V7o.js";import{a as m}from"./argsTypes-Dxk_Hz1n.js";import"./index-DVXslc-K.js";import"./index-DWNCB1kg.js";const g="InputRange-module__wrapper___KlSAO",c={wrapper:g},i=a=>s.jsx("div",{className:c.wrapper,children:s.jsx(a,{})}),C={title:"Components/InputRange/Stories",component:p,decorators:[i],argTypes:m},e=a=>{const[t,r]=l.useState({min:20,max:80}),u=o=>{r(o)};return s.jsx(p,{...a,value:t,onChange:u})};e.storyName="Выбор диапазона · InputRange";e.args={min:20,max:80,step:1};const n=a=>{const[t,r]=l.useState({min:0,max:80}),u=o=>{r(o)};return s.jsx(p,{...a,value:t,onChange:u,disabled:!0})};n.args={min:0,max:80,step:1};n.storyName="InputRange в состоянии disabled";const S=["InputRangeDefault","InputRangeDisabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(argsTypes: IInputRangeProps): JSX.Element => {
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
