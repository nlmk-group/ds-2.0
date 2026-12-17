import{j as t}from"./icons-CTa7H593.js";import{u as f,M as u,U as A}from"./blocks-BmaaZSto.js";import{P as j,T as b,C as n}from"./Tests-B3vUAEZ5.js";import{b as E,E as v,a as g,A as c}from"./index-BrS_5WaB.js";import{r as I}from"./iframe-CKMXUIBj.js";import{s,H as k,E as r}from"./Header-DskoMHD-.js";import{F as w}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as e}from"./index-CnWro7GK.js";import{a as h}from"./argsTypes-DzKckLkr.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const p="Accordion",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601",y=()=>{const[o,i]=I.useState(0),m=x=>o===x;return t.jsxs("div",{className:`${s.wrapper} ${s.subtlePreview}`,children:[t.jsx(k,{title:p,description:"Accordion группирует контент в раскрываемые секции и помогает экономить пространство интерфейса. Используйте компонент для независимых блоков информации, которые можно просматривать по требованию.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${p}`,figmaLink:d}),t.jsx("div",{className:s.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:m(0),onClick:()=>i(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>i(1)}),t.jsx(e.Tab,{label:"Тестирование",active:m(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый пример Accordion с раскрытием секции при загрузке.",code:`import { Accordion } from '@nlmk/ds-2.0';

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
