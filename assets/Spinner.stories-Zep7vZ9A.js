import{j as e}from"./iframe-B4O91zr2.js";import{B as l}from"./index-DT1MK_7e.js";import{S as n,E as c}from"./index-DFe19ajf.js";import{T as d}from"./index-CDazR1YD.js";import{g as m}from"./styles.module-G7Q0mNs_.js";import{a as u}from"./argsTypes-B6HL_Rr9.js";import{I as S}from"./24-vBsfzmuq.js";import"./preload-helper-PPVm8Dsz.js";import"./IconsDirectory.module-CEwWgW3i.js";const x="Spinner-stories-module__wrapper___omDsz",g={wrapper:x},h=r=>e.jsx("div",{className:g.wrapper,children:e.jsx(r,{})}),b={title:"Components/Spinner/Stories",component:n,decorators:[h],argTypes:u},i=r=>e.jsx("div",{children:e.jsx(n,{...r})});i.storyName="Индикатор загрузки · Spinner";const o=r=>e.jsx("div",{children:e.jsx(n,{size:"m"})});o.storyName="Spinner размера medium";const s=r=>e.jsxs(l,{role:"status",flexDirection:"column",alignItems:"center",gap:16,children:[e.jsx(n,{...r}),e.jsx(d,{variant:"Body1-Medium",children:"Готовим сменный отчёт…"})]});s.storyName="Цвет дуги и дорожки";s.args={size:"xl",progressPercentage:.35,color:"var(--brand-sapphire-60)",bgColor:"var(--brand-sapphire-20)"};const a=r=>e.jsx("div",{children:e.jsx(n,{children:e.jsx(S,{htmlColor:"var(--brand-sapphire-60)"})})});a.storyName="Spinner где Icon, как children (JSX.Element)";const t=r=>e.jsxs("div",{className:m.row,style:{display:"flex",gap:20},children:[e.jsx(n,{size:c.xxl,percent:96}),e.jsx(n,{size:c.xl,percent:56}),e.jsx(n,{size:c.l,percent:40}),e.jsx(n,{size:c.m,percent:32})]});t.storyName="Spinner c процентом";const p=r=>e.jsx("div",{style:{display:"flex",alignItems:"stretch",justifyContent:"center",width:"300px",backgroundColor:"#fff",border:"1px solid var(--unique-divider)"},children:e.jsx(n,{...r})});p.storyName="Spinner в растянутом контейнере";const N=["SpinnerDefault","SpinnerMSize","SpinnerChangeColor","SpinnerWithIcon","SpinnerWithPercent","SpinnerStretchedContainer"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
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
