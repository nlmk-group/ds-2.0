import{r as u,j as o}from"./iframe-CMF5WH3_.js";import{B as i}from"./index-Dop33Xcm.js";import{a as p,i as m}from"./argsTypes-COrSAJFx.js";import l from"./24-Cv8dtcql.js";import d from"./24-Bk92VYWV.js";import{B}from"./index-BLYXn6l0.js";import f from"./24-B63ZYJpr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-_dnMhL5v.js";import"./index-CSB2-KLR.js";import"./index-BRPXCT15.js";import"./16-Bb4PHR7d.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-DBIYOaNG.js";import"./32-iZXlb8Mx.js";const x="Button-module__wrapper___YXdo5",y={wrapper:x};function S(){const[t,e]=u.useState(!1);return o.jsx(i,{type:"button",variant:"secondary","aria-label":"В избранном","aria-pressed":t,iconButton:t?o.jsx(l,{}):o.jsx(d,{}),onClick:()=>e(a=>!a)})}const v=`import React, { useState } from 'react';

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
`;function b(){const[t,e]=u.useState(0);return o.jsxs(B,{gap:8,flexWrap:"wrap",children:[o.jsx(i,{type:"button",startIcon:o.jsx(f,{}),endBadge:String(t),onClick:()=>e(a=>a+1),children:"Добавить позицию"}),o.jsx(i,{type:"button",variant:"secondary",disabled:t===0,onClick:()=>e(0),children:"Сбросить"})]})}const j=`import React, { useState } from 'react';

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
`,R={title:"Components/Button/Stories",component:i,argTypes:p},r=t=>o.jsx(i,{type:"button",...t,"aria-label":t.iconButton?"Сохранить":void 0});r.decorators=[t=>o.jsx("div",{className:y.wrapper,children:o.jsx(t,{})})];r.storyName="Основная кнопка";r.args={children:"Сохранить"};r.parameters={jsx:{displayName:t=>Object.entries(m).find(([,e])=>e?.type===t.type)?.[0]||"Button"},docs:{source:{type:"dynamic",transform:t=>{const e=new Set(["Button",...Array.from(t.matchAll(/<(Icon\w+)/g),a=>a[1])]);return`import { ${Array.from(e).join(", ")} } from '@nlmk/ds-2.0';

export default () => (
  ${t}
);`}}}};const c=t=>({docs:{source:{code:t.replace("'@components/index'","'@nlmk/ds-2.0'")}},controls:{disable:!0}}),n=()=>o.jsx(S,{});n.storyName="Кнопка-иконка в избранном";n.parameters=c(v);const s=()=>o.jsx(b,{});s.storyName="Действие с иконкой и счётчиком";s.parameters=c(j);const T=["ButtonDefault","IconButtons","ButtonsWithElements"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: IButtonProps): JSX.Element => <Button type="button" {...args} aria-label={args.iconButton ? 'Сохранить' : undefined} />`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"() => <FavoriteButton />",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"() => <SelectionButtons />",...s.parameters?.docs?.source}}};export{r as ButtonDefault,s as ButtonsWithElements,n as IconButtons,T as __namedExportsOrder,R as default};
