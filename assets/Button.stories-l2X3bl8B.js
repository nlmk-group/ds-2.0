import{r as u,j as o}from"./iframe-BYykZ_dh.js";import{B as i}from"./index-jd3Bo4kP.js";import{a as l,i as m}from"./argsTypes-tNaiEAVB.js";import d from"./24-Aln309wj.js";import B from"./24-ewrcQluD.js";import{B as f}from"./index-B4qyLiO2.js";import x from"./24-DhRMoajy.js";import y from"./24-DW_APUpO.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C_40xzGa.js";import"./index-O0xc8eV4.js";import"./Button.module-WIfoePBn.js";import"./index-Dv27tii8.js";import"./16-BikqLctX.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-ClB2TfDX.js";import"./32-Tu-Jam7H.js";const S="Button-module__wrapper___YXdo5",v="Button-module__actionGroup___jTRns",c={wrapper:S,actionGroup:v};function I(){const[t,e]=u.useState(!1);return o.jsx(i,{type:"button",variant:"secondary","aria-label":"В избранном","aria-pressed":t,iconButton:t?o.jsx(d,{}):o.jsx(B,{}),onClick:()=>e(s=>!s)})}const j=`import React, { useState } from 'react';

import { Button, IconStarFilled24, IconStarOutlined24 } from './exampleComponents';

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);
  return (
    <Button
      type="button"
      variant="secondary"
      aria-label="В избранном"
      aria-pressed={favorite}
      iconButton={favorite ? <IconStarFilled24 /> : <IconStarOutlined24 />}
      onClick={() => setFavorite(previous => !previous)}
    />
  );
}
`;function g(){const[t,e]=u.useState(0);return o.jsxs(f,{gap:8,flexWrap:"wrap",children:[o.jsx(i,{type:"button",startIcon:o.jsx(x,{}),endBadge:String(t),onClick:()=>e(s=>s+1),children:"Добавить"}),o.jsx(i,{type:"button",color:"ghost",variant:"secondary",startIcon:o.jsx(y,{}),disabled:t===0,onClick:()=>e(0),children:"Сбросить"})]})}const b=`import React, { useState } from 'react';

import { Box, Button, IconAddPlusOutlined24, IconReplayOutlined24 } from './exampleComponents';

export default function SelectionButtons() {
  const [count, setCount] = useState(0);
  return (
    <Box gap={8} flexWrap="wrap">
      <Button
        type="button"
        startIcon={<IconAddPlusOutlined24 />}
        endBadge={String(count)}
        onClick={() => setCount(previous => previous + 1)}
      >
        Добавить
      </Button>
      <Button
        type="button"
        color="ghost"
        variant="secondary"
        startIcon={<IconReplayOutlined24 />}
        disabled={count === 0}
        onClick={() => setCount(0)}
      >
        Сбросить
      </Button>
    </Box>
  );
}
`,$={title:"Components/Button/Stories",component:i,argTypes:l},r=t=>o.jsx(i,{type:"button",...t,"aria-label":t.iconButton?"Сохранить":void 0});r.decorators=[t=>o.jsx("div",{className:c.wrapper,children:o.jsx(t,{})})];r.storyName="Основная кнопка";r.args={children:"Сохранить"};r.parameters={jsx:{displayName:t=>Object.entries(m).find(([,e])=>e?.type===t.type)?.[0]||"Button"},docs:{source:{type:"dynamic",transform:t=>{const e=new Set(["Button",...Array.from(t.matchAll(/<(Icon\w+)/g),s=>s[1])]);return`import { ${Array.from(e).join(", ")} } from '@nlmk/ds-2.0';

export default () => (
  ${t}
);`}}}};const p=t=>({docs:{source:{code:t.replace("'./exampleComponents'","'@nlmk/ds-2.0'")}},controls:{disable:!0}}),n=()=>o.jsx(I,{});n.storyName="Кнопка-иконка в избранном";n.parameters=p(j);const a=()=>o.jsx("div",{className:c.actionGroup,children:o.jsx(g,{})});a.storyName="Группа действий с иконками и счётчиком";a.parameters=p(b);const J=["ButtonDefault","IconButtons","ButtonsWithElements"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: IButtonProps): JSX.Element => <Button type="button" {...args} aria-label={args.iconButton ? 'Сохранить' : undefined} />`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => <FavoriteButton />",...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => <div className={styles.actionGroup}>
    <SelectionButtons />
  </div>`,...a.parameters?.docs?.source}}};export{r as ButtonDefault,a as ButtonsWithElements,n as IconButtons,J as __namedExportsOrder,$ as default};
