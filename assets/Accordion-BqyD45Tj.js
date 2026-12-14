import{j as t}from"./icons-BBmS8kV3.js";import{u as f,M as u,U as A}from"./blocks-KjokNA_c.js";import{P as j,T as b,C as n}from"./Tests-nYmf37QA.js";import{b as E,E as v,a as g,A as p}from"./index-BV7irbLT.js";import{r as I}from"./iframe-BKmc9y2H.js";import{s,H as k,E as r}from"./Header-Bnd9vDEc.js";import{F as w}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as e}from"./index-C5FkhLuA.js";import{a as h}from"./argsTypes-BrMqbKcr.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const c="Accordion",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601",y=()=>{const[o,i]=I.useState(0),m=x=>o===x;return t.jsxs("div",{className:`${s.wrapper} ${s.subtlePreview}`,children:[t.jsx(k,{title:c,description:"Accordion группирует контент в раскрываемые секции и помогает экономить пространство интерфейса. Используйте компонент для независимых блоков информации, которые можно просматривать по требованию.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${c}`,figmaLink:d}),t.jsx("div",{className:s.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:m(0),onClick:()=>i(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>i(1)}),t.jsx(e.Tab,{label:"Тестирование",active:m(2),onClick:()=>i(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый пример Accordion с раскрытием секции при загрузке.",code:`import { Accordion } from '@nlmk/ds-2.0';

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
              `}),t.jsx(j,{argsTypes:h})]}),o==1&&t.jsx(w,{url:d}),o==2&&t.jsx(b,{componentName:c})]})};function a(o){return n||l("ComponentReference",!1),n.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/Accordion/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=451-9601"},jest:["Accordion.test.tsx"]}}),`
`,t.jsx(A,{children:t.jsx(n.Provider,{value:p,children:t.jsx(y,{})})})]})}function jo(o={}){const{wrapper:i}={...f(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(a,{...o})}):a()}function l(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{jo as default};
