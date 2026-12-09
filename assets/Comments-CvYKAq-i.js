import{j as t}from"./icons-Bxu0fHTk.js";import{u as d,M as l,U as C}from"./blocks-BVi8fu1i.js";import{P as u,T as x,C as r}from"./Tests-B9Lz38xR.js";import{C as i}from"./index-D_V5QzZ5.js";import{r as f}from"./iframe-CnslZqWi.js";import{s as n,H as h,E as s}from"./Header-B-iapbzz.js";import{F as b}from"./FigmaEmbed-BAq65vY8.js";import{T as m}from"./index-COjEWgVk.js";import{a as A}from"./argsTypes-CCUWgEcW.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DubFjo0A.js";import"./index-BdhlgwVE.js";import"./index-CevFCcTG.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-zjGfe83f.js";import"./index-BQCSixn0.js";import"./index-CnPuLgkO.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-reEX8fEG.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16343-15080",g=()=>{const[o,e]=f.useState(0);return t.jsxs("div",{className:n.wrapper,children:[t.jsx(h,{title:"Comments",description:"Comments отображает список комментариев с поддержкой вложенных ответов, редактирования, раскрытия веток, обновления списка и добавления новых комментариев.",codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Comments",figmaLink:p}),t.jsx("div",{className:n.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:o===0,onClick:()=>e(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:o===1,onClick:()=>e(1)}),t.jsx(m.Tab,{label:"Тестирование",active:o===2,onClick:()=>e(2)})]})}),o===0&&t.jsxs(t.Fragment,{children:[t.jsx(s,{minHeight:640,description:"Базовый пример Comments.",code:`import React from 'react';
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
`,t.jsx(C,{children:t.jsx(r.Provider,{value:i,children:t.jsx(g,{})})})]})}function po(o={}){const{wrapper:e}={...d(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(a,{...o})}):a()}function c(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{po as default};
