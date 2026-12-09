import{j as t}from"./icons-Bxu0fHTk.js";import{u as f,M as P,U as x}from"./blocks-BVi8fu1i.js";import{P as I,T as b,C as s}from"./Tests-B9Lz38xR.js";import{P as n}from"./index-zjGfe83f.js";import{r as j}from"./iframe-CnslZqWi.js";import{s as u,H as g,E as e}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{c as C}from"./colorsMapping-C6bFIk14.js";import{T as i}from"./index-COjEWgVk.js";import{a as v}from"./argsTypes-Dr94BTY4.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./index-CevFCcTG.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const m="PseudoInput",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321721",k=()=>{const[o,r]=j.useState(0),p=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(g,{title:m,description:"PseudoInput отображает данные в формате, визуально похожем на input, без режима редактирования. Компонент поддерживает размеры, цвет лейбла, суффикс, бейдж и адаптацию ширины.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${m}`,figmaLink:d}),t.jsx("div",{className:u.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:p(0),onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:p(2),onClick:()=>r(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое отображение значения в режиме только чтения.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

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
              `}),t.jsx(I,{argsTypes:v})]}),o==1&&t.jsx(h,{url:d}),o==2&&t.jsx(b,{componentName:m})]})};function l(o){return s||a("ComponentReference",!1),s.Provider||a("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(P,{title:"Components/PseudoInput/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321721"},jest:["PseudoInput.test.tsx"]}}),`
`,t.jsx(x,{children:t.jsx(s.Provider,{value:n,children:t.jsx(k,{})})})]})}function ao(o={}){const{wrapper:r}={...f(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(l,{...o})}):l()}function a(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ao as default};
