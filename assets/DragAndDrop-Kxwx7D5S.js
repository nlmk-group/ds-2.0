import{j as o}from"./icons-BBmS8kV3.js";import{u as l,M as c,U as D}from"./blocks-KjokNA_c.js";import{P as g,T as f,C as e}from"./Tests-nYmf37QA.js";import{D as m}from"./index-CS_ojMR8.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s as n,H as u,E as i}from"./Header-Bnd9vDEc.js";import{F as A}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as p}from"./index-C5FkhLuA.js";import{a as j}from"./argsTypes-DJa0KRhZ.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=450-136040",b=()=>{const[r,t]=x.useState(0);return o.jsxs("div",{className:n.wrapper,children:[o.jsx(u,{title:"DragAndDrop",description:"DragAndDrop предназначен для загрузки файлов через выбор или перетаскивание в область загрузки. Компонент поддерживает статусы, размеры, компактные режимы и кастомизацию контента.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DragAndDrop",figmaLink:a}),o.jsx("div",{className:n.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>t(0)}),o.jsx(p.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>t(1)}),o.jsx(p.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>t(2)})]})}),Number(r)==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{minHeight:400,description:"Базовый DragAndDrop для загрузки файла.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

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
`,o.jsx(D,{children:o.jsx(e.Provider,{value:m,children:o.jsx(b,{})})})]})}function lr(r={}){const{wrapper:t}={...l(),...r.components};return t?o.jsx(t,{...r,children:o.jsx(d,{...r})}):d()}function s(r,t){throw new Error("Expected "+(t?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lr as default};
