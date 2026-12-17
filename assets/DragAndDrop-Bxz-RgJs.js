import{j as o}from"./icons-CTa7H593.js";import{u as l,M as c,U as D}from"./blocks-BmaaZSto.js";import{P as g,T as f,C as e}from"./Tests-B3vUAEZ5.js";import{D as m}from"./index-D9MGMAZ6.js";import{r as x}from"./iframe-CKMXUIBj.js";import{s as n,H as u,E as i}from"./Header-DskoMHD-.js";import{F as A}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as p}from"./index-CnWro7GK.js";import{a as j}from"./argsTypes-ByIYdEWM.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=450-136040",b=()=>{const[r,t]=x.useState(0);return o.jsxs("div",{className:n.wrapper,children:[o.jsx(u,{title:"DragAndDrop",description:"DragAndDrop предназначен для загрузки файлов через выбор или перетаскивание в область загрузки. Компонент поддерживает статусы, размеры, компактные режимы и кастомизацию контента.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DragAndDrop",figmaLink:a}),o.jsx("div",{className:n.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>t(0)}),o.jsx(p.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>t(1)}),o.jsx(p.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>t(2)})]})}),Number(r)==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{minHeight:400,description:"Базовый DragAndDrop для загрузки файла.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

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
