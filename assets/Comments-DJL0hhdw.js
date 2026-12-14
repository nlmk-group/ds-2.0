import{j as t}from"./icons-BBmS8kV3.js";import{u as d,M as l,U as C}from"./blocks-KjokNA_c.js";import{P as u,T as x,C as r}from"./Tests-nYmf37QA.js";import{C as i}from"./index-6duUNc0Z.js";import{r as f}from"./iframe-BKmc9y2H.js";import{s as n,H as h,E as s}from"./Header-Bnd9vDEc.js";import{F as b}from"./FigmaEmbed-BM6GO43p.js";import{T as m}from"./index-C5FkhLuA.js";import{a as A}from"./argsTypes-CCUWgEcW.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-CenDJBvR.js";import"./index-BOQvLtwE.js";import"./index-D41EM2V7.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./index-DvpFdfnw.js";import"./index-D0ZupASL.js";import"./index-BOaJBi47.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-xHVxbugd.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16343-15080",g=()=>{const[o,e]=f.useState(0);return t.jsxs("div",{className:n.wrapper,children:[t.jsx(h,{title:"Comments",description:"Comments отображает список комментариев с поддержкой вложенных ответов, редактирования, раскрытия веток, обновления списка и добавления новых комментариев.",codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Comments",figmaLink:p}),t.jsx("div",{className:n.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:o===0,onClick:()=>e(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:o===1,onClick:()=>e(1)}),t.jsx(m.Tab,{label:"Тестирование",active:o===2,onClick:()=>e(2)})]})}),o===0&&t.jsxs(t.Fragment,{children:[t.jsx(s,{minHeight:640,description:"Базовый пример Comments.",code:`import React from 'react';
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
`,t.jsx(C,{children:t.jsx(r.Provider,{value:i,children:t.jsx(g,{})})})]})}function lo(o={}){const{wrapper:e}={...d(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(a,{...o})}):a()}function c(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lo as default};
