import{j as t}from"./icons-CTa7H593.js";import{u as d,M as l,U as C}from"./blocks-BmaaZSto.js";import{P as u,T as x,C as r}from"./Tests-B3vUAEZ5.js";import{C as i}from"./index-CAwmN55I.js";import{r as f}from"./iframe-CKMXUIBj.js";import{s as n,H as h,E as s}from"./Header-DskoMHD-.js";import{F as b}from"./FigmaEmbed-DoTuYw3g.js";import{T as m}from"./index-CnWro7GK.js";import{a as A}from"./argsTypes-CCUWgEcW.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-i-vE4qY4.js";import"./index-DinipDe0.js";import"./index-Dx4Ckvy2.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./index-aYqxeRTP.js";import"./index-eeo-4Gmn.js";import"./index-B907due8.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-VsIT_ZLG.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16343-15080",g=()=>{const[o,e]=f.useState(0);return t.jsxs("div",{className:n.wrapper,children:[t.jsx(h,{title:"Comments",description:"Comments отображает список комментариев с поддержкой вложенных ответов, редактирования, раскрытия веток, обновления списка и добавления новых комментариев.",codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Comments",figmaLink:p}),t.jsx("div",{className:n.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:o===0,onClick:()=>e(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:o===1,onClick:()=>e(1)}),t.jsx(m.Tab,{label:"Тестирование",active:o===2,onClick:()=>e(2)})]})}),o===0&&t.jsxs(t.Fragment,{children:[t.jsx(s,{minHeight:640,description:"Базовый пример Comments.",code:`import React from 'react';
import { Box, Comments } from '@nlmk/ds-2.0';

const comments = [
  {
    id: '1',
    author: 'Петров Павел Павлович',
    content: 'Важно учитывать мнение всех заинтересованных сторон при принятии решений.',
    createdAt: '2024-11-12T00:00:00Z',
    replies: []
  }
];

const App = () => {
  return (
    <Box p={16} background="var(--steel-10)" borderRadius={8}>
      <Comments
        comments={comments}
        handleAddRootComment={() => {}}
        handleAddReply={() => {}}
      >
        <Comments.Item>
          <Comments.Header>
            <Comments.Author />
            <Comments.Meta />
          </Comments.Header>
          <Comments.Content />
          <Comments.Actions />
        </Comments.Item>
      </Comments>
    </Box>
  );
};

export default App;
`}),t.jsx(s,{minHeight:640,description:"Пример: длинная ветка комментариев с вложенными ответами, кастомными действиями и дополнительными элементами в шапке.",code:`import React from 'react';
import { Badge, Box, Comments } from '@nlmk/ds-2.0';

type CommentExtraData = {
  isClientAuthor: boolean;
  sourceSystem: 'crm' | 'portal';
};

const onReport = commentId => {
  console.log('report', commentId);
};

const comments = [
  {
    id: '1',
    author: 'Петров Павел Павлович',
    content:
      'Приятно, граждане, наблюдать, как активно развивающиеся страны третьего мира неоднозначны и будут объединены в целые кластеры себе подобных.',
    createdAt: '2024-11-12T00:00:00Z',
    builtInActions: {
      onEdit: () => {},
      onDelete: () => {}
    },
    customActions: [
      {
        value: 'report',
        label: 'Пожаловаться',
        onClick: onReport
      }
    ],
    commentLink: {
      label: 'Связанный документ',
      url: 'https://it.nlmk.com/ru/'
    },
    badge: {
      label: 'В работе',
      color: 'warning',
      variant: 'filled'
    },
    data: {
      isClientAuthor: true,
      sourceSystem: 'crm'
    },
    replies: [
      {
        id: '1-1',
        author: 'Иванов Иван Иванович',
        content: 'Согласен с вашим мнением. Действительно, современные тенденции требуют пересмотра подходов.',
        createdAt: '2024-11-12T01:00:00Z',
        builtInActions: {
          onEdit: () => {},
          onDelete: () => {}
        },
        data: {
          isClientAuthor: false,
          sourceSystem: 'portal'
        },
        replies: [
          {
            id: '1-1-1',
            author: 'Сидоров Сидор Сидорович',
            content: 'Полностью поддерживаю! Нужно учитывать все аспекты.',
            createdAt: '2024-11-12T02:00:00Z',
            builtInActions: {
              onEdit: () => {},
              onDelete: () => {}
            },
            data: {
              isClientAuthor: false,
              sourceSystem: 'portal'
            },
            replies: []
          }
        ]
      },
      {
        id: '1-2',
        author: 'Козлова Анна Петровна',
        content: 'Интересная точка зрения. Хотелось бы узнать больше деталей по этому вопросу.',
        createdAt: '2024-11-12T01:30:00Z',
        builtInActions: {
          onEdit: () => {},
          onDelete: () => {}
        },
        customActions: [
          {
            value: 'report',
            label: 'Пожаловаться',
            onClick: onReport
          }
        ],
        data: {
          isClientAuthor: true,
          sourceSystem: 'crm'
        },
        replies: []
      }
    ]
  }
];

const App = () => {
  return (
    <Box p={16} background="var(--steel-10)" borderRadius={8} width="100%">
      <Comments<CommentExtraData>
        comments={comments}
        handleAddRootComment={() => {}}
        handleAddReply={() => {}}
      >
        <Comments.Item>
          <Comments.Header>
            <Comments.Badge />

            <Comments.HeaderExtra<CommentExtraData>>
              {({ data }) => data?.isClientAuthor && <Badge>Клиент</Badge>}
            </Comments.HeaderExtra>

            <Comments.Author />
            <Comments.Meta />
          </Comments.Header>

          <Comments.Content />
          <Comments.Actions />
        </Comments.Item>
      </Comments>
    </Box>
  );
};

export default App;
`}),t.jsx(u,{argsTypes:A})]}),o===1&&t.jsx(b,{url:p}),o===2&&t.jsx(x,{componentName:"Comments"})]})};function a(o){return r||c("ComponentReference",!1),r.Provider||c("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/Comments/Info",component:i,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16343-15080"},jest:["Comments.test.tsx"]}}),`
`,t.jsx(C,{children:t.jsx(r.Provider,{value:i,children:t.jsx(g,{})})})]})}function Co(o={}){const{wrapper:e}={...d(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(a,{...o})}):a()}function c(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Co as default};
