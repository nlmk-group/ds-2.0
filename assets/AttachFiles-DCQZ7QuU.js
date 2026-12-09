import{j as e}from"./icons-Bxu0fHTk.js";import{u as n,M as F,U as b}from"./blocks-BVi8fu1i.js";import{P as h,T as x,C as l}from"./Tests-B9Lz38xR.js";import{F as f,A as s}from"./index-IQUMG-jq.js";import{r as u}from"./iframe-CnslZqWi.js";import{s as p,H as k,E as r}from"./Header-B-iapbzz.js";import{F as v}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as m}from"./index-COjEWgVk.js";import{f as j,a as $}from"./argsTypes-DwYm4Jv4.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-CjsGZ7pW.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const t="Название файла.pdf",A="Файл по умолчанию",g="Файл с дополнительным описанием",E="Группа вложений",T="Выбор файлов",a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=403-5319",y=()=>{const[i,o]=u.useState(0);return e.jsxs("div",{className:p.wrapper,children:[e.jsx(k,{title:"AttachFiles",description:"AttachFiles отображает группу прикреплённых файлов в едином контейнере. Компонент поддерживает заголовок секции и используется совместно с элементами File.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/AttachFiles",figmaLink:a}),e.jsx("div",{className:p.tabs,children:e.jsxs(m,{children:[e.jsx(m.Tab,{label:"Разработчику",active:Number(i)===0,onClick:()=>o(0)}),e.jsx(m.Tab,{label:"Дизайнеру",active:Number(i)===1,onClick:()=>o(1)}),e.jsx(m.Tab,{label:"Тестирование",active:Number(i)===2,onClick:()=>o(2)})]})}),Number(i)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{description:"Базовый элемент File с названием файла.",code:`import { File } from '@nlmk/ds-2.0';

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
            `}),e.jsx(h,{argsTypes:$,related:[{name:"File",component:f,args:j}]})]}),Number(i)==1&&e.jsx(v,{url:a}),Number(i)==2&&e.jsx(x,{componentName:"AttachFiles"})]})};function d(i){return l||c("ComponentReference",!1),l.Provider||c("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(F,{title:"Components/AttachFiles/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=403-5319"},actions:{argTypesRegex:"^on.*"},jest:["AttachFiles.test.tsx"]}}),`
`,e.jsx(b,{children:e.jsx(l.Provider,{value:s,children:e.jsx(y,{})})})]})}function bt(i={}){const{wrapper:o}={...n(),...i.components};return o?e.jsx(o,{...i,children:e.jsx(d,{...i})}):d()}function c(i,o){throw new Error("Expected "+(o?"component":"object")+" `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{bt as default};
