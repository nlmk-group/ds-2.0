import{j as t}from"./icons-BVTK_0fk.js";import{u as d,M as l,U as C}from"./blocks-BVZXo54B.js";import{P as u,T as x,C as r}from"./Tests-6hm_MZZJ.js";import{C as i}from"./index-BBdfzI3G.js";import{r as f}from"./iframe-CWxoAwKP.js";import{s as n,H as h,E as s}from"./Header-BZNi_Na9.js";import{F as b}from"./FigmaEmbed-CYXHmJoM.js";import{T as m}from"./index-3GPezEHN.js";import{a as A}from"./argsTypes-CCUWgEcW.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-DDu47UJp.js";import"./index-Cw4DtkDV.js";import"./index-iVOMVOaX.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-srW8AnuV.js";import"./index-NRcsKAfL.js";import"./index-C6CLn-qN.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-D395StUB.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=16343-15080",g=()=>{const[o,e]=f.useState(0);return t.jsxs("div",{className:n.wrapper,children:[t.jsx(h,{title:"Comments",description:"Comments отображает список комментариев с поддержкой вложенных ответов, редактирования, раскрытия веток, обновления списка и добавления новых комментариев.",codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Comments",figmaLink:p}),t.jsx("div",{className:n.tabs,children:t.jsxs(m,{children:[t.jsx(m.Tab,{label:"Разработчику",active:o===0,onClick:()=>e(0)}),t.jsx(m.Tab,{label:"Дизайнеру",active:o===1,onClick:()=>e(1)}),t.jsx(m.Tab,{label:"Тестирование",active:o===2,onClick:()=>e(2)})]})}),o===0&&t.jsxs(t.Fragment,{children:[t.jsx(s,{minHeight:640,description:"Базовый пример Comments.",code:`import React from 'react';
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
