import{j as e,r as g}from"./iframe-CMF5WH3_.js";import{A as i,b as E,E as u,a as I}from"./index-CEmYuUav.js";import{g as t}from"./generateUUID-M57HTP56.js";import{a as v}from"./argsTypes-D1zvj9YX.js";import"./preload-helper-PPVm8Dsz.js";import"./24-vvPvhnhl.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./16-D3YxlLEF.js";import"./index-CSB2-KLR.js";const O="Accordion-module__wrapper___pVELg",d={wrapper:O},x=[{id:t(),title:"First accordion item",content:"Lorem ipsum",initiallyExpanded:!0},{id:t(),title:"2nd accordion item",content:"Lorem ipsum"},{id:t(),title:"Last accordion item",content:"Lorem ipsum"}],N=[{id:t(),title:"Vestibulum finibus tortor",content:"Lorem ipsum",initiallyExpanded:!0},{id:t(),title:"Sed vitae pretium elit",content:"Lorem ipsum"},{id:t(),title:"Donec aliquam ornare nunc",content:"Lorem ipsum"}],_=[{id:t(),title:"Vestibulum ante ipsum primis",content:"Lorem ipsum",initiallyExpanded:!0},{id:t(),title:"Proin vulputate ultrices ante",content:"Lorem ipsum"},{id:t(),title:"Curabitur imperdiet tempus felis",content:"Lorem ipsum"}],j=[{id:t(),title:"Maecenas in magna at nunc",content:"Lorem ipsum",initiallyExpanded:!0},{id:t(),title:"Praesent scelerisque maximus",content:"Lorem ipsum"},{id:t(),title:"Maecenas a sapien consectetur",content:"Lorem ipsum"}],y={startIcon:u.plus,size:E.xs},L=[{id:1,title:"First accordion item",initiallyExpanded:!0,content:e.jsx(i,{...y,items:[{id:1,title:"First accordion item",initiallyExpanded:!0,content:e.jsx(i,{...y,items:[{id:1,title:"First accordion item",content:"Lorem ipsum",initiallyExpanded:!0},{id:2,title:"2nd accordion item",content:"Lorem ipsum"},{id:3,title:"Last accordion item",content:"Lorem ipsum"}]})}]})}],S=[{id:1,title:"First accordion item",content:"Lorem ipsum",initiallyExpanded:!0},{id:2,title:"2nd accordion item",content:"Lorem ipsum",initiallyExpanded:!0},{id:3,title:"Last accordion item",content:"Lorem ipsum",initiallyExpanded:!0}],T=r=>e.jsx("div",{style:{minHeight:80},children:e.jsx(r,{})}),R={title:"Components/Accordion/Stories",component:i,decorators:[T],argTypes:v},A=[x,N,_,j],o=r=>e.jsx("div",{className:d.wrapper,children:e.jsx(i,{...r})});o.storyName="Аккордеон · Accordion";o.args={endIcon:u.arrow,items:x};const m=r=>e.jsx("div",{className:d.wrapper,children:Object.values(E).map((l,s)=>e.jsx(i,{...r,size:l,items:A[s]},s))});m.storyName="Варианты размеров аккордеона";const p=r=>e.jsx("div",{className:d.wrapper,children:Object.values(u).map((l,s)=>e.jsxs(g.Fragment,{children:[e.jsx(i,{...r,startIcon:l,items:A[s]}),e.jsx(i,{...r,endIcon:l,items:A[s+2]})]},s))});p.storyName="Варианты аккордеона с иконками";const n=r=>e.jsx("div",{className:d.wrapper,children:e.jsx(i,{...r,variant:I.paper})});n.storyName="Paper аккордеон";n.args={items:x};const c=r=>e.jsx("div",{className:d.wrapper,children:e.jsx(i,{...r,startIcon:u.plus})});c.storyName="Аккордеон с мультивложенностью";c.args={items:L};const a=r=>e.jsx("div",{className:d.wrapper,children:e.jsx(i,{...r,multipleExpanded:!0})});a.storyName="Аккордеон с возможностью раскрытия нескольких секций";a.args={items:S};const z=["AccordionDefault","AccordionSizes","AccordionIcons","AccordionPaper","FoldedAccordion","MultiExpandedAccordion"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(argTypes: IAccordionProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Accordion {...argTypes} />
    </div>;
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argTypes: IAccordionProps): JSX.Element => {
  return <div className={styles.wrapper}>
      {Object.values(ESizesAccordion).map((size, index) => <Accordion key={index} {...argTypes} size={size} items={mockArr[index]} />)}
    </div>;
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argTypes: IAccordionProps): JSX.Element => {
  return <div className={styles.wrapper}>
      {Object.values(EIconsAccordion).map((icon, index) => <Fragment key={index}>
          <Accordion {...argTypes} startIcon={icon} items={mockArr[index]} />
          <Accordion {...argTypes} endIcon={icon} items={mockArr[index + 2]} />
        </Fragment>)}
    </div>;
}`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argTypes: IAccordionProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Accordion {...argTypes} variant={EVariantsAccordion.paper} />
    </div>;
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argTypes: IAccordionProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Accordion {...argTypes} startIcon={EIconsAccordion.plus} />
    </div>;
}`,...c.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argTypes: IAccordionProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Accordion {...argTypes} multipleExpanded />
    </div>;
}`,...a.parameters?.docs?.source}}};export{o as AccordionDefault,p as AccordionIcons,n as AccordionPaper,m as AccordionSizes,c as FoldedAccordion,a as MultiExpandedAccordion,z as __namedExportsOrder,R as default};
