import{j as e}from"./icons-BBmS8kV3.js";import{u as d,M as l,U as h}from"./blocks-KjokNA_c.js";import{P as b,T as k,C as m}from"./Tests-nYmf37QA.js";import{C as c}from"./index-3Be1n6zf.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s as p,H as C,E as r}from"./Header-Bnd9vDEc.js";import{F as f}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import{a as u}from"./argsTypes-DoK7pWfb.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-93353",g=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:p.wrapper,children:[e.jsx(C,{title:"Checkbox",description:"Checkbox используется для выбора одного или нескольких параметров в форме. Компонент поддерживает контролируемый режим, промежуточное состояние и цветовую индикацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Checkbox",figmaLink:s}),e.jsx("div",{className:p.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:150,description:"Базовый Checkbox в неконтролируемом режиме.",code:`import { Checkbox } from '@nlmk/ds-2.0';

export default () => (
  <Checkbox onChange={() => console.log('Changed!')} />
)`}),e.jsx(r,{description:"Отмеченные флажки во всех четырёх цветах. Нажмите на флажок, чтобы снять отметку.",code:`import { Checkbox } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Checkbox label="Основной" defaultChecked />
    <Checkbox label="Ошибка" color="error" defaultChecked />
    <Checkbox label="Предупреждение" color="warning" defaultChecked />
    <Checkbox label="Успех" color="success" defaultChecked />
  </>
)`}),e.jsx(r,{description:"Сценарии checked, disabled и indeterminate с подписью label.",code:`import { Checkbox } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Checkbox label="Не выбран" />
    <Checkbox label="Выбран" defaultChecked />
    <Checkbox label="Недоступно" disabled />
    <Checkbox label="Частичный выбор" indeterminate />
    <Checkbox label="Частичный выбор недоступен" disabled indeterminate />
  </>
)`}),e.jsx(r,{description:"Промежуточное состояние parent-checkbox на основе дочерних элементов.",code:`import { useState } from 'react';
import { Checkbox } from '@nlmk/ds-2.0';

export default () => {
  const [checked, setChecked] = useState([true, false]);

  const handleChange1 = (event: { target: { checked: boolean } }) => {
    setChecked([event.target.checked, event.target.checked]);
  };

  const handleChange2 = (event: { target: { checked: boolean } }) => {
    setChecked([event.target.checked, checked[1]]);
  };

  const handleChange3 = (event: { target: { checked: boolean } }) => {
    setChecked([checked[0], event.target.checked]);
  };

  const isCheckedMultiple = checked[0] !== checked[1];

  return (
            <>
              <Checkbox
                label="Все цеха"
                checked={checked[0] && checked[1]}
                indeterminate={isCheckedMultiple}
                onChange={handleChange1}
              />
              <Checkbox
                label="Прокатный цех"
                checked={checked[0]}
                onChange={handleChange2}
              />
              <Checkbox
                label="Литейный цех"
                checked={checked[1]}
                onChange={handleChange3}
              />
    </>
)}`}),e.jsx(r,{description:"Кастомизация через colored, className и style.",code:`import { Checkbox } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Checkbox label="С цветовой индикацией" checked colored />
    <Checkbox
      label="Кастомный стиль"
      className="custom-checkbox"
      style={{ marginTop: 8 }}
    />
  </>
)`}),e.jsx(b,{argsTypes:u})]}),Number(t)==1&&e.jsx(f,{url:s}),Number(t)==2&&e.jsx(k,{componentName:"Checkbox"})]})};function n(t){return m||a("ComponentReference",!1),m.Provider||a("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Components/Checkbox/Info",component:c,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-93353"},jest:["Checkbox.test.tsx"]}}),`
`,e.jsx(h,{children:e.jsx(m.Provider,{value:c,children:e.jsx(g,{})})})]})}function at(t={}){const{wrapper:o}={...d(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function a(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{at as default};
