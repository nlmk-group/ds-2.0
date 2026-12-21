import{j as r}from"./iframe-DMzmfBmD.js";import"./index-CWg8OXaq.js";import{B as m}from"./index-BtDZoJIi.js";import"./index-CDaGJhX0.js";import{w as l}from"./index-DawlVea5.js";import"./index-B13L-JH2.js";import{S as n,c}from"./index-DvmhlH5D.js";import{T as d}from"./index-0gVB2CBS.js";import{g as u}from"./styles.module-G7Q0mNs_.js";import{a as S}from"./argsTypes-BoQrD5l0.js";import"./preload-helper-PPVm8Dsz.js";import"./24-fZFe7wL9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./getIcon-hjlyc-Tn.js";import"./index-CMLdJWw6.js";const x="Spinner-stories-module__wrapper___omDsz",g={wrapper:x},h=e=>r.jsx("div",{className:g.wrapper,children:r.jsx(e,{})}),X={title:"Components/Spinner/Stories",component:n,decorators:[h],argTypes:S},i=e=>r.jsx("div",{children:r.jsx(n,{...e})});i.storyName="Индикатор загрузки · Spinner";const o=e=>r.jsx("div",{children:r.jsx(n,{size:"m"})});o.storyName="Spinner размера medium";const s=e=>r.jsxs(m,{role:"status",flexDirection:"column",alignItems:"center",gap:16,children:[r.jsx(n,{...e}),r.jsx(d,{variant:"Body1-Medium",children:"Готовим сменный отчёт…"})]});s.storyName="Цвет дуги и дорожки";s.args={size:"xl",progressPercentage:.35,color:"var(--brand-sapphire-60)",bgColor:"var(--brand-sapphire-20)"};const t=e=>r.jsx("div",{children:r.jsx(n,{children:r.jsx(l,{htmlColor:"var(--brand-sapphire-60)"})})});t.storyName="Spinner где Icon, как children (JSX.Element)";const a=e=>r.jsxs("div",{className:u.row,style:{display:"flex",gap:20},children:[r.jsx(n,{size:c.xxl,percent:96}),r.jsx(n,{size:c.xl,percent:56}),r.jsx(n,{size:c.l,percent:40}),r.jsx(n,{size:c.m,percent:32})]});a.storyName="Spinner c процентом";const p=e=>r.jsx("div",{style:{display:"flex",alignItems:"stretch",justifyContent:"center",width:"300px",backgroundColor:"#fff",border:"1px solid var(--unique-divider)"},children:r.jsx(n,{...e})});p.storyName="Spinner в растянутом контейнере";const T=["SpinnerDefault","SpinnerMSize","SpinnerChangeColor","SpinnerWithIcon","SpinnerWithPercent","SpinnerStretchedContainer"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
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
  </Box>`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div>
      <Spinner>
        <IconAutoRenewReloadOutlined24 htmlColor="var(--brand-sapphire-60)" />
      </Spinner>
    </div>;
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
  return <div className={styles.row} style={{
    display: 'flex',
    gap: 20
  }}>
      <Spinner size={ESizesSpinner.xxl} percent={96} />
      <Spinner size={ESizesSpinner.xl} percent={56} />
      <Spinner size={ESizesSpinner.l} percent={40} />
      <Spinner size={ESizesSpinner.m} percent={32} />
    </div>;
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: ISpinnerProps): JSX.Element => {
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
}`,...p.parameters?.docs?.source}}};export{s as SpinnerChangeColor,i as SpinnerDefault,o as SpinnerMSize,p as SpinnerStretchedContainer,t as SpinnerWithIcon,a as SpinnerWithPercent,T as __namedExportsOrder,X as default};
