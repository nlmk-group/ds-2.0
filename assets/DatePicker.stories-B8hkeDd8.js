import{j as a,r}from"./iframe-BYykZ_dh.js";import{D as i}from"./index-CgyS2bUO.js";import{a as B}from"./argsTypes-CPAoIQ1d.js";import{s as W}from"./index-DpjaEmUG.js";import{B as H}from"./index-jd3Bo4kP.js";import{f as Y}from"./hook-CtiOAeft.js";import"./preload-helper-PPVm8Dsz.js";import"./localeMapping-Cf4j9Ek8.js";import"./useFloatingReferenceSync-CCr0yOLA.js";import"./index-cmLlE_xX.js";import"./types-TdnjS80C.js";import"./index-D35IBEYZ.js";import"./index-Dv27tii8.js";import"./index-O0xc8eV4.js";import"./colorsMapping-C6bFIk14.js";import"./usePresentation-DX55xszD.js";import"./24-Qf9WEe-N.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./useDialogFocus-BEQ60Mni.js";import"./floating-ui.react-Dslb7_EZ.js";import"./useSwipeToClose-D_esSlVc.js";import"./24-DMwVBVeq.js";import"./24-BZa3Tbpo.js";import"./index-DKrhTXPq.js";import"./index-Bg9-Df_Q.js";import"./index-DZfGwgLX.js";import"./getIcon-D2WqDtWv.js";import"./IconFrame-DTRoOq1P.js";import"./24-jlzyICxd.js";import"./24-Xrs4MpYZ.js";import"./index-s__FO5nI.js";import"./index-CmQXB4RW.js";import"./generateUUID-M57HTP56.js";import"./16-XKyjPZZ1.js";import"./24-CZIGCjT3.js";import"./16-CqrGK9Wu.js";import"./StaticIcon-BLmH574y.js";import"./index-C_40xzGa.js";import"./Button.module-WIfoePBn.js";const _="DatePicker-module__wrapper___Q-96M",I={wrapper:_},L=e=>a.jsx("div",{className:I.wrapper,children:a.jsx(e,{})}),be={title:"Components/DatePicker/Stories",component:i,decorators:[L],argTypes:B},c=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"330px"},children:a.jsx(i,{...e,value:t,onChange:n,reset:e?.reset,onReset:s})})};c.storyName="Выбор даты · DatePicker";c.args={};const h=e=>{const[t,n]=r.useState(new Date),s="Helper text",o=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"330px"},children:a.jsx(i,{helperText:s,error:!0,...e,value:t,onChange:n,reset:!0,onReset:o})})};h.storyName="DatePicker с вспомогательным текстом";const v=e=>{const[t,n]=r.useState(!1),[s,o]=r.useState(new Date),u=d=>{o(d);const O=d.getMonth()!==new Date(Date.now()).getMonth()||d.getDate()!==new Date(Date.now()).getDate()||d.getFullYear()!==new Date(Date.now()).getFullYear();n(O)},l=()=>{o(void 0),n(!1)};return a.jsx("div",{style:{height:"330px"},children:a.jsx(i,{value:s,colored:t,onChange:u,reset:!0,onReset:l})})};v.storyName="DatePicker в разных цветах";const m=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0)};return a.jsx("div",{style:{height:"250px"},children:a.jsx(i,{value:t,onChange:n,level:"month",reset:!0,onReset:s})})};m.storyName="DatePicker с выбором месяца";const p=e=>{const[t,n]=r.useState(new Date),s=u=>n(u),o=()=>{n(void 0)};return a.jsx("div",{style:{height:"180px"},children:a.jsx(i,{value:t,onChange:s,level:"quarter",reset:!0,onReset:o})})};p.storyName="DatePicker с выбором квартала";const g=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"230px"},children:a.jsx(i,{value:t,onChange:n,level:"year",reset:!0,onReset:s})})};g.storyName="DatePicker с выбором года";const D=e=>{const[t,n]=r.useState({valueFrom:new Date(2020,10,10),valueTo:new Date(2021,10,10),shiftFrom:1,shiftTo:2}),s=()=>{n({valueFrom:void 0,valueTo:void 0,shiftFrom:1,shiftTo:2}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"550px"},children:a.jsx(i,{locale:"en",type:"shift",valueFrom:t.valueFrom,valueTo:t.valueTo,shiftFrom:t.shiftFrom,shiftTo:t.shiftTo,onPeriodChange:(o,u,l,d)=>{n({valueFrom:o,valueTo:u,shiftFrom:l||t.shiftFrom,shiftTo:d||t.shiftTo})},reset:!0,onReset:s})})};D.storyName="DatePicker в английской локализации";const f=e=>{const[t,n]=r.useState(new Date),s=l=>l.getDay()===4?7:l.getDay()===1?8:2,o=l=>9,u=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{type:"time",value:t,onChange:n,enabledHourFrom:s,enabledHourTo:o,reset:!0,onReset:u})})};f.storyName="DatePicker с выбором начального значения в часах";const y=e=>{const[t,n]=r.useState(new Date),s=l=>l.getDay()===4?17:l.getDay()===1?28:32,o=l=>59,u=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{type:"time",value:t,onChange:n,enabledMinuteFrom:s,enabledMinuteTo:o,reset:!0,onReset:u})})};y.storyName="DatePicker с выбором начального значения в минутах";const R=e=>{const[t,n]=r.useState(new Date),s=new Date().getTime(),o=24*3600*1e3,u=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"330px"},children:a.jsx(i,{value:t,onChange:n,enabledFrom:new Date(s-3*o),enabledTo:new Date(s+5*o),reset:!0,onReset:u})})};R.storyName="DatePicker с выбором начального значения";const T=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{value:t,onChange:n,type:"time",reset:!0,onReset:s})})};T.storyName="DatePicker с выбором времени";const F=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{value:t,onChange:n,type:"seconds",reset:!0,onReset:s})})};F.storyName="DatePicker с выбором времени в секундах";const P=e=>{const t=new Date().getTime(),n=24*3600*1e3,[s,o]=r.useState({valueFrom:new Date(t-n),valueTo:new Date(t+n)}),u=()=>{o({valueFrom:void 0,valueTo:void 0}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{type:"period",valueFrom:s.valueFrom,valueTo:s.valueTo,enabledFrom:new Date(t-3*n),onPeriodChange:(l,d)=>{o({valueFrom:l,valueTo:d})},reset:!0,onReset:u})})};P.storyName="DatePicker с выбором периода";const C=e=>{const[t,n]=r.useState({valueFrom:new Date(2020,10,10),valueTo:new Date(2021,10,10)}),s=()=>{n({valueFrom:void 0,valueTo:void 0}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"320px"},children:a.jsx(i,{type:"period",level:"month",valueFrom:t.valueFrom,valueTo:t.valueTo,onPeriodChange:(o,u)=>{n({valueFrom:o,valueTo:u})},reset:!0,onReset:s})})};C.storyName="DatePicker с выбором периода по месяцам";const x=e=>{const[t,n]=r.useState({valueFrom:new Date(2020,10,10),valueTo:new Date(2021,10,10)}),s=()=>{n({valueFrom:void 0,valueTo:void 0}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"260px"},children:a.jsx(i,{type:"period",level:"quarter",valueFrom:t.valueFrom,valueTo:t.valueTo,onPeriodChange:(o,u)=>{n({valueFrom:o,valueTo:u})},reset:!0,onReset:s})})};x.storyName="DatePicker с выбором периода по кварталам";const S=e=>{const[t,n]=r.useState({valueFrom:new Date(2020,10,10),valueTo:new Date(2021,10,10)}),s=()=>{n({valueFrom:void 0,valueTo:void 0}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"300px"},children:a.jsx(i,{type:"period",level:"year",valueFrom:t.valueFrom,valueTo:t.valueTo,onPeriodChange:(o,u)=>{n({valueFrom:o,valueTo:u})},reset:!0,onReset:s})})};S.storyName="DatePicker с выбором периода по годам";const k=e=>{const[t,n]=r.useState({valueFrom:new Date(2020,10,10),valueTo:new Date(2021,10,10),shiftFrom:1,shiftTo:2}),s=()=>{n({valueFrom:void 0,valueTo:void 0,shiftFrom:1,shiftTo:2}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"515px"},children:a.jsx(i,{type:"shift",valueFrom:t.valueFrom,valueTo:t.valueTo,shiftFrom:t.shiftFrom,shiftTo:t.shiftTo,onPeriodChange:(o,u,l,d)=>{n({valueFrom:o,valueTo:u,shiftFrom:l||t.shiftFrom,shiftTo:d||t.shiftTo})},reset:!0,onReset:s})})};k.storyName="DatePicker с выбором периода и смен";const w=e=>{const[t,n]=r.useState({valueFrom:new Date(2020,10,10),valueTo:new Date(2021,10,10),shiftFrom:1,shiftTo:2}),s=()=>{n({valueFrom:void 0,valueTo:void 0,shiftFrom:1,shiftTo:2}),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"515px"},children:a.jsx(i,{type:"shift",valueFrom:t.valueFrom,valueTo:t.valueTo,shiftFrom:t.shiftFrom,shiftTo:t.shiftTo,shiftLength:2,onPeriodChange:(o,u,l,d)=>{n({valueFrom:o,valueTo:u,shiftFrom:l||t.shiftFrom,shiftTo:d||t.shiftTo})},reset:!0,onReset:s})})};w.storyName="DatePicker с выбором периода и кастомных смен";const j=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"370px"},children:a.jsx(i,{label:"Время для отдыха",value:t,disabled:!0,onChange:n,reset:!0,onReset:s})})};j.storyName="DatePicker в отключенном состоянии";const b=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{value:t,onChange:n,type:"time",disableChangesOnBlur:!0,reset:!0,onReset:s})})};b.storyName="DatePicker со сбросом значения в поиске при onBlur поля ввода";const E=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"385px"},children:a.jsx(i,{value:t,onChange:n,type:"time",isOpenOnFocus:!0,reset:!0,onReset:s})})};E.storyName="DatePicker с открывающимся меню при фокусировке поля ввода";const V=e=>{const[t,n]=r.useState(!1),[s,o]=r.useState(new Date),u=()=>{o(void 0)};return a.jsx("div",{style:{height:"350px"},children:a.jsxs("div",{children:[a.jsx(i,{pseudo:t,value:s,onChange:o,pseudoChildren:a.jsx(a.Fragment,{children:s?Y(s,"dd.MM.yyyy"):""}),reset:!0,onReset:u}),a.jsx(H,{type:"button",style:{marginTop:"10px"},onClick:()=>n(!t),children:"Переключить"})]})})};V.storyName="DatePicker в псевдоинпуте";const N=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"380px"},children:a.jsx(i,{value:t,onChange:n,type:"seconds",isHideYear:!0,reset:!0,onReset:s})})};N.storyName="DatePicker без выбора года";const J=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"330px"},children:a.jsx(i,{value:t,size:W.xs,onChange:n,reset:!0,onReset:s})})};J.storyName="DatePicker в размере xs";const X=e=>{const[t,n]=r.useState(new Date),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx("div",{style:{height:"330px"},children:a.jsx(i,{value:t,size:W.xs,onChange:n,type:"seconds",infiniteTimeScroll:!0,reset:!0,onReset:s})})};X.storyName="DatePicker с бесконечным скроллом времени";const M=e=>{const[t,n]=r.useState(new Date(2026,5,15)),s=()=>{n(void 0),e?.onReset&&e.onReset()};return a.jsx(i,{...e,label:e?.label??"Дата отгрузки",value:t,onChange:n,presentation:e?.presentation??"sheet",reset:e?.reset??!0,onReset:s})};M.storyName="DatePicker в виде шторки";const Ee=["DatePickerDefault","DatePickerDefaultWithError","DatePickerWithColored","DatePickerLevelMonth","DatePickerLevelQuarter","DatePickerLevelYear","DatePickerEnglishDatePicker","DatePickerEnabledHoursFromTo","DatePickerEnabledMinutesFromTo","DatePickerEnabledFromTo","DatePickerWithTime","DatePickerWithSeconds","DatePickerPeriod","DatePickerPeriodMonth","DatePickerPeriodQuarter","DatePickerPeriodYear","DatePickerPeriodWithShift","DatePickerPeriodWithCustomShift","DatePickerLabelWithDisabled","DatePickerDisableChangesOnBlur","DatePickerOpenPickerOnInputFocus","DatePickerWithPseudo","DatePickerWithoutYear","DatePickerExtraCompact","DatePickerWithInfiniteTimeScroll","DatePickerSheet"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '330px'
  }}>
      <DatePicker {...argTypes} value={value} onChange={onChange} reset={argTypes?.reset} onReset={handleReset} />
    </div>;
}`,...c.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(argTypes: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const helperText = 'Helper text';
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '330px'
  }}>
      <DatePicker helperText={helperText} error {...argTypes} value={value} onChange={onChange} reset onReset={handleReset} />
    </div>;
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [colored, setColored] = useState(false);
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleChange = (event: Date) => {
    onChange(event);
    const isColored = event.getMonth() !== new Date(Date.now()).getMonth() || event.getDate() !== new Date(Date.now()).getDate() || event.getFullYear() !== new Date(Date.now()).getFullYear();
    setColored(isColored);
  };
  const handleReset = () => {
    onChange(undefined);
    setColored(false);
  };
  return <div style={{
    height: '330px'
  }}>
      <DatePicker value={value} colored={colored} onChange={handleChange} reset onReset={handleReset} />
    </div>;
}`,...v.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
  };
  return <div style={{
    height: '250px'
  }}>
      <DatePicker value={value} onChange={onChange} level="month" reset onReset={handleReset} />
    </div>;
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const onChangeDate = (d: Date) => onChange(d);
  const handleReset = () => {
    onChange(undefined);
  };
  return <div style={{
    height: '180px'
  }}>
      <DatePicker value={value} onChange={onChangeDate} level="quarter" reset onReset={handleReset} />
    </div>;
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '230px'
  }}>
      <DatePicker value={value} onChange={onChange} level="year" reset onReset={handleReset} />
    </div>;
}`,...g.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
    shiftFrom: number;
    shiftTo: number;
  }>({
    valueFrom: new Date(2020, 10, 10),
    valueTo: new Date(2021, 10, 10),
    shiftFrom: 1,
    shiftTo: 2
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined,
      shiftFrom: 1,
      shiftTo: 2
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '550px'
  }}>
      <DatePicker locale="en" type="shift" valueFrom={values.valueFrom} valueTo={values.valueTo} shiftFrom={values.shiftFrom} shiftTo={values.shiftTo} onPeriodChange={(valueFrom, valueTo, shiftFrom, shiftTo) => {
      setValues({
        valueFrom,
        valueTo,
        shiftFrom: shiftFrom || values.shiftFrom,
        shiftTo: shiftTo || values.shiftTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...D.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const func = (date: Date): TEnabledHour => {
    if (date.getDay() === 4) {
      return 7;
    }
    if (date.getDay() === 1) {
      return 8;
    } else {
      return 2;
    }
  };
  const funcOne = (_date: Date): TEnabledHour => {
    return 9;
  };
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker type="time" value={value} onChange={onChange} enabledHourFrom={func} enabledHourTo={funcOne} reset onReset={handleReset} />
    </div>;
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const func = (date: Date): number => {
    if (date.getDay() === 4) {
      return 17;
    }
    if (date.getDay() === 1) {
      return 28;
    } else {
      return 32;
    }
  };
  const funcOne = (_date: Date): number => {
    return 59;
  };
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker type="time" value={value} onChange={onChange} enabledMinuteFrom={func} enabledMinuteTo={funcOne} reset onReset={handleReset} />
    </div>;
}`,...y.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const now = new Date().getTime();
  const day = 24 * 3600 * 1000;
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '330px'
  }}>
      <DatePicker value={value} onChange={onChange} enabledFrom={new Date(now - 3 * day)} enabledTo={new Date(now + 5 * day)} reset onReset={handleReset} />
    </div>;
}`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker value={value} onChange={onChange} type="time" reset onReset={handleReset} />
    </div>;
}`,...T.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker value={value} onChange={onChange} type="seconds" reset onReset={handleReset} />
    </div>;
}`,...F.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const now = new Date().getTime();
  const day = 24 * 3600 * 1000;
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
  }>({
    valueFrom: new Date(now - day),
    valueTo: new Date(now + day)
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker type="period" valueFrom={values.valueFrom} valueTo={values.valueTo} enabledFrom={new Date(now - 3 * day)} onPeriodChange={(valueFrom: Date | undefined, valueTo: Date | undefined) => {
      setValues({
        valueFrom,
        valueTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...P.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
  }>({
    valueFrom: new Date(2020, 10, 10),
    valueTo: new Date(2021, 10, 10)
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '320px'
  }}>
      <DatePicker type="period" level="month" valueFrom={values.valueFrom} valueTo={values.valueTo} onPeriodChange={(valueFrom, valueTo) => {
      setValues({
        valueFrom,
        valueTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...C.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
  }>({
    valueFrom: new Date(2020, 10, 10),
    valueTo: new Date(2021, 10, 10)
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '260px'
  }}>
      <DatePicker type="period" level="quarter" valueFrom={values.valueFrom} valueTo={values.valueTo} onPeriodChange={(valueFrom, valueTo) => {
      setValues({
        valueFrom,
        valueTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
  }>({
    valueFrom: new Date(2020, 10, 10),
    valueTo: new Date(2021, 10, 10)
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '300px'
  }}>
      <DatePicker type="period" level="year" valueFrom={values.valueFrom} valueTo={values.valueTo} onPeriodChange={(valueFrom, valueTo) => {
      setValues({
        valueFrom,
        valueTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
    shiftFrom: number;
    shiftTo: number;
  }>({
    valueFrom: new Date(2020, 10, 10),
    valueTo: new Date(2021, 10, 10),
    shiftFrom: 1,
    shiftTo: 2
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined,
      shiftFrom: 1,
      shiftTo: 2
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '515px'
  }}>
      <DatePicker type="shift" valueFrom={values.valueFrom} valueTo={values.valueTo} shiftFrom={values.shiftFrom} shiftTo={values.shiftTo} onPeriodChange={(valueFrom, valueTo, shiftFrom, shiftTo) => {
      setValues({
        valueFrom,
        valueTo,
        shiftFrom: shiftFrom || values.shiftFrom,
        shiftTo: shiftTo || values.shiftTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...k.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [values, setValues] = useState<{
    valueFrom?: Date;
    valueTo?: Date;
    shiftFrom: number;
    shiftTo: number;
  }>({
    valueFrom: new Date(2020, 10, 10),
    valueTo: new Date(2021, 10, 10),
    shiftFrom: 1,
    shiftTo: 2
  });
  const handleReset = () => {
    setValues({
      valueFrom: undefined,
      valueTo: undefined,
      shiftFrom: 1,
      shiftTo: 2
    });
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '515px'
  }}>
      <DatePicker type="shift" valueFrom={values.valueFrom} valueTo={values.valueTo} shiftFrom={values.shiftFrom} shiftTo={values.shiftTo} shiftLength={2} onPeriodChange={(valueFrom, valueTo, shiftFrom, shiftTo) => {
      setValues({
        valueFrom,
        valueTo,
        shiftFrom: shiftFrom || values.shiftFrom,
        shiftTo: shiftTo || values.shiftTo
      });
    }} reset onReset={handleReset} />
    </div>;
}`,...w.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '370px'
  }}>
      <DatePicker label="Время для отдыха" value={value} disabled onChange={onChange} reset onReset={handleReset} />
    </div>;
}`,...j.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker value={value} onChange={onChange} type="time" disableChangesOnBlur reset onReset={handleReset} />
    </div>;
}`,...b.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '385px'
  }}>
      <DatePicker value={value} onChange={onChange} type="time" isOpenOnFocus reset onReset={handleReset} />
    </div>;
}`,...E.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [save, setSave] = useState(false);
  const [innerValue, setInnerValue] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    setInnerValue(undefined);
  };
  return <div style={{
    height: '350px'
  }}>
      <div>
        <DatePicker pseudo={save} value={innerValue} onChange={setInnerValue} pseudoChildren={<>{innerValue ? format(innerValue, 'dd.MM.yyyy') : ''}</>} reset onReset={handleReset} />
        <Button type="button" style={{
        marginTop: '10px'
      }} onClick={() => setSave(!save)}>
          Переключить
        </Button>
      </div>
    </div>;
}`,...V.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '380px'
  }}>
      <DatePicker value={value} onChange={onChange} type="seconds" isHideYear={true} reset onReset={handleReset} />
    </div>;
}`,...N.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '330px'
  }}>
      <DatePicker value={value} size={sizesMappingInput.xs} onChange={onChange} reset onReset={handleReset} />
    </div>;
}`,...J.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date());
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <div style={{
    height: '330px'
  }}>
      <DatePicker value={value} size={sizesMappingInput.xs} onChange={onChange} type="seconds" infiniteTimeScroll reset onReset={handleReset} />
    </div>;
}`,...X.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`(argTypes?: any): JSX.Element => {
  const [value, onChange] = useState<Date | undefined>(new Date(2026, 5, 15));
  const handleReset = () => {
    onChange(undefined);
    if (argTypes?.onReset) {
      argTypes.onReset();
    }
  };
  return <DatePicker {...argTypes} label={argTypes?.label ?? 'Дата отгрузки'} value={value} onChange={onChange} presentation={argTypes?.presentation ?? 'sheet'} reset={argTypes?.reset ?? true} onReset={handleReset} />;
}`,...M.parameters?.docs?.source}}};export{c as DatePickerDefault,h as DatePickerDefaultWithError,b as DatePickerDisableChangesOnBlur,R as DatePickerEnabledFromTo,f as DatePickerEnabledHoursFromTo,y as DatePickerEnabledMinutesFromTo,D as DatePickerEnglishDatePicker,J as DatePickerExtraCompact,j as DatePickerLabelWithDisabled,m as DatePickerLevelMonth,p as DatePickerLevelQuarter,g as DatePickerLevelYear,E as DatePickerOpenPickerOnInputFocus,P as DatePickerPeriod,C as DatePickerPeriodMonth,x as DatePickerPeriodQuarter,w as DatePickerPeriodWithCustomShift,k as DatePickerPeriodWithShift,S as DatePickerPeriodYear,M as DatePickerSheet,v as DatePickerWithColored,X as DatePickerWithInfiniteTimeScroll,V as DatePickerWithPseudo,F as DatePickerWithSeconds,T as DatePickerWithTime,N as DatePickerWithoutYear,Ee as __namedExportsOrder,be as default};
