import{j as o}from"./icons-Bxu0fHTk.js";import{u as l,M as c,U as D}from"./blocks-BVi8fu1i.js";import{P as g,T as f,C as e}from"./Tests-B9Lz38xR.js";import{D as m}from"./index-CuodTdK1.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as n,H as u,E as i}from"./Header-B-iapbzz.js";import{F as A}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as p}from"./index-COjEWgVk.js";import{a as j}from"./argsTypes-v_qVScmS.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=450-136040",b=()=>{const[r,t]=x.useState(0);return o.jsxs("div",{className:n.wrapper,children:[o.jsx(u,{title:"DragAndDrop",description:"DragAndDrop предназначен для загрузки файлов через выбор или перетаскивание в область загрузки. Компонент поддерживает статусы, размеры, компактные режимы и кастомизацию контента.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/DragAndDrop",figmaLink:a}),o.jsx("div",{className:n.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>t(0)}),o.jsx(p.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>t(1)}),o.jsx(p.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>t(2)})]})}),Number(r)==0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{minHeight:400,description:"Базовый DragAndDrop для загрузки файла.",code:`import { DragAndDrop } from '@nlmk/ds-2.0'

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
`,o.jsx(D,{children:o.jsx(e.Provider,{value:m,children:o.jsx(b,{})})})]})}function ar(r={}){const{wrapper:t}={...l(),...r.components};return t?o.jsx(t,{...r,children:o.jsx(d,{...r})}):d()}function s(r,t){throw new Error("Expected "+(t?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ar as default};
