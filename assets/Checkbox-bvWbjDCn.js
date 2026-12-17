import{j as e}from"./icons-CTa7H593.js";import{u as d,M as l,U as h}from"./blocks-BmaaZSto.js";import{P as b,T as k,C as m}from"./Tests-B3vUAEZ5.js";import{C as c}from"./index-BvzkzXzb.js";import{r as x}from"./iframe-CKMXUIBj.js";import{s as p,H as C,E as r}from"./Header-DskoMHD-.js";import{F as f}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as u}from"./argsTypes-Do7AKMOg.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-93353",g=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:p.wrapper,children:[e.jsx(C,{title:"Checkbox",description:"Checkbox используется для выбора одного или нескольких параметров в форме. Компонент поддерживает контролируемый режим, промежуточное состояние и цветовую индикацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Checkbox",figmaLink:s}),e.jsx("div",{className:p.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:150,description:"Базовый Checkbox в неконтролируемом режиме.",code:`import { Checkbox } from '@nlmk/ds-2.0';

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
`,e.jsx(h,{children:e.jsx(m.Provider,{value:c,children:e.jsx(g,{})})})]})}function dt(t={}){const{wrapper:o}={...d(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function a(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{dt as default};
