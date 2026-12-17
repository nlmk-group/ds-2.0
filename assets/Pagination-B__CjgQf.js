import{j as t}from"./icons-CTa7H593.js";import{u as l,M as P,U as f}from"./blocks-BmaaZSto.js";import{P as x,T as C,C as m}from"./Tests-B3vUAEZ5.js";import{P as p}from"./index-B3wlf84S.js";import{r as j}from"./iframe-CKMXUIBj.js";import{s,H as b,E as a}from"./Header-DskoMHD-.js";import{F as S}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as o}from"./index-CnWro7GK.js";import{a as h}from"./argsTypes-7lBtM7Ef.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-kzLRuCw4.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./index-aYqxeRTP.js";import"./usePresentation-CGzgXqXI.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const n="Pagination",c="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38250",v=()=>{const[e,r]=j.useState(0),i=d=>e===d;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(b,{title:n,description:"Pagination используется для постраничной навигации и поддерживает как переключение страниц, так и настройку количества элементов на странице.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:i(0),onClick:()=>r(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>r(1)}),t.jsx(o.Tab,{label:"Тестирование",active:i(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:200,description:"Базовое переключение страниц.",code:`import { Pagination } from '@nlmk/ds-2.0';
import React, { useState } from 'react';

export default () => {
  const [currentPage, setCurrentPage] = useState(1);

  return <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={25} />;
};
`}),t.jsx(a,{description:"Компактный режим с разрывами при большом количестве страниц.",code:`import { Pagination } from '@nlmk/ds-2.0';
import React, { useState } from 'react';

export default () => {
  const [currentPage, setCurrentPage] = useState(12);

  return <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={25} />;
};
`}),t.jsx(a,{description:"Пагинация с выбором количества элементов через withSelect.",code:`import { Pagination } from '@nlmk/ds-2.0';
import React, { useState } from 'react';

export default () => {
  const [currentPage, setCurrentPage] = useState(3);
  const [pageSize, setPageSize] = useState(20);

  return (
    <Pagination
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      maxPageCount={40}
      withSelect
      elementsPerPage={pageSize}
      setElementsPerPage={setPageSize}
      itemsLabel="строк"
      pageSizes={[10, 20, 50, 100]}
    />
  );
};
`,stacked:!0}),t.jsx(x,{argsTypes:h})]}),e==1&&t.jsx(S,{url:c}),e==2&&t.jsx(C,{componentName:n})]})};function g(e){return m||u("ComponentReference",!1),m.Provider||u("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(P,{title:"Components/Pagination/Info",parameters:{design:{type:"figma",url:"https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38250"},jest:["Pagination.test.tsx"]},component:p}),`
`,t.jsx(f,{children:t.jsx(m.Provider,{value:p,children:t.jsx(v,{})})})]})}function xe(e={}){const{wrapper:r}={...l(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(g,{...e})}):g()}function u(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xe as default};
