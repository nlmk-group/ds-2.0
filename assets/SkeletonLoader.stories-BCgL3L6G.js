import{j as e,S as a,E as s}from"./iframe-srdgy1f4.js";import{a as i}from"./argsTypes-Bw7ojE9U.js";import"./preload-helper-PPVm8Dsz.js";const n=o=>e.jsx("div",{style:{width:"min(30rem, 72vw)",maxWidth:"100%",padding:16,boxSizing:"border-box",background:"var(--unique-background)"},children:e.jsx(o,{})}),m={title:"Components/SkeletonLoader/Stories",component:a,decorators:[n],argTypes:i},r=o=>e.jsx(a,{...o});r.args={width:"100%",height:"20px",count:1};r.storyName="Строка загрузки";const t=o=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"48px minmax(0, 1fr)",gap:16},children:[e.jsx(a,{...o,width:"48px",height:"48px"}),e.jsxs("div",{children:[e.jsx(a,{...o,width:"65%",height:"18px"}),e.jsx(a,{...o,width:"100%",height:"12px"})]})]});t.storyName="Загрузка карточки сотрудника";t.args={animation:s.pulse};const g=["SkeletonLoaderDefault","SkeletonLoaderMulti"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"(args: ISkeletonLoadingProps) => <SkeletonLoader {...args} />",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: ISkeletonLoadingProps) => <div style={{
  display: 'grid',
  gridTemplateColumns: '48px minmax(0, 1fr)',
  gap: 16
}}>
    <SkeletonLoader {...args} width="48px" height="48px" />
    <div>
      <SkeletonLoader {...args} width="65%" height="18px" />
      <SkeletonLoader {...args} width="100%" height="12px" />
    </div>
  </div>`,...t.parameters?.docs?.source}}};export{r as SkeletonLoaderDefault,t as SkeletonLoaderMulti,g as __namedExportsOrder,m as default};
