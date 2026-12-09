import{j as e,T as l}from"./icons-Bxu0fHTk.js";import{B as d}from"./index-BdhlgwVE.js";import{S as n,E as c}from"./index-Bm-2dDh0.js";import{T as m}from"./index-DWNCB1kg.js";import{g as u}from"./styles.module-G7Q0mNs_.js";import{a as S}from"./argsTypes-B-7aGUIO.js";const x="Spinner-stories-module__wrapper___omDsz",g={wrapper:x},h=r=>e.jsx("div",{className:g.wrapper,children:e.jsx(r,{})}),C={title:"Components/Spinner/Stories",component:n,decorators:[h],argTypes:S},i=r=>e.jsx("div",{children:e.jsx(n,{...r})});i.storyName="Индикатор загрузки · Spinner";const a=r=>e.jsx("div",{children:e.jsx(n,{size:"m"})});a.storyName="Spinner размера medium";const s=r=>e.jsxs(d,{role:"status",flexDirection:"column",alignItems:"center",gap:16,children:[e.jsx(n,{...r}),e.jsx(m,{variant:"Body1-Medium",children:"Готовим сменный отчёт…"})]});s.storyName="Цвет дуги и дорожки";s.args={size:"xl",progressPercentage:.35,color:"var(--brand-sapphire-60)",bgColor:"var(--brand-sapphire-20)"};const o=r=>e.jsx("div",{children:e.jsx(n,{children:e.jsx(l,{htmlColor:"var(--brand-sapphire-60)"})})});o.storyName="Spinner где Icon, как children (JSX.Element)";const t=r=>e.jsxs("div",{className:u.row,style:{display:"flex",gap:20},children:[e.jsx(n,{size:c.xxl,percent:96}),e.jsx(n,{size:c.xl,percent:56}),e.jsx(n,{size:c.l,percent:40}),e.jsx(n,{size:c.m,percent:32})]});t.storyName="Spinner c процентом";const p=r=>e.jsx("div",{style:{display:"flex",alignItems:"stretch",justifyContent:"center",width:"300px",backgroundColor:"#fff",border:"1px solid var(--unique-divider)"},children:e.jsx(n,{...r})});p.storyName="Spinner в растянутом контейнере";const I=["SpinnerDefault","SpinnerMSize","SpinnerChangeColor","SpinnerWithIcon","SpinnerWithPercent","SpinnerStretchedContainer"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner {...args} />
    </div>;
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner size="m" />
    </div>;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => <Box role="status" flexDirection="column" alignItems="center" gap={16}>
    <Spinner {...args} />
    <Typography variant="Body1-Medium">Готовим сменный отчёт…</Typography>
  </Box>`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner>
        <IconAutoRenewReloadOutlined24 htmlColor="var(--brand-sapphire-60)" />
      </Spinner>
    </div>;
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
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
}`,...p.parameters?.docs?.source}}};export{s as SpinnerChangeColor,i as SpinnerDefault,a as SpinnerMSize,p as SpinnerStretchedContainer,o as SpinnerWithIcon,t as SpinnerWithPercent,I as __namedExportsOrder,C as default};
