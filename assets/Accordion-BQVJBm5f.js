import{j as t}from"./icons-BVTK_0fk.js";import{u as f,M as u,U as A}from"./blocks-BVZXo54B.js";import{P as j,T as b,C as n}from"./Tests-6hm_MZZJ.js";import{b as E,E as v,a as g,A as c}from"./index-C4WtmCrI.js";import{r as I}from"./iframe-CWxoAwKP.js";import{s,H as k,E as r}from"./Header-BZNi_Na9.js";import{F as w}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as e}from"./index-3GPezEHN.js";import{a as h}from"./argsTypes-Ba2fXcNg.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const p="Accordion",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601",y=()=>{const[o,i]=I.useState(0),m=x=>o===x;return t.jsxs("div",{className:`${s.wrapper} ${s.subtlePreview}`,children:[t.jsx(k,{title:p,description:"Accordion группирует контент в раскрываемые секции и помогает экономить пространство интерфейса. Используйте компонент для независимых блоков информации, которые можно просматривать по требованию.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${p}`,figmaLink:d}),t.jsx("div",{className:s.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:m(0),onClick:()=>i(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>i(1)}),t.jsx(e.Tab,{label:"Тестирование",active:m(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый пример Accordion с раскрытием секции при загрузке.",code:`import { Accordion } from '@nlmk/ds-2.0';

const items = [
  {
    id: 1,
    title: 'Общая информация',
    content: 'Краткое описание процесса',
    initiallyExpanded: true
  },
  {
    id: 2,
    title: 'Требования',
    content: 'Перед началом смены мастер проверяет состояние линии и допуски бригады. Результаты проверки фиксируются в журнале. Если оборудование требует обслуживания, запуск откладывают до подтверждения от ремонтной службы.'
  },
  {
    id: 3,
    title: 'FAQ',
    content: 'Часто задаваемые вопросы'
  }
];

export default () => (
  <Accordion items={items} endIcon="arrow" />
)
              `}),t.jsx(r,{description:`Варианты размера Accordion: ${Object.values(E).join(" | ")}.`,code:`import { Accordion } from '@nlmk/ds-2.0';
import { Box } from '@nlmk/ds-2.0';

const items = [
  {
    id: 1,
    title: 'Панель с параметрами',
    content: 'Описание настроек',
    initiallyExpanded: true
  },
  {
    id: 2,
    title: 'Панель с логами',
    content: 'Техническая информация'
  },
  {
    id: 3,
    title: 'Панель с итогами',
    content: 'Итоговые данные'
  }
];

export default () => (
  <Box display="flex" flexDirection="column" gap={12} width="100%">
    <Accordion size="m" items={items} />
    <Accordion size="s" items={items} />
    <Accordion size="xs" items={items} />
  </Box>
)
              `}),t.jsx(r,{description:`Настройка иконок Accordion (${Object.values(v).join(" | ")}) через startIcon и endIcon.`,code:`import { Accordion } from '@nlmk/ds-2.0';
import { Box } from '@nlmk/ds-2.0';

const items = [
  {
    id: 1,
    title: 'Элемент со стрелкой слева',
    content: 'Базовый вариант иконки'
  },
  {
    id: 2,
    title: 'Элемент с плюсом слева',
    content: 'Альтернативный вариант'
  }
];

const itemsForEndIcon = [
  {
    id: 11,
    title: 'Элемент со стрелкой справа',
    content: 'Иконка в конце заголовка'
  },
  {
    id: 12,
    title: 'Элемент с плюсом справа',
    content: 'Иконка в конце заголовка'
  }
];

export default () => (
  <Box display="flex" flexDirection="column" gap={12} width="100%">
    <Accordion startIcon="arrow" items={items} />
    <Accordion startIcon="plus" items={items} />
    <Accordion startIcon={null} endIcon="arrow" items={itemsForEndIcon} />
    <Accordion startIcon={null} endIcon="plus" items={itemsForEndIcon} />
  </Box>
)
              `}),t.jsx(r,{description:`Варианты оформления ${Object.values(g).join(" | ")} и поведение в disabled.`,code:`import { Accordion } from '@nlmk/ds-2.0';
import { Box } from '@nlmk/ds-2.0';

const items = [
  {
    id: 1,
    title: 'Активный элемент',
    content: 'Контент доступен'
  },
  {
    id: 2,
    title: 'Локально заблокированный элемент',
    content: 'Этот пункт недоступен',
    disabled: true
  }
];

export default () => (
  <Box display="flex" flexDirection="column" gap={12} width="100%">
    <Accordion variant="default" items={items} />
    <Accordion variant="paper" items={items} />
    <Accordion variant="default" items={items} disabled />
    <Accordion variant="paper" items={items} disabled />
  </Box>
)
              `}),t.jsx(r,{description:"Одновременное раскрытие секций через multipleExpanded и стилизация через className.",code:`import { Accordion } from '@nlmk/ds-2.0';

const items = [
  {
    id: 1,
    title: 'Раздел A',
    content: 'Данные раздела A',
    initiallyExpanded: true
  },
  {
    id: 2,
    title: 'Раздел B',
    content: 'Данные раздела B',
    initiallyExpanded: true
  },
  {
    id: 3,
    title: 'Раздел C',
    content: 'Данные раздела C'
  }
];

export default () => (
  <Accordion
    items={items}
    multipleExpanded
    className="custom-accordion"
  />
)
              `}),t.jsx(j,{argsTypes:h})]}),o==1&&t.jsx(w,{url:d}),o==2&&t.jsx(b,{componentName:p})]})};function a(o){return n||l("ComponentReference",!1),n.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/Accordion/Info",component:c,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601"},jest:["Accordion.test.tsx"]}}),`
`,t.jsx(A,{children:t.jsx(n.Provider,{value:c,children:t.jsx(y,{})})})]})}function bo(o={}){const{wrapper:i}={...f(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(a,{...o})}):a()}function l(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{bo as default};
