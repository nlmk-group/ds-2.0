import{j as o,S as l,x as d,aB as m,aC as B}from"./icons-CTa7H593.js";import{B as c}from"./index-CVctbyzX.js";import{a as f,i as x}from"./argsTypes-DyHTdEXv.js";import{r as u}from"./iframe-CKMXUIBj.js";import{B as y}from"./index-DinipDe0.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";const S="Button-module__wrapper___YXdo5",v="Button-module__actionGroup___jTRns",i={wrapper:S,actionGroup:v};function I(){const[t,e]=u.useState(!1);return o.jsx(c,{type:"button",variant:"secondary","aria-label":"В избранном","aria-pressed":t,iconButton:t?o.jsx(l,{}):o.jsx(d,{}),onClick:()=>e(a=>!a)})}const j=`import React, { useState } from 'react';

import { Button, IconStarFilled24, IconStarOutlined24 } from '@components/index';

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
`;function g(){const[t,e]=u.useState(0);return o.jsxs(y,{gap:8,flexWrap:"wrap",children:[o.jsx(c,{type:"button",startIcon:o.jsx(m,{}),endBadge:String(t),onClick:()=>e(a=>a+1),children:"Добавить"}),o.jsx(c,{type:"button",color:"ghost",variant:"secondary",startIcon:o.jsx(B,{}),disabled:t===0,onClick:()=>e(0),children:"Сбросить"})]})}const b=`import React, { useState } from 'react';

import { Box, Button, IconAddPlusOutlined24, IconReplayOutlined24 } from '@components/index';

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
`,N={title:"Components/Button/Stories",component:c,argTypes:f},r=t=>o.jsx(c,{type:"button",...t,"aria-label":t.iconButton?"Сохранить":void 0});r.decorators=[t=>o.jsx("div",{className:i.wrapper,children:o.jsx(t,{})})];r.storyName="Основная кнопка";r.args={children:"Сохранить"};r.parameters={jsx:{displayName:t=>Object.entries(x).find(([,e])=>e?.type===t.type)?.[0]||"Button"},docs:{source:{type:"dynamic",transform:t=>{const e=new Set(["Button",...Array.from(t.matchAll(/<(Icon\w+)/g),a=>a[1])]);return`import { ${Array.from(e).join(", ")} } from '@nlmk/ds-2.0';

export default () => (
  ${t}
);`}}}};const p=t=>({docs:{source:{code:t.replace("'@components/index'","'@nlmk/ds-2.0'")}},controls:{disable:!0}}),n=()=>o.jsx(I,{});n.storyName="Кнопка-иконка в избранном";n.parameters=p(j);const s=()=>o.jsx("div",{className:i.actionGroup,children:o.jsx(g,{})});s.storyName="Группа действий с иконками и счётчиком";s.parameters=p(b);const R=["ButtonDefault","IconButtons","ButtonsWithElements"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: IButtonProps): JSX.Element => <Button type="button" {...args} aria-label={args.iconButton ? 'Сохранить' : undefined} />`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => <FavoriteButton />",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => <div className={styles.actionGroup}>
    <SelectionButtons />
  </div>`,...s.parameters?.docs?.source}}};export{r as ButtonDefault,s as ButtonsWithElements,n as IconButtons,R as __namedExportsOrder,N as default};
