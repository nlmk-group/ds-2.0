import{j as t}from"./icons-BVTK_0fk.js";import{u as l,M as P,U as f}from"./blocks-BVZXo54B.js";import{P as x,T as C,C as m}from"./Tests-6hm_MZZJ.js";import{P as p}from"./index-Cpi22zzT.js";import{r as j}from"./iframe-CWxoAwKP.js";import{s,H as b,E as a}from"./Header-BZNi_Na9.js";import{F as S}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as o}from"./index-3GPezEHN.js";import{a as h}from"./argsTypes-7lBtM7Ef.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-CV7_s14r.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-srW8AnuV.js";import"./usePresentation-vVQKMggN.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const n="Pagination",c="https://www.figma.com/design/oPDzwafb5EpQ3M7vckuG5x/NLMK-Table?node-id=7107-38250",v=()=>{const[e,r]=j.useState(0),i=d=>e===d;return t.jsxs("div",{className:s.wrapper,children:[t.jsx(b,{title:n,description:"Pagination используется для постраничной навигации и поддерживает как переключение страниц, так и настройку количества элементов на странице.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:c}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:i(0),onClick:()=>r(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>r(1)}),t.jsx(o.Tab,{label:"Тестирование",active:i(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(a,{minHeight:200,description:"Базовое переключение страниц.",code:`import { Pagination } from '@nlmk/ds-2.0';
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
