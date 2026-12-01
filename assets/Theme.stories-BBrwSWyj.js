import{j as t,r as i}from"./iframe-DD-KNQMR.js";import{B as d}from"./index-CHjqiUR3.js";import{B as u}from"./index-oSx86ezw.js";import{S as c}from"./index-TcmKbOr5.js";import{T as a}from"./index-wEUvWrkx.js";import{T as m}from"./types-CpBSVUgC.js";import{u as l}from"./useThemeSwitcher-bb_zjvto.js";function p(){const{theme:o,isSystem:e,toggleTheme:s,resetToSystem:n}=l(void 0,"local");return t.jsxs(d,{flexDirection:"column",alignItems:"flex-start",gap:16,maxWidth:520,p:20,background:"var(--background-default)",border:"1px solid var(--unique-divider)",borderRadius:8,children:[t.jsx(a,{variant:"Heading4",children:"Тема рабочего места"}),t.jsx(c,{label:"Тёмная тема",checked:o===m.DARK,onChange:s}),t.jsx(a,{"aria-live":"polite",children:e?"Тему задаёт устройство.":"Ваш выбор сохранён для следующих посещений."}),t.jsx(u,{type:"button",size:"s",variant:"secondary",disabled:e,onClick:n,children:"Вернуть системную тему"})]})}const h=`import React from 'react';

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
`,g=o=>(i.useLayoutEffect(()=>{const e=document.querySelector('link[href$="/dark-theme-storybook.css"]');if(!e)return;const s=e.disabled;return e.disabled=!0,()=>{e.disabled=s}},[]),t.jsx(o,{})),y={title:"Introduction/Theme",component:p,decorators:[g],parameters:{layout:"padded",docs:{story:{inline:!1,height:"290px"},source:{code:h.replace("@components/index","@nlmk/ds-2.0"),language:"tsx"}}}},r={name:"Тема рабочего места"},x=["Settings"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Тема рабочего места'
}`,...r.parameters?.docs?.source}}};const B=Object.freeze(Object.defineProperty({__proto__:null,Settings:r,__namedExportsOrder:x,default:y},Symbol.toStringTag,{value:"Module"}));export{r as S,B as T};
