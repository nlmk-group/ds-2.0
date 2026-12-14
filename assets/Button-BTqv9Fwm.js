import{j as t}from"./icons-BBmS8kV3.js";import{u as c,M as d,U as l}from"./blocks-KjokNA_c.js";import{P as B,T as x,C as i}from"./Tests-nYmf37QA.js";import{B as p}from"./index-DyPDRlVi.js";import{r as b}from"./iframe-BKmc9y2H.js";import{s as m,H as y,E as n}from"./Header-Bnd9vDEc.js";import{F as f}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as e}from"./index-C5FkhLuA.js";import{a as g}from"./argsTypes-BZd36E7e.js";import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-BY-F36Sb.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=117-712",v=()=>{const[o,r]=b.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(y,{title:"Button",description:"Button запускает пользовательское действие и поддерживает настройку внешнего вида через размер, цвет, вариант, иконки и бейджи. Компонент включает текстовый и icon-only режимы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Button",figmaLink:s}),t.jsx("div",{className:m.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{description:"Сравнение размеров кнопки.",code:`import { Button } from '@nlmk/ds-2.0';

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
`,t.jsx(l,{children:t.jsx(i.Provider,{value:p,children:t.jsx(v,{})})})]})}function lo(o={}){const{wrapper:r}={...c(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function u(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lo as default};
