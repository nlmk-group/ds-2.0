import{j as r,r as d}from"./iframe-C6o54-al.js";import"./index-OXxp8_ry.js";import{B as a}from"./index-9JwVWYRz.js";import{C as s}from"./index-B_Q78yJl.js";import"./index-xOuBM5Az.js";import"./index-CnITh6yk.js";import{T as e}from"./index-CzrJcCSQ.js";import{T as u,e as m,f as l,h as x}from"./blocks-BPG3pcPX.js";import{a as g}from"./argsTypes-lXktWKbq.js";import{B as y}from"./index-hzsFB6kn.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./sizesMapping-D8QavrGc.js";import"./index-D-D7MA8s.js";function h(){return r.jsx(a,{flexWrap:"wrap",alignItems:"flex-start",justifyContent:"center",gap:24,children:["vertical","horizontal"].map(n=>r.jsxs(a,{flexDirection:"column",alignItems:"stretch",gap:8,maxWidth:"100%",children:[r.jsx(e,{variant:"Caption",children:n==="vertical"?"Вертикальная · полоса сверху":"Горизонтальная · полоса слева"}),r.jsxs(s,{orientation:n,indicatorStatus:"info",indicatorSize:"m",children:[r.jsxs(a,{flexDirection:"column",gap:4,children:[r.jsx(e,{variant:"Heading4",children:"Линия резки № 3"}),r.jsx(e,{children:"План на смену"})]}),r.jsx(e,{variant:"Heading3",children:"48 т"})]})]},n))})}const f=`import React from 'react';

import { Box, Card, Typography } from '@components/index';

export default function CardOrientationExample() {
  return (
    <Box flexWrap="wrap" alignItems="flex-start" justifyContent="center" gap={24}>
      {(['vertical', 'horizontal'] as const).map(orientation => (
        <Box key={orientation} flexDirection="column" alignItems="stretch" gap={8} maxWidth="100%">
          <Typography variant="Caption">
            {orientation === 'vertical' ? 'Вертикальная · полоса сверху' : 'Горизонтальная · полоса слева'}
          </Typography>
          <Card orientation={orientation} indicatorStatus="info" indicatorSize="m">
            <Box flexDirection="column" gap={4}>
              <Typography variant="Heading4">Линия резки № 3</Typography>
              <Typography>План на смену</Typography>
            </Box>
            <Typography variant="Heading3">48 т</Typography>
          </Card>
        </Box>
      ))}
    </Box>
  );
}
`;function C(){const[n,c]=d.useState(!1);return r.jsxs(s,{orientation:"horizontal",indicatorStatus:n?"info":"warning",indicatorSize:n?"s":"l",children:[r.jsxs(a,{flexDirection:"column",gap:8,children:[r.jsx(e,{variant:"Caption",children:"Заявка ТО-214"}),r.jsx(e,{variant:"Heading4",children:"Замена датчика давления"}),r.jsx(e,{role:"status",children:n?"В работе":"Ожидает исполнителя"})]}),r.jsx(a,{alignItems:"center",children:r.jsx(y,{type:"button",variant:n?"secondary":"primary",onClick:()=>c(p=>!p),children:n?"Вернуть в очередь":"Взять в работу"})})]})}const T=`import React, { useState } from 'react';

import { Box, Button, Card, Typography } from '@components/index';

export default function MaintenanceRequest() {
  const [inProgress, setInProgress] = useState(false);

  return (
    <Card
      orientation="horizontal"
      indicatorStatus={inProgress ? 'info' : 'warning'}
      indicatorSize={inProgress ? 's' : 'l'}
    >
      <Box flexDirection="column" gap={8}>
        <Typography variant="Caption">Заявка ТО-214</Typography>
        <Typography variant="Heading4">Замена датчика давления</Typography>
        <Typography role="status">{inProgress ? 'В работе' : 'Ожидает исполнителя'}</Typography>
      </Box>
      <Box alignItems="center">
        <Button
          type="button"
          variant={inProgress ? 'secondary' : 'primary'}
          onClick={() => setInProgress(current => !current)}
        >
          {inProgress ? 'Вернуть в очередь' : 'Взять в работу'}
        </Button>
      </Box>
    </Card>
  );
}
`,j="Карточка операции",S="Сравнение ориентаций",B="Заявка на обслуживание",W={title:"Components/Card/Stories",component:s,argTypes:g,parameters:{layout:"padded",docs:{page:()=>r.jsxs(r.Fragment,{children:[r.jsx(u,{}),r.jsx(m,{}),r.jsx(l,{}),r.jsx(x,{title:"Примеры",includePrimary:!1})]})}},decorators:[n=>r.jsx(a,{p:16,justifyContent:"center",background:"var(--unique-background)",borderRadius:8,children:r.jsx(n,{})})]},t={name:j,args:{orientation:"vertical",indicatorStatus:"info",indicatorSize:"m",children:"Контроль толщины листа"},render:({children:n,...c})=>r.jsxs(s,{...c,children:[r.jsx(e,{variant:"Caption",children:"Операция № 14 · Участок проката"}),r.jsx(e,{variant:"Heading4",children:n})]}),parameters:{docs:{source:{type:"dynamic",transform:n=>n.trimStart().startsWith("import ")?n:`import { Card, Typography } from '@nlmk/ds-2.0';

export default () => (
${n.replace(/^/gm,"  ")}
);`}}}},o={name:B,render:()=>r.jsx(C,{}),parameters:{controls:{disable:!0},docs:{source:{code:T.replace("@components/index","@nlmk/ds-2.0")}}}},i={name:S,render:()=>r.jsx(h,{}),parameters:{controls:{disable:!0},docs:{source:{code:f.replace("@components/index","@nlmk/ds-2.0")}}}},w=["CardDefault","CardVariant","CardOrientation"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: DEFAULT_CARD,
  args: {
    orientation: 'vertical',
    indicatorStatus: 'info',
    indicatorSize: 'm',
    children: 'Контроль толщины листа'
  },
  render: ({
    children,
    ...props
  }) => <Card {...props}>
      <Typography variant="Caption">Операция № 14 · Участок проката</Typography>
      <Typography variant="Heading4">{children}</Typography>
    </Card>,
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (jsx: string) => jsx.trimStart().startsWith('import ') ? jsx : \`import { Card, Typography } from '@nlmk/ds-2.0';\\n\\nexport default () => (\\n\${jsx.replace(/^/gm, '  ')}\\n);\`
      }
    }
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: CARD_VARIANT,
  render: () => <MaintenanceRequest />,
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      source: {
        code: requestSource.replace('@components/index', '@nlmk/ds-2.0')
      }
    }
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: CARD_ORIENTATION,
  render: () => <CardOrientationExample />,
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      source: {
        code: orientationSource.replace('@components/index', '@nlmk/ds-2.0')
      }
    }
  }
}`,...i.parameters?.docs?.source}}};export{t as CardDefault,i as CardOrientation,o as CardVariant,w as __namedExportsOrder,W as default};
