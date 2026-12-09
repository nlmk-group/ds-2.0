import{j as s}from"./icons-Bxu0fHTk.js";import{r as p}from"./iframe-CnslZqWi.js";import{I as o}from"./index-Bke7ReAY.js";import{a as d}from"./argsTypes-fkvOy1zG.js";import"./index-DVXslc-K.js";import"./index-DWNCB1kg.js";const i="InputSlider-module__wrapper___a9F4I",m={wrapper:i},c=r=>s.jsx("div",{className:m.wrapper,children:s.jsx(r,{})}),C={title:"Components/InputSlider/Stories",component:o,decorators:[c],argTypes:d},e=r=>{const[t,n]=p.useState(20),l=u=>{n(u)};return s.jsx(o,{...r,value:t,onChange:l})};e.storyName="Ползунок · InputSlider";e.args={min:20,max:80,step:1,label:"Прозрачность"};const a=r=>{const[t,n]=p.useState(20),l=u=>{n(u)};return s.jsx(o,{...r,value:t,onChange:l,disabled:!0})};a.storyName="InputSlider в состоянии disabled";a.args={min:0,max:80,step:1,label:"Отключено"};const b=["InputSliderDefault","InputSliderDisabled"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(argsTypes: IInputSliderProps): JSX.Element => {
  const [value, setInputSliderValue] = useState(20);
  const handleValuesChange = (newValue: number) => {
    setInputSliderValue(newValue);
  };
  return <InputSlider {...argsTypes} value={value} onChange={handleValuesChange} />;
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argsTypes: IInputSliderProps): JSX.Element => {
  const [value, setInputSliderValue] = useState(20);
  const handleValuesChange = (newValue: number) => {
    setInputSliderValue(newValue);
  };
  return <InputSlider {...argsTypes} value={value} onChange={handleValuesChange} disabled />;
}`,...a.parameters?.docs?.source}}};export{e as InputSliderDefault,a as InputSliderDisabled,b as __namedExportsOrder,C as default};
