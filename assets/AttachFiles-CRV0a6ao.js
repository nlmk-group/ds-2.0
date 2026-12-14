import{j as e}from"./icons-BBmS8kV3.js";import{u as n,M as F,U as b}from"./blocks-KjokNA_c.js";import{P as h,T as x,C as l}from"./Tests-nYmf37QA.js";import{F as f,A as p}from"./index-PJ_-OMvF.js";import{r as u}from"./iframe-BKmc9y2H.js";import{s,H as k,E as r}from"./Header-Bnd9vDEc.js";import{F as v}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as m}from"./index-C5FkhLuA.js";import{f as j,a as $}from"./argsTypes-DwYm4Jv4.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-3Be1n6zf.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const t="Название файла.pdf",A="Файл по умолчанию",g="Файл с дополнительным описанием",E="Группа вложений",T="Выбор файлов",a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=403-5319",y=()=>{const[i,o]=u.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(k,{title:"AttachFiles",description:"AttachFiles отображает группу прикреплённых файлов в едином контейнере. Компонент поддерживает заголовок секции и используется совместно с элементами File.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/AttachFiles",figmaLink:a}),e.jsx("div",{className:s.tabs,children:e.jsxs(m,{children:[e.jsx(m.Tab,{label:"Разработчику",active:Number(i)===0,onClick:()=>o(0)}),e.jsx(m.Tab,{label:"Дизайнеру",active:Number(i)===1,onClick:()=>o(1)}),e.jsx(m.Tab,{label:"Тестирование",active:Number(i)===2,onClick:()=>o(2)})]})}),Number(i)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{description:"Базовый элемент File с названием файла.",code:`import { File } from '@nlmk/ds-2.0';

export default () => (
  <>
    <File label="${A}" />
  </>
)
            `}),e.jsx(r,{description:"File с дополнительным описанием через свойство description.",code:`import { File } from '@nlmk/ds-2.0';

export default () => (
  <>
    <File
      description="${g}"
      label="${t}"
    />
  </>
)
            `}),e.jsx(r,{description:"Варианты левого индикатора: по умолчанию, checked, tick и empty.",code:`import { File } from '@nlmk/ds-2.0';

export default () => (
  <>
    <File label="${t}" />
    <File label="${t}" checked />
    <File label="${t}" tick />
    <File label="${t}" empty />
  </>
)
            `}),e.jsx(r,{stacked:!0,minHeight:500,description:"Варианты управляющих действий: removed, saved, commented и addFile.",code:`import { File } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 600px)' }}>
    <File
      label="${t}"
      removed
    />
    <File
      commented
      label="${t}"
    />
    <File
      label="${t}"
      saved
    />
    <File
      commented
      label="${t}"
      removed
    />
    <File
      commented
      label="${t}"
      saved
    />
    <File
      label="${t}"
      removed
      saved
    />
    <File
      commented
      label="${t}"
      removed
      saved
    />
    <File
      addFile
      label="${t}"
    />
  </div>
)
            `}),e.jsx(r,{stacked:!0,description:"AttachFiles без заголовка для отображения списка вложений.",code:`import { AttachFiles, File } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 600px)' }}>
    <AttachFiles>
      <File
        commented
        label="${t}"
        removed
        saved
      />
      <File
        addFile
        label="${t}"
      />
    </AttachFiles>
  </div>
)
            `}),e.jsx(r,{minHeight:500,description:"AttachFiles с заголовком через свойство title.",code:`import { AttachFiles, File } from '@nlmk/ds-2.0';

export default () => (
  <>
    <AttachFiles title={<File label="${E}" checked />}>
      <File label="${t}" />
      <File label="${t}" checked />
      <File label="${t}" tick />
      <File label="${t}" empty />
    </AttachFiles>
  </>
)
            `}),e.jsx(r,{stacked:!0,minHeight:500,description:"AttachFiles с кнопкой добавления файла в заголовке.",code:`import { AttachFiles, File } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 600px)' }}>
    <AttachFiles title={<File label="${t}" addFile />}>
      <File label="${t}" />
      <File label="${t}" checked />
      <File label="${t}" tick />
      <File label="${t}" empty />
    </AttachFiles>
  </div>
)
            `}),e.jsx(r,{stacked:!0,minHeight:400,description:"AttachFiles с групповым выбором: checked и indeterminate.",code:`import { AttachFiles, File } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ width: 'min(100%, 600px)' }}>
    <AttachFiles
      title={
        <File
          label="${T}"
          checked
          indeterminate={true}
        />
      }
    >
      <File
        label="${t}"
        checked
        removed
      />
      <File
        label="${t}"
        checked
        removed
      />
    </AttachFiles>
  </div>
)
            `}),e.jsx(h,{argsTypes:$,related:[{name:"File",component:f,args:j}]})]}),Number(i)==1&&e.jsx(v,{url:a}),Number(i)==2&&e.jsx(x,{componentName:"AttachFiles"})]})};function d(i){return l||c("ComponentReference",!1),l.Provider||c("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(F,{title:"Components/AttachFiles/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=403-5319"},actions:{argTypesRegex:"^on.*"},jest:["AttachFiles.test.tsx"]}}),`
`,e.jsx(b,{children:e.jsx(l.Provider,{value:p,children:e.jsx(y,{})})})]})}function ft(i={}){const{wrapper:o}={...n(),...i.components};return o?e.jsx(o,{...i,children:e.jsx(d,{...i})}):d()}function c(i,o){throw new Error("Expected "+(o?"component":"object")+" `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ft as default};
