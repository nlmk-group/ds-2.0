import{j as r}from"./icons-CTa7H593.js";import{B as m}from"./index-DinipDe0.js";import{B as c}from"./index-CVctbyzX.js";import{S as l}from"./index-CvKyvlB-.js";import{T as d}from"./index-DBH8VCRT.js";import{T as p}from"./types-CpBSVUgC.js";import{u as h}from"./useThemeSwitcher-D4WBWT93.js";import{r as g}from"./iframe-CKMXUIBj.js";function f(){const{theme:s,isSystem:e,toggleTheme:t,resetToSystem:n}=h(void 0,"local");return r.jsxs(m,{flexDirection:"column",alignItems:"flex-start",gap:16,maxWidth:520,p:20,background:"var(--background-default)",border:"1px solid var(--unique-divider)",borderRadius:8,children:[r.jsx(d,{variant:"Heading4",children:"Тема рабочего места"}),r.jsx(l,{label:"Тёмная тема",checked:s===p.DARK,onChange:t}),r.jsx(d,{"aria-live":"polite",children:e?"Тему задаёт устройство.":"Ваш выбор сохранён для следующих посещений."}),r.jsx(c,{type:"button",size:"s",variant:"secondary",disabled:e,onClick:n,children:"Вернуть системную тему"})]})}const b=`import React from 'react';

import { Box, Button, Switch, Themes, Typography, useThemeSwitcher } from '@components/index';

export default function AppearanceSettings() {
  const { theme, isSystem, toggleTheme, resetToSystem } = useThemeSwitcher(undefined, 'local');

  return (
    <Box
      flexDirection="column"
      alignItems="flex-start"
      gap={16}
      maxWidth={520}
      p={20}
      background="var(--background-default)"
      border="1px solid var(--unique-divider)"
      borderRadius={8}
    >
      <Typography variant="Heading4">Тема рабочего места</Typography>
      <Switch label="Тёмная тема" checked={theme === Themes.DARK} onChange={toggleTheme} />
      <Typography aria-live="polite">
        {isSystem ? 'Тему задаёт устройство.' : 'Ваш выбор сохранён для следующих посещений.'}
      </Typography>
      <Button type="button" size="s" variant="secondary" disabled={isSystem} onClick={resetToSystem}>
        Вернуть системную тему
      </Button>
    </Box>
  );
}
`,y=s=>(g.useLayoutEffect(()=>{const e=document.documentElement,t=document.querySelector('link[href$="/dark-theme-storybook.css"]'),n=t?.disabled??!1;t&&(t.disabled=!0);let a=e.getAttribute("data-theme");a!==null&&e.removeAttribute("data-theme");const i=new MutationObserver(()=>{const u=e.getAttribute("data-theme");u!==null&&(a=u,e.removeAttribute("data-theme"))});return i.observe(e,{attributes:!0,attributeFilter:["data-theme"]}),()=>{i.disconnect(),t&&(t.disabled=n),a!==null&&e.setAttribute("data-theme",a)}},[]),r.jsx(s,{})),x={title:"Introduction/Theme",component:f,decorators:[y],parameters:{layout:"padded",docs:{story:{inline:!1,height:"290px"},source:{code:b.replace("@components/index","@nlmk/ds-2.0"),language:"tsx"}}}},o={name:"Тема рабочего места"},T=["Settings"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Тема рабочего места'
}`,...o.parameters?.docs?.source}}};const C=Object.freeze(Object.defineProperty({__proto__:null,Settings:o,__namedExportsOrder:T,default:x},Symbol.toStringTag,{value:"Module"}));export{o as S,C as T};
