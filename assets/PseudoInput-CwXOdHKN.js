import{j as t}from"./icons-BVTK_0fk.js";import{u as f,M as P,U as x}from"./blocks-BVZXo54B.js";import{P as I,T as b,C as m}from"./Tests-6hm_MZZJ.js";import{P as n}from"./index-srW8AnuV.js";import{r as j}from"./iframe-CWxoAwKP.js";import{s as u,H as g,E as e}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{c as C}from"./colorsMapping-C6bFIk14.js";import{T as i}from"./index-3GPezEHN.js";import{a as v}from"./argsTypes-Bia12oIv.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./index-iVOMVOaX.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="PseudoInput",d="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321721",k=()=>{const[o,r]=j.useState(0),p=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(g,{title:s,description:"PseudoInput отображает данные в формате, визуально похожем на input, без режима редактирования. Компонент поддерживает размеры, цвет лейбла, суффикс, бейдж и адаптацию ширины.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:d}),t.jsx("div",{className:u.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:p(0),onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:p(1),onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:p(2),onClick:()=>r(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое отображение значения в режиме только чтения.",code:`import { PseudoInput } from '@nlmk/ds-2.0';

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
