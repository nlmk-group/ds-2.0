import{j as e}from"./icons-Bxu0fHTk.js";import{u as d,M as l,U as h}from"./blocks-BVi8fu1i.js";import{P as b,T as k,C as m}from"./Tests-B9Lz38xR.js";import{C as c}from"./index-CjsGZ7pW.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as p,H as C,E as r}from"./Header-B-iapbzz.js";import{F as f}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as u}from"./argsTypes-pjviAtnA.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-93353",g=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:p.wrapper,children:[e.jsx(C,{title:"Checkbox",description:"Checkbox используется для выбора одного или нескольких параметров в форме. Компонент поддерживает контролируемый режим, промежуточное состояние и цветовую индикацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Checkbox",figmaLink:s}),e.jsx("div",{className:p.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:150,description:"Базовый Checkbox в неконтролируемом режиме.",code:`import { Checkbox } from '@nlmk/ds-2.0';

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
`,e.jsx(h,{children:e.jsx(m.Provider,{value:c,children:e.jsx(g,{})})})]})}function pt(t={}){const{wrapper:o}={...d(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(n,{...t})}):n()}function a(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{pt as default};
