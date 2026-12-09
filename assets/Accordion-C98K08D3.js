import{j as t}from"./icons-Bxu0fHTk.js";import{u as f,M as u,U as A}from"./blocks-BVi8fu1i.js";import{P as j,T as b,C as m}from"./Tests-B9Lz38xR.js";import{b as E,E as v,a as g,A as p}from"./index-BUUo-fUh.js";import{r as I}from"./iframe-CnslZqWi.js";import{s,H as k,E as r}from"./Header-B-iapbzz.js";import{F as w}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as e}from"./index-COjEWgVk.js";import{a as h}from"./argsTypes-CQyHr5sp.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const c="Accordion",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601",y=()=>{const[o,i]=I.useState(0),n=x=>o===x;return t.jsxs("div",{className:`${s.wrapper} ${s.subtlePreview}`,children:[t.jsx(k,{title:c,description:"Accordion группирует контент в раскрываемые секции и помогает экономить пространство интерфейса. Используйте компонент для независимых блоков информации, которые можно просматривать по требованию.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${c}`,figmaLink:d}),t.jsx("div",{className:s.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:n(0),onClick:()=>i(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:n(1),onClick:()=>i(1)}),t.jsx(e.Tab,{label:"Тестирование",active:n(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый пример Accordion с раскрытием секции при загрузке.",code:`import { Accordion } from '@nlmk/ds-2.0';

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
              `}),t.jsx(j,{argsTypes:h})]}),o==1&&t.jsx(w,{url:d}),o==2&&t.jsx(b,{componentName:c})]})};function a(o){return m||l("ComponentReference",!1),m.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/Accordion/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601"},jest:["Accordion.test.tsx"]}}),`
`,t.jsx(A,{children:t.jsx(m.Provider,{value:p,children:t.jsx(y,{})})})]})}function fo(o={}){const{wrapper:i}={...f(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(a,{...o})}):a()}function l(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{fo as default};
