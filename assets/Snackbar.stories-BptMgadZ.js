import{j as c,r as u}from"./iframe-BYykZ_dh.js";import{B as d}from"./index-B4qyLiO2.js";import{S as p,a as l,E as S}from"./index-8DCU3Jj7.js";import{g as b}from"./styles.module-G7Q0mNs_.js";import{a as k}from"./argsTypes-C0IYzXks.js";import"./preload-helper-PPVm8Dsz.js";import"./24-Qf9WEe-N.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-C9RP0983.js";import"./24-B5G2ru4j.js";import"./index-jd3Bo4kP.js";import"./index-C_40xzGa.js";import"./index-O0xc8eV4.js";import"./Button.module-WIfoePBn.js";import"./index-Dv27tii8.js";const y=r=>c.jsx(d,{p:"0",justifyContent:"center",alignItems:"center",className:b.wrapper,children:c.jsx(r,{})}),R={title:"Components/Snackbar/Stories",component:p,decorators:[y],argTypes:k},t=r=>c.jsx(p,{...r,children:"Snackbar по умолчанию"});t.storyName="Всплывающее сообщение · Snackbar";const e=r=>{const s=Object.values(l);return c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:s.map(a=>u.createElement(p,{...r,color:a,key:a},"Текст"))})};e.storyName="Snackbar с разными вариантами цветов";e.args={startIcon:!0,actionButton:!0};e.parameters={controls:{disable:!0}};const o=r=>{const s=Object.values(l);return c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:s.map(a=>u.createElement(p,{...r,color:a,key:a,type:S.indication},"Текст"))})};o.storyName="Snackbar с разными вариантами цветов и типом indication";o.args={startIcon:!0,actionButton:!0};o.parameters={controls:{disable:!0}};const n=r=>{const[s,a]=u.useState(0),i=()=>{a(m=>m+1)};return u.createElement(p,{...r,showCountdown:!0,onClose:i,key:s,autoHideDuration:1e4},"Snackbar с таймером")};n.storyName="Snackbar с таймером";n.parameters={controls:{disable:!0}};const P=["DefaultSnackbar","SnackbarColors","SnackbarIndicationColors","SnackbarTimer"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(argTypes: ISnackbarProps): ReactNode => {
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
}`,...n.parameters?.docs?.source}}};export{t as DefaultSnackbar,e as SnackbarColors,o as SnackbarIndicationColors,n as SnackbarTimer,P as __namedExportsOrder,R as default};
