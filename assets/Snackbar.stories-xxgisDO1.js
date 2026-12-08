import{j as c,r as p}from"./iframe-srdgy1f4.js";import{B as d}from"./index-ToBzy1XI.js";import{S as u,a as l,E as S}from"./index-B5gZweKh.js";import{g as b}from"./styles.module-G7Q0mNs_.js";import{a as k}from"./argsTypes-C7FC9dgC.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DPnP5FGm.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-Cb5xmYdk.js";import"./24-BMtXoNjv.js";import"./index-DSqR837F.js";import"./index-BtAoaWU-.js";import"./index-BBDkI4pM.js";import"./index-DOFLFDR5.js";const y=r=>c.jsx(d,{p:"0",justifyContent:"center",alignItems:"center",className:b.wrapper,children:c.jsx(r,{})}),O={title:"Components/Snackbar/Stories",component:u,decorators:[y],argTypes:k},t=r=>c.jsx(u,{...r,children:"Snackbar по умолчанию"});t.storyName="Всплывающее сообщение · Snackbar";const e=r=>{const s=Object.values(l);return c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:s.map(a=>p.createElement(u,{...r,color:a,key:a},"Текст"))})};e.storyName="Snackbar с разными вариантами цветов";e.args={startIcon:!0,actionButton:!0};e.parameters={controls:{disable:!0}};const o=r=>{const s=Object.values(l);return c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:s.map(a=>p.createElement(u,{...r,color:a,key:a,type:S.indication},"Текст"))})};o.storyName="Snackbar с разными вариантами цветов и типом indication";o.args={startIcon:!0,actionButton:!0};o.parameters={controls:{disable:!0}};const n=r=>{const[s,a]=p.useState(0),i=()=>{a(m=>m+1)};return p.createElement(u,{...r,showCountdown:!0,onClose:i,key:s,autoHideDuration:1e4},"Snackbar с таймером")};n.storyName="Snackbar с таймером";n.parameters={controls:{disable:!0}};const R=["DefaultSnackbar","SnackbarColors","SnackbarIndicationColors","SnackbarTimer"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
  return <Snackbar {...argTypes}>Snackbar по умолчанию</Snackbar>;
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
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
}`,...n.parameters?.docs?.source}}};export{t as DefaultSnackbar,e as SnackbarColors,o as SnackbarIndicationColors,n as SnackbarTimer,R as __namedExportsOrder,O as default};
