import{j as e}from"./icons-BVTK_0fk.js";import{u as d,M as l,U as h}from"./blocks-BVZXo54B.js";import{P as b,T as k,C as m}from"./Tests-6hm_MZZJ.js";import{C as c}from"./index-CTM0uotH.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s as p,H as C,E as r}from"./Header-BZNi_Na9.js";import{F as f}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as u}from"./argsTypes-DL8YKXju.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-93353",g=()=>{const[t,o]=x.useState(0);return e.jsxs("div",{className:p.wrapper,children:[e.jsx(C,{title:"Checkbox",description:"Checkbox используется для выбора одного или нескольких параметров в форме. Компонент поддерживает контролируемый режим, промежуточное состояние и цветовую индикацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Checkbox",figmaLink:s}),e.jsx("div",{className:p.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{minHeight:150,description:"Базовый Checkbox в неконтролируемом режиме.",code:`import { Checkbox } from '@nlmk/ds-2.0';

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
