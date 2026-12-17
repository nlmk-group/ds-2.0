import{j as t}from"./icons-CTa7H593.js";import{u as f,M as P,U as x}from"./blocks-BmaaZSto.js";import{P as I,T as b,C as m}from"./Tests-B3vUAEZ5.js";import{P as n}from"./index-aYqxeRTP.js";import{r as j}from"./iframe-CKMXUIBj.js";import{s as u,H as g,E as e}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{c as C}from"./colorsMapping-C6bFIk14.js";import{T as i}from"./index-CnWro7GK.js";import{a as v}from"./argsTypes-Cq15SrOr.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./index-Dx4Ckvy2.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="PseudoInput",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321721",k=()=>{const[o,r]=j.useState(0),p=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(g,{title:s,description:"PseudoInput отображает данные в формате, визуально похожем на input, без режима редактирования. Компонент поддерживает размеры, цвет лейбла, суффикс, бейдж и адаптацию ширины.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:u.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:p(0),onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:p(2),onClick:()=>r(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое отображение значения в режиме только чтения.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

export default () => (
  <PseudoInput label="Наименование">
    PseudoInput
  </PseudoInput>
)
              `}),t.jsx(e,{description:"Сравнение доступных размеров компонента.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

export default () => (
  <>
  <PseudoInput label="Наименование" size="m">
    PseudoInput
  </PseudoInput>
  <PseudoInput label="Наименование" size="s">
    PseudoInput
  </PseudoInput>
  </>
)
              `}),t.jsx(e,{description:`Различные состояния PseudoInput. В компонент можно передать проп labelColor со значениями: ${Object.values(C).join(" | ")} для отображения состояний компонента`,code:`import { PseudoInput } from '@nlmk/ds-2.0';

export default () => (
  <>
  <PseudoInput label="Наименование" labelColor="error">
    PseudoInput
  </PseudoInput>
  <PseudoInput label="Наименование" labelColor="warning">
    PseudoInput
  </PseudoInput>
  <PseudoInput label="Наименование" labelColor="success">
    PseudoInput
  </PseudoInput>
  </>
)
              `}),t.jsx(e,{description:"Добавление суффикса справа от значения.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

export default () => (
  <PseudoInput label="Сумма" suffix="₽">
    125 000
  </PseudoInput>
)
              `}),t.jsx(e,{description:"Отображение бейджа рядом со значением.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

export default () => (
  <PseudoInput label="Статус" badgeChildren="NEW" color="error">
    Новый документ
  </PseudoInput>
)
              `}),t.jsx(e,{description:"Растяжение компонента на всю доступную ширину через fullWidth.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 420px)' }}>
    <PseudoInput label="Комментарий" fullWidth>
      Значение псевдо-поля на всю ширину контейнера
    </PseudoInput>
  </div>
)
              `}),t.jsx(I,{argsTypes:v})]}),o==1&&t.jsx(h,{url:d}),o==2&&t.jsx(b,{componentName:s})]})};function l(o){return m||a("ComponentReference",!1),m.Provider||a("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(P,{title:"Components/PseudoInput/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321721"},jest:["PseudoInput.test.tsx"]}}),`
`,t.jsx(x,{children:t.jsx(m.Provider,{value:n,children:t.jsx(k,{})})})]})}function xo(o={}){const{wrapper:r}={...f(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(l,{...o})}):l()}function a(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xo as default};
