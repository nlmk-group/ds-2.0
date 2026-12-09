import{j as o,S as p,x as l,aB as d}from"./icons-Bxu0fHTk.js";import{B as u}from"./index-C8Dxwlvb.js";import{a as m,i as B}from"./argsTypes-BN17PGZJ.js";import{r as c}from"./iframe-CnslZqWi.js";import{B as f}from"./index-BdhlgwVE.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";const x="Button-module__wrapper___YXdo5",S={wrapper:x};function y(){const[t,e]=c.useState(!1);return o.jsx(u,{type:"button",variant:"secondary","aria-label":"В избранном","aria-pressed":t,iconButton:t?o.jsx(p,{}):o.jsx(l,{}),onClick:()=>e(a=>!a)})}const v=`import React, { useState } from 'react';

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
`;function b(){const[t,e]=c.useState(0);return o.jsxs(f,{gap:8,flexWrap:"wrap",children:[o.jsx(u,{type:"button",startIcon:o.jsx(d,{}),endBadge:String(t),onClick:()=>e(a=>a+1),children:"Добавить позицию"}),o.jsx(u,{type:"button",variant:"secondary",disabled:t===0,onClick:()=>e(0),children:"Сбросить"})]})}const j=`import React, { useState } from 'react';

import { Box, Button, IconAddPlusOutlined24 } from '@components/index';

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
        Добавить позицию
      </Button>
      <Button type="button" variant="secondary" disabled={count === 0} onClick={() => setCount(0)}>
        Сбросить
      </Button>
    </Box>
  );
}
`,_={title:"Components/Button/Stories",component:u,argTypes:m},r=t=>o.jsx(u,{type:"button",...t,"aria-label":t.iconButton?"Сохранить":void 0});r.decorators=[t=>o.jsx("div",{className:S.wrapper,children:o.jsx(t,{})})];r.storyName="Основная кнопка";r.args={children:"Сохранить"};r.parameters={jsx:{displayName:t=>Object.entries(B).find(([,e])=>e?.type===t.type)?.[0]||"Button"},docs:{source:{type:"dynamic",transform:t=>{const e=new Set(["Button",...Array.from(t.matchAll(/<(Icon\w+)/g),a=>a[1])]);return`import { ${Array.from(e).join(", ")} } from '@nlmk/ds-2.0';

export default () => (
  ${t}
);`}}}};const i=t=>({docs:{source:{code:t.replace("'@components/index'","'@nlmk/ds-2.0'")}},controls:{disable:!0}}),n=()=>o.jsx(y,{});n.storyName="Кнопка-иконка в избранном";n.parameters=i(v);const s=()=>o.jsx(b,{});s.storyName="Действие с иконкой и счётчиком";s.parameters=i(j);const E=["ButtonDefault","IconButtons","ButtonsWithElements"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: IButtonProps): JSX.Element => <Button type="button" {...args} aria-label={args.iconButton ? 'Сохранить' : undefined} />`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => <FavoriteButton />",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"() => <SelectionButtons />",...s.parameters?.docs?.source}}};export{r as ButtonDefault,s as ButtonsWithElements,n as IconButtons,E as __namedExportsOrder,_ as default};
