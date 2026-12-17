import{j as t}from"./icons-BVTK_0fk.js";import{u as c,M as d,U as l}from"./blocks-BVZXo54B.js";import{P as B,T as x,C as i}from"./Tests-6hm_MZZJ.js";import{B as p}from"./index-CGnD2UQj.js";import{r as b}from"./iframe-CWxoAwKP.js";import{s as m,H as y,E as n}from"./Header-BZNi_Na9.js";import{F as f}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as e}from"./index-3GPezEHN.js";import{a as g}from"./argsTypes-0BV-acy8.js";import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-BgY4PkTG.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=117-712",v=()=>{const[o,r]=b.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(y,{title:"Button",description:"Button запускает пользовательское действие и поддерживает настройку внешнего вида через размер, цвет, вариант, иконки и бейджи. Компонент включает текстовый и icon-only режимы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Button",figmaLink:s}),t.jsx("div",{className:m.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{description:"Сравнение размеров кнопки.",code:`import { Button } from '@nlmk/ds-2.0';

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
