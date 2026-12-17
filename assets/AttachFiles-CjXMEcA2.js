import{j as e}from"./icons-BVTK_0fk.js";import{u as n,M as F,U as b}from"./blocks-BVZXo54B.js";import{P as h,T as x,C as l}from"./Tests-6hm_MZZJ.js";import{F as f,A as p}from"./index-BZMHXrPf.js";import{r as u}from"./iframe-CWxoAwKP.js";import{s,H as k,E as r}from"./Header-BZNi_Na9.js";import{F as v}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as m}from"./index-3GPezEHN.js";import{f as j,a as $}from"./argsTypes-DwYm4Jv4.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-CTM0uotH.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const t="Название файла.pdf",A="Файл по умолчанию",g="Файл с дополнительным описанием",E="Группа вложений",T="Выбор файлов",a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=403-5319",y=()=>{const[i,o]=u.useState(0);return e.jsxs("div",{className:s.wrapper,children:[e.jsx(k,{title:"AttachFiles",description:"AttachFiles отображает группу прикреплённых файлов в едином контейнере. Компонент поддерживает заголовок секции и используется совместно с элементами File.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/AttachFiles",figmaLink:a}),e.jsx("div",{className:s.tabs,children:e.jsxs(m,{children:[e.jsx(m.Tab,{label:"Разработчику",active:Number(i)===0,onClick:()=>o(0)}),e.jsx(m.Tab,{label:"Дизайнеру",active:Number(i)===1,onClick:()=>o(1)}),e.jsx(m.Tab,{label:"Тестирование",active:Number(i)===2,onClick:()=>o(2)})]})}),Number(i)==0&&e.jsxs(e.Fragment,{children:[e.jsx(r,{description:"Базовый элемент File с названием файла.",code:`import { File } from '@nlmk/ds-2.0';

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
