import{j as t}from"./icons-BBmS8kV3.js";import{u as f,M as P,U as x}from"./blocks-KjokNA_c.js";import{P as I,T as b,C as m}from"./Tests-nYmf37QA.js";import{P as n}from"./index-DvpFdfnw.js";import{r as j}from"./iframe-BKmc9y2H.js";import{s as u,H as g,E as e}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{c as C}from"./colorsMapping-C6bFIk14.js";import{T as i}from"./index-C5FkhLuA.js";import{a as v}from"./argsTypes-CBSw04Hp.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./index-D41EM2V7.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="PseudoInput",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321721",k=()=>{const[o,r]=j.useState(0),p=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(g,{title:s,description:"PseudoInput отображает данные в формате, визуально похожем на input, без режима редактирования. Компонент поддерживает размеры, цвет лейбла, суффикс, бейдж и адаптацию ширины.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:u.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:p(0),onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:p(2),onClick:()=>r(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое отображение значения в режиме только чтения.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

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
`,t.jsx(x,{children:t.jsx(m.Provider,{value:n,children:t.jsx(k,{})})})]})}function Po(o={}){const{wrapper:r}={...f(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(l,{...o})}):l()}function a(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Po as default};
