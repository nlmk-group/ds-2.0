import{j as r,r as u}from"./iframe-C6o54-al.js";import"./index-OXxp8_ry.js";import{B as w}from"./index-hzsFB6kn.js";import"./index-xOuBM5Az.js";import"./index-CnITh6yk.js";import{T as l}from"./index-YIPGUXpR.js";import{a as k}from"./argsTypes-YBR1ENc6.js";import{t as F,c as b,m as x}from"./hook-B98GBDTd.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-CzrJcCSQ.js";import"./index-D-D7MA8s.js";import"./useFloatingReferenceSync-C-7eT-Q1.js";import"./index-CF-xAI9A.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation-D-mYFdop.js";import"./24-zMbqLTFQ.js";import"./useDialogFocus-RBb4cGNm.js";import"./floating-ui.react-Duh4uDW1.js";import"./useSwipeToClose-D9nqRhrc.js";import"./24-dWVIFWnZ.js";import"./index-BI1ENgKQ.js";import"./16-DyUL4nqM.js";import"./StaticIcon-Ds7VZhwf.js";import"./IconFrame-BT7I6uF1.js";import"./generateUUID-M57HTP56.js";function E(e,t){const n=+F(e);return b(e,n+t)}function D(e,t){return E(e,t*x)}const j="TimePicker-module__wrapper___gq0De",W={wrapper:j},O=e=>r.jsx("div",{className:W.wrapper,children:r.jsx(e,{})}),ie={title:"Components/TimePicker/Stories",component:l,decorators:[O],parameters:{actions:{argTypesRegex:"^on.*"}},argTypes:k},c={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}},y=e=>{const[t,n]=u.useState(new Date),o=a=>{e.onChange&&(n(a),e.onChange(a))},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{...e,value:t,reset:!0,onChange:o,onReset:s})};y.storyName="Выбор времени · TimePicker";const h=e=>{const[t,n]=u.useState(new Date),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,label:"Время",...e,reset:!0,onChange:o,onReset:s})};h.storyName="TimePicker с полем label";h.parameters=c;const m=e=>{const[t,n]=u.useState(new Date),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,disabled:!0,...e,reset:!0,onChange:o,onReset:s})};m.storyName="TimePicker в состоянии disabled";m.parameters=c;const p=e=>{const[t,n]=u.useState(new Date),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,type:"timeWithSeconds",...e,reset:!0,onChange:o,onReset:s})};p.storyName="TimePicker с опцией выбора секунд";p.parameters=c;const g=e=>{const[t,n]=u.useState(new Date),o=()=>32,s=()=>59,a=d=>{n(d),e.onChange&&e.onChange(d)},i=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,enabledMinuteFrom:o,enabledMinuteTo:s,...e,reset:!0,onChange:a,onReset:i})};g.storyName="TimePicker с включенным ограничением по выбору минут";g.parameters=c;const C=e=>{const[t,n]=u.useState(new Date),o=()=>2,s=()=>9,a=d=>{n(d),e.onChange&&e.onChange(d)},i=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,enabledHourFrom:o,enabledHourTo:s,...e,reset:!0,onChange:a,onReset:i})};C.storyName="TimePicker с включенным ограничением по выбору часов";C.parameters=c;const v=e=>{const[t,n]=u.useState(new Date),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,isOpenOnFocus:!0,...e,reset:!0,onChange:o,onReset:s})};v.storyName="TimePicker с опцией открытия панели при фокусе на поле ввода";v.parameters=c;const R=e=>{const[t,n]=u.useState(new Date),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,withIcon:!1,...e,reset:!0,onChange:o,onReset:s})};R.storyName="TimePicker без иконки";R.parameters=c;const T=e=>{const[t,n]=u.useState(!1),[o,s]=u.useState(new Date),a=d=>{s(d),e.onChange&&e.onChange(d)},i=()=>{s(void 0),e?.onReset&&e.onReset()};return r.jsxs("div",{children:[r.jsx(l,{type:"timeWithSeconds",label:"Время",pseudo:t,value:o,...e,reset:!0,onChange:a,onReset:i}),r.jsx(w,{type:"button",style:{marginTop:"10px"},onClick:()=>n(!t),children:"Переключить"})]})};T.storyName="TimePicker с кнопкой переключения на pseudo input";T.parameters=c;const f=e=>{const[t,n]=u.useState(new Date),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{value:t,withPicker:!1,...e,reset:!0,onChange:o,onReset:s})};f.storyName="TimePicker без панели выбора времени";f.parameters=c;const V=e=>{const[t,n]=u.useState({valueFrom:new Date,valueTo:D(new Date,10)}),o=(a,i)=>{e.onPeriodChange&&e.onPeriodChange(a,i),n({valueFrom:a,valueTo:i})},s=()=>{n({valueFrom:void 0,valueTo:void 0}),e?.onReset&&e.onReset()};return r.jsx(l,{...e,type:"period",valueFrom:t.valueFrom,valueTo:t.valueTo,onPeriodChange:o,reset:!0,onReset:s})};V.storyName="TimePicker с возможностью выбора периода времени";V.parameters=c;const P=e=>{const[t,n]=u.useState({valueFrom:new Date,valueTo:D(new Date,10)}),o=(a,i)=>{e.onPeriodChange&&e.onPeriodChange(a,i),n({valueFrom:a,valueTo:i})},s=()=>{n({valueFrom:void 0,valueTo:void 0}),e?.onReset&&e.onReset()};return r.jsx(l,{...e,type:"periodWithSeconds",valueFrom:t.valueFrom,valueTo:t.valueTo,onPeriodChange:o,reset:!0,onReset:s})};P.storyName="TimePicker с возможностью выбора периода времени с секундами";P.parameters=c;const S=e=>{const[t,n]=u.useState(new Date(2026,5,15,10,30)),o=a=>{n(a),e.onChange&&e.onChange(a)},s=()=>{n(void 0),e?.onReset&&e.onReset()};return r.jsx(l,{...e,label:e?.label??"Время смены",value:t,presentation:e?.presentation??"sheet",reset:e?.reset??!0,onChange:o,onReset:s})};S.storyName="TimePicker в виде шторки";const ce=["TimePickerDefault","TimePickerWithLabel","DisabledTimePicker","TimePickerWithSeconds","EnabledMinutesFromTo","EnabledHoursFromTo","OpenTimePickerOnInputFocus","TimePickerWithoutIcon","TimePickerWithPseudo","TimePickerWithoutPicker","TimePickerPeriod","TimePickerPeriodWithSeconds","TimePickerSheet"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    if (argTypes.onChange) {
      setValue(newValue);
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker {...argTypes} value={value} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} label="Время" {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} disabled={true} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} type="timeWithSeconds" {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const func = (): any => {
    return 32;
  };
  const funcOne = (): any => {
    return 59;
  };
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} enabledMinuteFrom={func} enabledMinuteTo={funcOne} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...g.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const func = (): any => {
    return 2;
  };
  const funcOne = (): any => {
    return 9;
  };
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} enabledHourFrom={func} enabledHourTo={funcOne} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...C.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} isOpenOnFocus={true} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...v.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} withIcon={false} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [save, setSave] = useState(false);
  const [innerValue, setInnerValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setInnerValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setInnerValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div>
      <TimePicker type="timeWithSeconds" label="Время" pseudo={save} value={innerValue} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />
      <Button type="button" style={{
      marginTop: '10px'
    }} onClick={() => setSave(!save)}>
        Переключить
      </Button>
    </div>;
}`,...T.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date());
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker value={value} withPicker={false} {...argTypes} reset onChange={handleValueChange} onReset={handleReset} />;
}`,...f.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
  }>({
    valueFrom: new Date(),
    valueTo: addMinutes(new Date(), 10)
  });
  const handlePeriodChange = (valueFrom: Date | undefined, valueTo: Date | undefined) => {
    if (argTypes.onPeriodChange) {
      argTypes.onPeriodChange(valueFrom, valueTo);
    }
    setValues({
      valueFrom,
      valueTo
    });
  };
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker {...argTypes} type="period" valueFrom={values.valueFrom} valueTo={values.valueTo} onPeriodChange={handlePeriodChange} reset onReset={handleReset} />;
}`,...V.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
  }>({
    valueFrom: new Date(),
    valueTo: addMinutes(new Date(), 10)
  });
  const handlePeriodChange = (valueFrom: Date | undefined, valueTo: Date | undefined) => {
    if (argTypes.onPeriodChange) {
      argTypes.onPeriodChange(valueFrom, valueTo);
    }
    setValues({
      valueFrom,
      valueTo
    });
  };
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker {...argTypes} type="periodWithSeconds" valueFrom={values.valueFrom} valueTo={values.valueTo} onPeriodChange={handlePeriodChange} reset onReset={handleReset} />;
}`,...P.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, setValue] = useState<Date | undefined>(new Date(2026, 5, 15, 10, 30));
  const handleValueChange = (newValue: Date) => {
    setValue(newValue);
    if (argTypes.onChange) {
      argTypes.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <TimePicker {...argTypes} label={argTypes?.label ?? 'Время смены'} value={value} presentation={argTypes?.presentation ?? 'sheet'} reset={argTypes?.reset ?? true} onChange={handleValueChange} onReset={handleReset} />;
}`,...S.parameters?.docs?.source}}};export{m as DisabledTimePicker,C as EnabledHoursFromTo,g as EnabledMinutesFromTo,v as OpenTimePickerOnInputFocus,y as TimePickerDefault,V as TimePickerPeriod,P as TimePickerPeriodWithSeconds,S as TimePickerSheet,h as TimePickerWithLabel,T as TimePickerWithPseudo,p as TimePickerWithSeconds,R as TimePickerWithoutIcon,f as TimePickerWithoutPicker,ce as __namedExportsOrder,ie as default};
