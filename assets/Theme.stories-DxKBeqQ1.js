import{j as r,r as d}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import{B as c}from"./index-t2bI77_m.js";import{B as l}from"./index-HRl3pzl6.js";import"./index-B_jgpl5Z.js";import"./index-BycpSs2U.js";import{S as p}from"./index-CALsYDW9.js";import{T as u}from"./index-B_kLj5F2.js";import{T as h}from"./types-CpBSVUgC.js";import{u as g}from"./useThemeSwitcher-CIIy1bYJ.js";function y(){const{theme:a,isSystem:e,toggleTheme:t,resetToSystem:i}=g(void 0,"local");return r.jsxs(c,{flexDirection:"column",alignItems:"flex-start",gap:16,maxWidth:520,p:20,background:"var(--steel-10)",border:"1px solid var(--unique-divider)",borderRadius:8,children:[r.jsx(u,{variant:"Heading4",children:"Тема рабочего места"}),r.jsx(p,{label:"Тёмная тема",checked:a===h.DARK,onChange:t}),r.jsx(u,{"aria-live":"polite",children:e?"Тему задаёт устройство.":"Ваш выбор сохранён для следующих посещений."}),r.jsx(l,{type:"button",size:"s",variant:"secondary",disabled:e,onClick:i,children:"Вернуть системную тему"})]})}const b=`import React from 'react';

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
      background="var(--steel-10)"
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
`,f=a=>(d.useLayoutEffect(()=>{const e=document.documentElement,t=document.querySelector('link[href$="/dark-theme-storybook.css"]'),i=t?.disabled??!1;t&&(t.disabled=!0);let s=e.getAttribute("data-theme");s!==null&&e.removeAttribute("data-theme");const n=new MutationObserver(()=>{const m=e.getAttribute("data-theme");m!==null&&(s=m,e.removeAttribute("data-theme"))});return n.observe(e,{attributes:!0,attributeFilter:["data-theme"]}),()=>{n.disconnect(),t&&(t.disabled=i),s!==null&&e.setAttribute("data-theme",s)}},[]),r.jsx(a,{})),x={title:"Introduction/Theme",component:y,decorators:[f],parameters:{layout:"padded",docs:{story:{inline:!1,height:"290px"},source:{code:b.replace("@components/index","@nlmk/ds-2.0"),language:"tsx"}}}},o={name:"Тема рабочего места"},T=["Settings"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Тема рабочего места'
}`,...o.parameters?.docs?.source}}};const _=Object.freeze(Object.defineProperty({__proto__:null,Settings:o,__namedExportsOrder:T,default:x},Symbol.toStringTag,{value:"Module"}));export{o as S,_ as T};
