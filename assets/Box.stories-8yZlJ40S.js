import{j as o}from"./icons-Bxu0fHTk.js";import{B as s}from"./index-BdhlgwVE.js";import{g as i}from"./styles.module-G7Q0mNs_.js";import{a as t}from"./argsTypes-xsg3B_9m.js";const a=e=>o.jsx("div",{style:{minHeight:80},children:o.jsx(e,{})}),l={title:"Components/Box/Stories",component:s,decorators:[a],argTypes:t},r=e=>o.jsx("div",{className:i.wrapper,children:o.jsxs(s,{...e,children:[o.jsx("div",{children:"Контент 1"}),o.jsx("div",{children:"Контент 2"})]})});r.storyName="Контейнер · Box";r.args={p:0,background:void 0,color:"var(--steel-90)",borderRadius:0,height:void 0,width:void 0,maxWidth:void 0,border:void 0,justifyContent:void 0,alignItems:void 0,flexWrap:void 0,className:void 0,st:void 0};const p=["BoxDefault"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(argTypes: IBox): JSX.Element => {
  return <div className={styles.wrapper}>
      <Box {...argTypes}>
        <div>Контент 1</div>
        <div>Контент 2</div>
      </Box>
    </div>;
}`,...r.parameters?.docs?.source}}};export{r as BoxDefault,p as __namedExportsOrder,l as default};
