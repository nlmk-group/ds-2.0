import{j as t}from"./icons-Bxu0fHTk.js";import{u as c,M as d,U as l}from"./blocks-BVi8fu1i.js";import{P as B,T as x,C as i}from"./Tests-B9Lz38xR.js";import{B as p}from"./index-C8Dxwlvb.js";import{r as b}from"./iframe-CnslZqWi.js";import{s as m,H as y,E as n}from"./Header-B-iapbzz.js";import{F as f}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as e}from"./index-COjEWgVk.js";import{a as g}from"./argsTypes-BN17PGZJ.js";import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-Bm-2dDh0.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=117-712",v=()=>{const[o,r]=b.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(y,{title:"Button",description:"Button запускает пользовательское действие и поддерживает настройку внешнего вида через размер, цвет, вариант, иконки и бейджи. Компонент включает текстовый и icon-only режимы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Button",figmaLink:s}),t.jsx("div",{className:m.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{description:"Сравнение размеров кнопки.",code:`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button type="button">
      Подтвердить
    </Button>
    <Button type="button" size="s">
      Подтвердить
    </Button>
    <Button type="button" size="xs">
      Подтвердить
    </Button>
  </>
)`}),t.jsx(n,{minHeight:200,description:"Компактная кнопка с индикатором 16 px. Нажмите «Сохранить», чтобы увидеть состояние загрузки.",code:j}),t.jsx(n,{minHeight:500,description:"Цветовые схемы и варианты отображения кнопки.",code:`import { Button, Box } from '@nlmk/ds-2.0';

export default () => (
  <Box display="flex" flexDirection="column" gap={12}>
    <Box display="flex" gap={8}>
      <Button type="button" color="brand">Основная · сплошная</Button>
      <Button type="button" color="brand" variant="secondary">Основная · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="grey">Нейтральная · сплошная</Button>
      <Button type="button" color="grey" variant="secondary">Нейтральная · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="ghost">Прозрачная · сплошная</Button>
      <Button type="button" color="ghost" variant="secondary">Прозрачная · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="error">Ошибка · сплошная</Button>
      <Button type="button" color="error" variant="secondary">Ошибка · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="warning">Предупреждение · сплошная</Button>
      <Button type="button" color="warning" variant="secondary">Предупреждение · вторичная</Button>
    </Box>

    <Box display="flex" gap={8}>
      <Button type="button" color="success">Успех · сплошная</Button>
      <Button type="button" color="success" variant="secondary">Успех · вторичная</Button>
    </Box>
  </Box>
)`}),t.jsx(n,{description:"Кнопка с иконкой в начале и в конце текста.",code:`import { Button, IconArrowLeftOutlined24, IconArrowRightOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button
      type="button"
      startIcon={<IconArrowLeftOutlined24 />}
    >
      Назад
    </Button>
    <Button
      type="button"
      endIcon={<IconArrowRightOutlined24 />}
      variant="secondary"
    >
      Далее
    </Button>
  </>
)`}),t.jsx(n,{description:"Кнопка с бейджами в начале и в конце текста.",code:`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button type="button" startBadge={2}>
      Входящие
    </Button>
    <Button type="button" endBadge={12} variant="secondary">
      Уведомления
    </Button>
  </>
)`}),t.jsx(n,{description:"Режим iconButton для компактных действий.",code:`import { Button, IconDeleteBinOutlined24, IconArticleOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button
      type="button"
      iconButton={<IconArticleOutlined24 />}
      aria-label="Открыть"
    />
    <Button
      type="button"
      color="error"
      variant="secondary"
      iconButton={<IconDeleteBinOutlined24 />}
      aria-label="Удалить"
    />
  </>
)`}),t.jsx(n,{description:"Состояние disabled для блокировки действия.",code:`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Button type="button" disabled>
      Недоступно
    </Button>
    <Button type="button" variant="secondary" color="grey" disabled>
      Недоступно
    </Button>
  </>
)`}),t.jsx(n,{description:"Кастомизация кнопки через className и style.",code:`import { Button } from '@nlmk/ds-2.0';

export default () => (
  <Button
    type="button"
    className="custom-button"
    style={{ minWidth: 180 }}
  >
    Кастомная кнопка
  </Button>
)`}),t.jsx(B,{argsTypes:g})]}),Number(o)===1&&t.jsx(f,{url:s}),Number(o)===2&&t.jsx(x,{componentName:"Button"})]})};function a(o){return i||u("ComponentReference",!1),i.Provider||u("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(d,{title:"Components/Button/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=117-712"},jest:["Button.test.tsx"]}}),`
`,t.jsx(l,{children:t.jsx(i.Provider,{value:p,children:t.jsx(v,{})})})]})}function ao(o={}){const{wrapper:r}={...c(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function u(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ao as default};
