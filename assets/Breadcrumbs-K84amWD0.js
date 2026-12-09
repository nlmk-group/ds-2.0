import{j as r}from"./icons-Bxu0fHTk.js";import{u as f,M as l,U as B}from"./blocks-BVi8fu1i.js";import{P as x,T as C,C as p}from"./Tests-B9Lz38xR.js";import{B as d}from"./index-DkYP1hP1.js";import{r as j}from"./iframe-CnslZqWi.js";import{s as c,H as g,E as a}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as v}from"./argsTypes-doZKUlml.js";import{b as k,t as M}from"./constants-B2HphWJD.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-CnPuLgkO.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";var o=(t=>(t[t.dev=0]="dev",t[t.design=1]="design",t[t.tests=2]="tests",t))(o||{});const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-37818",w=()=>{const[t,m]=j.useState(o.dev),s=e=>t===e;return r.jsxs("div",{className:c.wrapper,children:[r.jsx(g,{title:"Breadcrumbs",description:"Breadcrumbs отображает путь пользователя в иерархии интерфейса и упрощает навигацию между уровнями. Компонент поддерживает адаптацию цепочки к доступной ширине контейнера.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Breadcrumbs",figmaLink:n}),r.jsx("div",{className:c.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:s(o.dev),onClick:()=>m(o.dev)}),r.jsx(i.Tab,{label:"Дизайнеру",active:s(o.design),onClick:()=>m(o.design)}),r.jsx(i.Tab,{label:"Тестирование",active:s(o.tests),onClick:()=>m(o.tests)})]})}),t===0&&r.jsxs(r.Fragment,{children:[r.jsx(a,{description:"Базовая цепочка навигации с компонентом Breadcrumbs.Crumb.",code:`import { Breadcrumbs } from '@nlmk/ds-2.0';
import { Link, MemoryRouter } from 'react-router-dom';

export default () => (
<MemoryRouter>
  <Breadcrumbs>
    ${k.map(e=>`
    <Breadcrumbs.Crumb>
      <Link to="${e.href}">${e.label}</Link>
    </Breadcrumbs.Crumb>`).join("")}
  </Breadcrumbs>
  </MemoryRouter>
);
            `}),r.jsx(a,{description:"Использование ссылок с разными значениями target.",code:`import { Breadcrumbs } from '@nlmk/ds-2.0';

export default () => (
  <Breadcrumbs>
    ${M.map(e=>`
    <Breadcrumbs.Crumb>
      <a href="${e.href}" target="${e.target}">${e.label}</a>
    </Breadcrumbs.Crumb>`).join("")}
  </Breadcrumbs>
);`}),r.jsx(a,{description:"Сравнение ширины цепочки с разными значениями width.",code:`import { Breadcrumbs } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Breadcrumbs>
      <Breadcrumbs.Crumb><a href="#">Главная</a></Breadcrumbs.Crumb>
      <Breadcrumbs.Crumb><a href="#">Каталог продукции</a></Breadcrumbs.Crumb>
      <Breadcrumbs.Crumb><a href="#">Металлопрокат</a></Breadcrumbs.Crumb>
    </Breadcrumbs>

    <Breadcrumbs width="100px">
      <Breadcrumbs.Crumb><a href="#">Главная</a></Breadcrumbs.Crumb>
      <Breadcrumbs.Crumb><a href="#">Каталог продукции</a></Breadcrumbs.Crumb>
      <Breadcrumbs.Crumb><a href="#">Металлопрокат</a></Breadcrumbs.Crumb>
    </Breadcrumbs>

    <div style={{ marginTop: 12 }} />
  </>
);`}),r.jsx(x,{argsTypes:v})]}),t===1&&r.jsx(h,{url:n}),t===2&&r.jsx(C,{componentName:"Breadcrumbs"})]})};function u(t){return p||b("ComponentReference",!1),p.Provider||b("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(l,{title:"Components/Breadcrumbs/Info",component:d,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-37818"},jest:["Breadcrumbs.test.tsx"]}}),`
`,r.jsx(B,{children:r.jsx(p.Provider,{value:d,children:r.jsx(w,{})})})]})}function bt(t={}){const{wrapper:m}={...f(),...t.components};return m?r.jsx(m,{...t,children:r.jsx(u,{...t})}):u()}function b(t,m){throw new Error("Expected "+(m?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{bt as default};
