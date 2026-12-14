import{j as t}from"./icons-BBmS8kV3.js";import{u as l,M as P,U as f}from"./blocks-KjokNA_c.js";import{P as x,T as C,C as m}from"./Tests-nYmf37QA.js";import{P as p}from"./index-DxEnPePE.js";import{r as j}from"./iframe-BKmc9y2H.js";import{s,H as b,E as a}from"./Header-Bnd9vDEc.js";import{F as S}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as o}from"./index-C5FkhLuA.js";import{a as h}from"./argsTypes-7lBtM7Ef.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-CjA9Ys0j.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./index-DvpFdfnw.js";import"./usePresentation--fc4i0iU.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="Pagination",c="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38250",v=()=>{const[e,r]=j.useState(0),i=d=>e===d;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(b,{title:n,description:"Pagination используется для постраничной навигации и поддерживает как переключение страниц, так и настройку количества элементов на странице.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:i(0),onClick:()=>r(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>r(1)}),t.jsx(o.Tab,{label:"Тестирование",active:i(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:200,description:"Базовое переключение страниц.",code:`import { Pagination } from '@nlmk/ds-2.0';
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
`,t.jsx(f,{children:t.jsx(m.Provider,{value:p,children:t.jsx(v,{})})})]})}function fe(e={}){const{wrapper:r}={...l(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(g,{...e})}):g()}function u(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{fe as default};
