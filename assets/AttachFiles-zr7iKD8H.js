import{j as e}from"./icons-CTa7H593.js";import{u as n,M as F,U as b}from"./blocks-BmaaZSto.js";import{P as h,T as x,C as l}from"./Tests-B3vUAEZ5.js";import{F as f,A as p}from"./index-Dpbhlx34.js";import{r as u}from"./iframe-CKMXUIBj.js";import{s,H as k,E as r}from"./Header-DskoMHD-.js";import{F as v}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as m}from"./index-CnWro7GK.js";import{f as j,a as $}from"./argsTypes-DwYm4Jv4.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-BvzkzXzb.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const t="Название файла.pdf",A="Файл по умолчанию",g="Файл с дополнительным описанием",E="Группа вложений",T="Выбор файлов",a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=403-5319",y=()=>{const[i,o]=u.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(k,{title:"AttachFiles",description:"AttachFiles отображает группу прикреплённых файлов в едином контейнере. Компонент поддерживает заголовок секции и используется совместно с элементами File.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/AttachFiles",figmaLink:a}),e.jsx("div",{className:s.tabs,children:e.jsxs(m,{children:[e.jsx(m.Tab,{label:"Разработчику",active:Number(i)===0,onClick:()=>o(0)}),e.jsx(m.Tab,{label:"Дизайнеру",active:Number(i)===1,onClick:()=>o(1)}),e.jsx(m.Tab,{label:"Тестирование",active:Number(i)===2,onClick:()=>o(2)})]})}),Number(i)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{description:"Базовый элемент File с названием файла.",code:`import { File } from '@nlmk/ds-2.0';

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
`,e.jsx(b,{children:e.jsx(l.Provider,{value:p,children:e.jsx(y,{})})})]})}function ut(i={}){const{wrapper:o}={...n(),...i.components};return o?e.jsx(o,{...i,children:e.jsx(d,{...i})}):d()}function c(i,o){throw new Error("Expected "+(o?"component":"object")+" `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ut as default};
