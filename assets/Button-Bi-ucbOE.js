import{j as t}from"./icons-CTa7H593.js";import{u as c,M as d,U as l}from"./blocks-BmaaZSto.js";import{P as B,T as x,C as i}from"./Tests-B3vUAEZ5.js";import{B as p}from"./index-CVctbyzX.js";import{r as b}from"./iframe-CKMXUIBj.js";import{s as m,H as y,E as n}from"./Header-DskoMHD-.js";import{F as f}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as e}from"./index-CnWro7GK.js";import{a as g}from"./argsTypes-DyHTdEXv.js";import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-DWyzNi2H.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=117-712",v=()=>{const[o,r]=b.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(y,{title:"Button",description:"Button запускает пользовательское действие и поддерживает настройку внешнего вида через размер, цвет, вариант, иконки и бейджи. Компонент включает текстовый и icon-only режимы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Button",figmaLink:s}),t.jsx("div",{className:m.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{description:"Сравнение размеров кнопки.",code:`import { Button } from '@nlmk/ds-2.0';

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
`,t.jsx(l,{children:t.jsx(i.Provider,{value:p,children:t.jsx(v,{})})})]})}function Bo(o={}){const{wrapper:r}={...c(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function u(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Bo as default};
