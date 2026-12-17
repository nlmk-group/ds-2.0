import{j as t}from"./icons-BVTK_0fk.js";import{u,M as l,U as d}from"./blocks-BVZXo54B.js";import{P as S,T as f,C as m}from"./Tests-6hm_MZZJ.js";import{S as s}from"./index-B8kSBxxd.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s as p,H as C,E as i}from"./Header-BZNi_Na9.js";import{F as j}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as e}from"./index-3GPezEHN.js";import{a as b}from"./argsTypes-BbIOkVes.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-stI1vMI5.js";import"./IconFrame-CzrjDn7i.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469",g=()=>{const[o,r]=x.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(C,{title:"Status",description:"Status используется для отображения текущего состояния объекта и поддерживает цвет, заливку, размер и пользовательскую иконку.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Status",figmaLink:n}),t.jsx("div",{className:p.tabs,children:t.jsxs(e,{children:[t.jsx(e.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(e.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(e.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{minHeight:150,description:"Базовое отображение статуса.",code:`import { Status } from '@nlmk/ds-2.0';

export default () => (
  <Status icon="IconCloudDoneOutlined24">Опубликован</Status>
)`}),t.jsx(i,{description:"Цветовые состояния статуса через prop color.",code:`import { Status } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Status icon="IconCloudDoneOutlined24">Опубликован</Status>
    <Status icon="IconBlockCloseOutlined24" color="error">Отменён</Status>
    <Status icon="IconAllDoneDoubleCheckOutlined24" color="success">Закреплён</Status>
    <Status icon="IconPeopleCheckDoneOutlined24" color="warning">В работе</Status>
    <Status icon="IconEditPenOutlined24" color="grey">Черновик</Status>
  </>
)`}),t.jsx(i,{description:"Варианты заливки фона через prop fill.",code:`import { Status } from '@nlmk/ds-2.0';

export default () =>(
  <>
    <Status icon="IconCloudDoneOutlined24" fill="solid">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" fill="clear">Опубликован</Status>
  </>
)`}),t.jsx(i,{minHeight:230,description:"Сравнение размеров статуса.",code:`import { Status } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Status icon="IconCloudDoneOutlined16" size="s">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" size="m">Опубликован</Status>
    <Status icon="IconCloudDoneOutlined24" size="l">Опубликован</Status>
  </>
)`}),t.jsx(i,{minHeight:170,description:"Передача пользовательской иконки как JSX-элемента.",code:`import { Status, IconCloudDoneOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <Status icon={<IconCloudDoneOutlined24 htmlColor="var(--spectrum-green-50)" />} color="success">
    Опубликован
  </Status>
)`}),t.jsx(S,{argsTypes:b})]}),Number(o)==1&&t.jsx(j,{url:n}),Number(o)==2&&t.jsx(f,{componentName:"Status"})]})};function a(o){return m||c("ComponentReference",!1),m.Provider||c("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(l,{title:"Components/Status/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=3932-16469"},jest:["Status.test.tsx"]}}),`
`,t.jsx(d,{children:t.jsx(m.Provider,{value:s,children:t.jsx(g,{})})})]})}function lo(o={}){const{wrapper:r}={...u(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(a,{...o})}):a()}function c(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lo as default};
