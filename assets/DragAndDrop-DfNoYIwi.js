import{j as o}from"./icons-BVTK_0fk.js";import{u as l,M as c,U as D}from"./blocks-BVZXo54B.js";import{P as g,T as f,C as e}from"./Tests-6hm_MZZJ.js";import{D as m}from"./index-o4N1j84A.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s as n,H as u,E as i}from"./Header-BZNi_Na9.js";import{F as A}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as p}from"./index-3GPezEHN.js";import{a as j}from"./argsTypes-CcvM42BJ.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=450-136040",b=()=>{const[r,t]=x.useState(0);return o.jsxs("div",{className:n.wrapper,children:[o.jsx(u,{title:"DragAndDrop",description:"DragAndDrop предназначен для загрузки файлов через выбор или перетаскивание в область загрузки. Компонент поддерживает статусы, размеры, компактные режимы и кастомизацию контента.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DragAndDrop",figmaLink:a}),o.jsx("div",{className:n.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>t(0)}),o.jsx(p.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>t(1)}),o.jsx(p.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>t(2)})]})}),Number(r)==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{minHeight:400,description:"Базовый DragAndDrop для загрузки файла.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

export default () => (
  <DragAndDrop
    onUpload={() => {}}
    percentUpload={0}
  />
)`}),o.jsx(i,{minHeight:1100,description:"Статусы компонента: default, info, error.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

export default () => (
  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
    <DragAndDrop onUpload={() => {}} statusColor="default" />
    <DragAndDrop onUpload={() => {}} statusColor="info" />
    <DragAndDrop onUpload={() => {}} statusColor="error" />
  </div>
)`}),o.jsx(i,{minHeight:800,description:"Размеры и типы загружаемых файлов.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

export default () => (
  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
    <DragAndDrop onUpload={() => {}} size="l" fileType="image" />
    <DragAndDrop onUpload={() => {}} size="m" fileType="file" />
    <DragAndDrop onUpload={() => {}} size="m" fileType="video" />
  </div>
)`}),o.jsx(i,{minHeight:400,description:"Состояние загрузки и возможность отмены загрузки.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

export default () => (
  <DragAndDrop
    onUpload={() => {}}
    loading
    percentUpload={67}
    statusColor="info"
    title="Загрузка файла..."
    description="report.pdf, 5.4 MB"
    cancelUpload={() => {}}
  />
)`}),o.jsx(i,{minHeight:400,description:"Компактные режимы отображения: smallText и smallIcon.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

export default () => (
  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
    <DragAndDrop onUpload={() => {}} smallText title="Быстрая загрузка" />
    <DragAndDrop onUpload={() => {}} smallIcon statusColor="info" />
  </div>
)`}),o.jsx(i,{minHeight:400,description:"Настройка форматов загрузки и одиночного выбора файла.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

export default () => (
  <DragAndDrop
    onUpload={() => {}}
    fileType="file"
    multiple={false}
    accept=".pdf,.doc,.docx"
    title="Загрузка документов"
    description="Поддерживаются форматы PDF и DOCX"
  />
)`}),o.jsx(i,{minHeight:800,description:"Кастомная иконка и отключённое состояние.",code:`import { DragAndDrop, IconUploadFile32 } from '@nlmk/ds-2.0'

export default () => (
  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
    <DragAndDrop
      onUpload={() => {}}
      customIcon={<IconUploadFile32 htmlColor="var(--brand-sapphire-60)" />}
      title="Кастомная иконка"
    />
    <DragAndDrop
      onUpload={() => {}}
      disabled
      title="Загрузка недоступна"
      description="Доступ ограничен"
    />
  </div>
)`}),o.jsx(i,{minHeight:400,description:"Полностью кастомный контент через children.",code:`import { DragAndDrop, Typography } from '@nlmk/ds-2.0'

export default () => (
  <DragAndDrop onUpload={() => {}}>
    <div style={{ padding: 16, textAlign: 'center' }}>
      <Typography variant="Body1-Bold">Кастомная зона загрузки</Typography>
    </div>
  </DragAndDrop>
)`}),o.jsx(g,{argsTypes:j})]}),Number(r)==1&&o.jsx(A,{url:a}),Number(r)==2&&o.jsx(f,{componentName:"DragAndDrop"})]})};function d(r){return e||s("ComponentReference",!1),e.Provider||s("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(c,{title:"Components/DragAndDrop/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=450-136040"},jest:["DragAndDrop.test.tsx"]}}),`
`,o.jsx(D,{children:o.jsx(e.Provider,{value:m,children:o.jsx(b,{})})})]})}function cr(r={}){const{wrapper:t}={...l(),...r.components};return t?o.jsx(t,{...r,children:o.jsx(d,{...r})}):d()}function s(r,t){throw new Error("Expected "+(t?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{cr as default};
