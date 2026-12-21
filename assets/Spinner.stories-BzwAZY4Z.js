import{j as e}from"./iframe-BYykZ_dh.js";import{B as l}from"./index-B4qyLiO2.js";import{w as d}from"./index-D_PZCy_T.js";import{S as n,E as c}from"./index-C_40xzGa.js";import{T as m}from"./index-O0xc8eV4.js";import{g as u}from"./styles.module-G7Q0mNs_.js";import{a as S}from"./argsTypes-BNR-qmMr.js";import"./preload-helper-PPVm8Dsz.js";import"./getIcon-D2WqDtWv.js";const x="Spinner-stories-module__wrapper___omDsz",g={wrapper:x},h=r=>e.jsx("div",{className:g.wrapper,children:e.jsx(r,{})}),b={title:"Components/Spinner/Stories",component:n,decorators:[h],argTypes:S},i=r=>e.jsx("div",{children:e.jsx(n,{...r})});i.storyName="Индикатор загрузки · Spinner";const o=r=>e.jsx("div",{children:e.jsx(n,{size:"m"})});o.storyName="Spinner размера medium";const s=r=>e.jsxs(l,{role:"status",flexDirection:"column",alignItems:"center",gap:16,children:[e.jsx(n,{...r}),e.jsx(m,{variant:"Body1-Medium",children:"Готовим сменный отчёт…"})]});s.storyName="Цвет дуги и дорожки";s.args={size:"xl",progressPercentage:.35,color:"var(--brand-sapphire-60)",bgColor:"var(--brand-sapphire-20)"};const a=r=>e.jsx("div",{children:e.jsx(n,{children:e.jsx(d,{htmlColor:"var(--brand-sapphire-60)"})})});a.storyName="Spinner где Icon, как children (JSX.Element)";const t=r=>e.jsxs("div",{className:u.row,style:{display:"flex",gap:20},children:[e.jsx(n,{size:c.xxl,percent:96}),e.jsx(n,{size:c.xl,percent:56}),e.jsx(n,{size:c.l,percent:40}),e.jsx(n,{size:c.m,percent:32})]});t.storyName="Spinner c процентом";const p=r=>e.jsx("div",{style:{display:"flex",alignItems:"stretch",justifyContent:"center",width:"300px",backgroundColor:"#fff",border:"1px solid var(--unique-divider)"},children:e.jsx(n,{...r})});p.storyName="Spinner в растянутом контейнере";const N=["SpinnerDefault","SpinnerMSize","SpinnerChangeColor","SpinnerWithIcon","SpinnerWithPercent","SpinnerStretchedContainer"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner {...args} />
    </div>;
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner size="m" />
    </div>;
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => <Box role="status" flexDirection="column" alignItems="center" gap={16}>
    <Spinner {...args} />
    <Typography variant="Body1-Medium">Готовим сменный отчёт…</Typography>
  </Box>`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner>
        <IconAutoRenewReloadOutlined24 htmlColor="var(--brand-sapphire-60)" />
      </Spinner>
    </div>;
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div className={styles.row} style={{
    display: 'flex',
    gap: 20
  }}>
      <Spinner size={ESizesSpinner.xxl} percent={96} />
      <Spinner size={ESizesSpinner.xl} percent={56} />
      <Spinner size={ESizesSpinner.l} percent={40} />
      <Spinner size={ESizesSpinner.m} percent={32} />
    </div>;
}`,...t.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div style={{
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'center',
    width: '300px',
    backgroundColor: '#fff',
    border: '1px solid var(--unique-divider)'
  }}>
      <Spinner {...args} />
    </div>;
}`,...p.parameters?.docs?.source}}};export{s as SpinnerChangeColor,i as SpinnerDefault,o as SpinnerMSize,p as SpinnerStretchedContainer,a as SpinnerWithIcon,t as SpinnerWithPercent,N as __namedExportsOrder,b as default};
