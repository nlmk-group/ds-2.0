import{j as c,r as u}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import{B as d}from"./index-t2bI77_m.js";import"./index-B_jgpl5Z.js";import"./index-BycpSs2U.js";import{S as p,a as i,E as S}from"./index-D3yaBlyf.js";import{g as b}from"./styles.module-G7Q0mNs_.js";import{a as k}from"./argsTypes-D_cFBNnG.js";import"./preload-helper-PPVm8Dsz.js";import"./index-HRl3pzl6.js";import"./index-B_kLj5F2.js";import"./index-AbuWGOmL.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./24-D96VWq2b.js";import"./24-VC2J2C1D.js";import"./24-tKMF4dBC.js";const y=r=>c.jsx(d,{p:"0",justifyContent:"center",alignItems:"center",className:b.wrapper,children:c.jsx(r,{})}),_={title:"Components/Snackbar/Stories",component:p,decorators:[y],argTypes:k},s=r=>c.jsx(p,{...r,children:"Snackbar по умолчанию"});s.storyName="Всплывающее сообщение · Snackbar";const e=r=>{const t=Object.values(i);return c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:t.map(a=>u.createElement(p,{...r,color:a,key:a},"Текст"))})};e.storyName="Snackbar с разными вариантами цветов";e.args={startIcon:!0,actionButton:!0};e.parameters={controls:{disable:!0}};const o=r=>{const t=Object.values(i);return c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:t.map(a=>u.createElement(p,{...r,color:a,key:a,type:S.indication},"Текст"))})};o.storyName="Snackbar с разными вариантами цветов и типом indication";o.args={startIcon:!0,actionButton:!0};o.parameters={controls:{disable:!0}};const n=r=>{const[t,a]=u.useState(0),l=()=>{a(m=>m+1)};return u.createElement(p,{...r,showCountdown:!0,onClose:l,key:t,autoHideDuration:1e4},"Snackbar с таймером")};n.storyName="Snackbar с таймером";n.parameters={controls:{disable:!0}};const A=["DefaultSnackbar","SnackbarColors","SnackbarIndicationColors","SnackbarTimer"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
  return <Snackbar {...argTypes}>Snackbar по умолчанию</Snackbar>;
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
  const colors = Object.values(ESnackbarColors);
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  }}>
      {colors.map(color => <Snackbar {...argTypes} color={color} key={color}>
          Текст
        </Snackbar>)}
    </div>;
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
  const colors = Object.values(ESnackbarColors);
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  }}>
      {colors.map(color => <Snackbar {...argTypes} color={color} key={color} type={ESnackbarTypes.indication}>
          Текст
        </Snackbar>)}
    </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
  const [key, setKey] = useState(0);
  const handleClose = () => {
    setKey(prev => prev + 1);
  };
  return <Snackbar {...argTypes} showCountdown onClose={handleClose} key={key} autoHideDuration={10000}>
      Snackbar с таймером
    </Snackbar>;
}`,...n.parameters?.docs?.source}}};export{s as DefaultSnackbar,e as SnackbarColors,o as SnackbarIndicationColors,n as SnackbarTimer,A as __namedExportsOrder,_ as default};
