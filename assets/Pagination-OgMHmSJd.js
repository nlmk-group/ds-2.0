import{j as t}from"./icons-Bxu0fHTk.js";import{u as l,M as P,U as f}from"./blocks-BVi8fu1i.js";import{P as x,T as C,C as m}from"./Tests-B9Lz38xR.js";import{P as p}from"./index-DCmHpve0.js";import{r as j}from"./iframe-CnslZqWi.js";import{s,H as b,E as a}from"./Header-B-iapbzz.js";import{F as S}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as o}from"./index-COjEWgVk.js";import{a as h}from"./argsTypes-7lBtM7Ef.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-uwkY0AHO.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="Pagination",c="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38250",v=()=>{const[e,r]=j.useState(0),i=d=>e===d;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(b,{title:n,description:"Pagination используется для постраничной навигации и поддерживает как переключение страниц, так и настройку количества элементов на странице.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:i(0),onClick:()=>r(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>r(1)}),t.jsx(o.Tab,{label:"Тестирование",active:i(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:200,description:"Базовое переключение страниц.",code:`import { Pagination } from '@nlmk/ds-2.0';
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
`,t.jsx(f,{children:t.jsx(m.Provider,{value:p,children:t.jsx(v,{})})})]})}function de(e={}){const{wrapper:r}={...l(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(g,{...e})}):g()}function u(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{de as default};
