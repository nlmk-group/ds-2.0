import{j as r}from"./icons-Bxu0fHTk.js";import{u as d,M as l,U as x}from"./blocks-BVi8fu1i.js";import{P as g,T as f,C as p}from"./Tests-B9Lz38xR.js";import{S as m}from"./index-Bm-2dDh0.js";import{r as u}from"./iframe-CnslZqWi.js";import{s as n,H as b,E as i}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import{T as e}from"./index-COjEWgVk.js";import{a as S}from"./argsTypes-B-7aGUIO.js";import"./index-C8Dxwlvb.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=5-16",y=()=>{const[t,o]=u.useState(0);return r.jsxs("div",{className:n.wrapper,children:[r.jsx(b,{title:"Spinner",description:"Spinner используется как индикатор загрузки и поддерживает размеры, цвета, процент выполнения и кастомную иконку внутри.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Spinner",figmaLink:s}),r.jsx("div",{className:n.tabs,children:r.jsxs(e,{children:[r.jsx(e.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(e.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(e.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(i,{minHeight:200,description:"Компактный спиннер 16 px рядом с текстом.",code:`import { Box, Spinner, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Box role="status" alignItems="center" gap={8}>
    <Spinner size="s" />
    <Typography>Загрузка данных…</Typography>
  </Box>
);`}),r.jsx(i,{minHeight:200,description:"Компактная кнопка с индикатором 16 px. Нажмите «Сохранить», чтобы увидеть состояние загрузки.",code:j}),r.jsx(i,{minHeight:250,description:"Сравнение размеров спиннера.",code:`import { Spinner } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Spinner size="m" />
    <div/>
    <Spinner size="l" />
  </>
)
`}),r.jsx(i,{minHeight:200,description:"Подготовка сменного отчёта. Свойство color задаёт цвет вращающейся дуги, bgColor — цвет дорожки.",code:`import { Box, Spinner, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Box role="status" width="100%" py={20}
    flexDirection="column" alignItems="center" gap={16}>
    <Spinner size="xl" progressPercentage={0.35}
      color="var(--brand-sapphire-60)"
      bgColor="var(--brand-sapphire-20)" />
    <Typography variant="Body1-Medium">Готовим сменный отчёт…</Typography>
  </Box>
);`}),r.jsx(i,{minHeight:240,description:"Отображение процента загрузки в центре спиннера.",code:`import { Spinner } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
    <Spinner size="xl" percent={42} />
    <Spinner size="xl" percent={88} progressPercentage={0.88} />
  </div>
)
`}),r.jsx(i,{description:"Использование иконки как children спиннера.",code:`import { Spinner, IconAutoRenewReloadOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Spinner>
      <IconAutoRenewReloadOutlined24 />
    </Spinner>
  </>
)
`}),r.jsx(g,{argsTypes:S})]}),Number(t)==1&&r.jsx(h,{url:s}),Number(t)==2&&r.jsx(f,{componentName:"Spinner"})]})};function a(t){return p||c("ComponentReference",!1),p.Provider||c("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(l,{title:"Components/Spinner/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=5-16"},jest:["Spinner.test.tsx"]}}),`
`,r.jsx(x,{children:r.jsx(p.Provider,{value:m,children:r.jsx(y,{})})})]})}function ct(t={}){const{wrapper:o}={...d(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(a,{...t})}):a()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ct as default};
