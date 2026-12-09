import{j as t}from"./icons-Bxu0fHTk.js";import{B as i}from"./index-BdhlgwVE.js";import{B as d}from"./index-C8Dxwlvb.js";import{S as u}from"./index-DaZb65Hv.js";import{T as a}from"./index-DWNCB1kg.js";import{T as c}from"./types-CpBSVUgC.js";import{u as m}from"./useThemeSwitcher-BS3OZiVc.js";import{r as l}from"./iframe-CnslZqWi.js";function p(){const{theme:o,isSystem:e,toggleTheme:s,resetToSystem:n}=m(void 0,"local");return t.jsxs(i,{flexDirection:"column",alignItems:"flex-start",gap:16,maxWidth:520,p:20,background:"var(--background-default)",border:"1px solid var(--unique-divider)",borderRadius:8,children:[t.jsx(a,{variant:"Heading4",children:"Тема рабочего места"}),t.jsx(u,{label:"Тёмная тема",checked:o===c.DARK,onChange:s}),t.jsx(a,{"aria-live":"polite",children:e?"Тему задаёт устройство.":"Ваш выбор сохранён для следующих посещений."}),t.jsx(d,{type:"button",size:"s",variant:"secondary",disabled:e,onClick:n,children:"Вернуть системную тему"})]})}const h=`import React from 'react';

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
`,g=o=>(l.useLayoutEffect(()=>{const e=document.querySelector('link[href$="/dark-theme-storybook.css"]');if(!e)return;const s=e.disabled;return e.disabled=!0,()=>{e.disabled=s}},[]),t.jsx(o,{})),y={title:"Introduction/Theme",component:p,decorators:[g],parameters:{layout:"padded",docs:{story:{inline:!1,height:"290px"},source:{code:h.replace("@components/index","@nlmk/ds-2.0"),language:"tsx"}}}},r={name:"Тема рабочего места"},f=["Settings"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Тема рабочего места'
}`,...r.parameters?.docs?.source}}};const w=Object.freeze(Object.defineProperty({__proto__:null,Settings:r,__namedExportsOrder:f,default:y},Symbol.toStringTag,{value:"Module"}));export{r as S,w as T};
