import{r as u,j as o}from"./iframe-Ck4Gbl0L.js";import{B as i}from"./index-HRl3pzl6.js";import{a as l,i as m}from"./argsTypes-DBRNaTPm.js";import d from"./24-DQX7EHZY.js";import B from"./24-UG8KiKU8.js";import{B as f}from"./index-t2bI77_m.js";import x from"./24-BLc1cGHP.js";import y from"./24-wWsMwzC3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B_kLj5F2.js";import"./index-AbuWGOmL.js";import"./16-B2yD1nvp.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-DB30eFyM.js";import"./32-CQ0K1Rwr.js";const S="Button-module__wrapper___YXdo5",v="Button-module__actionGroup___jTRns",c={wrapper:S,actionGroup:v};function I(){const[t,e]=u.useState(!1);return o.jsx(i,{type:"button",variant:"secondary","aria-label":"В избранном","aria-pressed":t,iconButton:t?o.jsx(d,{}):o.jsx(B,{}),onClick:()=>e(s=>!s)})}const j=`import React, { useState } from 'react';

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
`,T={title:"Components/Button/Stories",component:i,argTypes:l},r=t=>o.jsx(i,{type:"button",...t,"aria-label":t.iconButton?"Сохранить":void 0});r.decorators=[t=>o.jsx("div",{className:c.wrapper,children:o.jsx(t,{})})];r.storyName="Основная кнопка";r.args={children:"Сохранить"};r.parameters={jsx:{displayName:t=>Object.entries(m).find(([,e])=>e?.type===t.type)?.[0]||"Button"},docs:{source:{type:"dynamic",transform:t=>{const e=new Set(["Button",...Array.from(t.matchAll(/<(Icon\w+)/g),s=>s[1])]);return`import { ${Array.from(e).join(", ")} } from '@nlmk/ds-2.0';

export default () => (
  ${t}
);`}}}};const p=t=>({docs:{source:{code:t.replace("'./exampleComponents'","'@nlmk/ds-2.0'")}},controls:{disable:!0}}),n=()=>o.jsx(I,{});n.storyName="Кнопка-иконка в избранном";n.parameters=p(j);const a=()=>o.jsx("div",{className:c.actionGroup,children:o.jsx(g,{})});a.storyName="Группа действий с иконками и счётчиком";a.parameters=p(b);const X=["ButtonDefault","IconButtons","ButtonsWithElements"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: IButtonProps): JSX.Element => <Button type="button" {...args} aria-label={args.iconButton ? 'Сохранить' : undefined} />`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => <FavoriteButton />",...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => <div className={styles.actionGroup}>
    <SelectionButtons />
  </div>`,...a.parameters?.docs?.source}}};export{r as ButtonDefault,a as ButtonsWithElements,n as IconButtons,X as __namedExportsOrder,T as default};
