import{j as r}from"./icons-CTa7H593.js";import{u as d,M as l,U as x}from"./blocks-BmaaZSto.js";import{P as g,T as f,C as p}from"./Tests-B3vUAEZ5.js";import{S as m}from"./index-DWyzNi2H.js";import{r as u}from"./iframe-CKMXUIBj.js";import{s as n,H as b,E as i}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import{T as e}from"./index-CnWro7GK.js";import{a as S}from"./argsTypes-ButY9EE4.js";import"./index-CVctbyzX.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=5-16",y=()=>{const[t,o]=u.useState(0);return r.jsxs("div",{className:n.wrapper,children:[r.jsx(b,{title:"Spinner",description:"Spinner используется как индикатор загрузки и поддерживает размеры, цвета, процент выполнения и кастомную иконку внутри.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Spinner",figmaLink:s}),r.jsx("div",{className:n.tabs,children:r.jsxs(e,{children:[r.jsx(e.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(e.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(e.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(i,{minHeight:200,description:"Компактный спиннер 16 px рядом с текстом.",code:`import { Box, Spinner, Typography } from '@nlmk/ds-2.0';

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
`,r.jsx(x,{children:r.jsx(p.Provider,{value:m,children:r.jsx(y,{})})})]})}function gt(t={}){const{wrapper:o}={...d(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(a,{...t})}):a()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{gt as default};
