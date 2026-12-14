import{j as r}from"./icons-BBmS8kV3.js";import{u as d,M as l,U as x}from"./blocks-KjokNA_c.js";import{P as g,T as f,C as p}from"./Tests-nYmf37QA.js";import{S as m}from"./index-BY-F36Sb.js";import{r as u}from"./iframe-BKmc9y2H.js";import{s as n,H as b,E as i}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{l as j}from"./loadingButtonExample-Da5SmzYh.js";import{T as e}from"./index-C5FkhLuA.js";import{a as S}from"./argsTypes-vtBOiOp1.js";import"./index-DyPDRlVi.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=5-16",y=()=>{const[t,o]=u.useState(0);return r.jsxs("div",{className:n.wrapper,children:[r.jsx(b,{title:"Spinner",description:"Spinner используется как индикатор загрузки и поддерживает размеры, цвета, процент выполнения и кастомную иконку внутри.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Spinner",figmaLink:s}),r.jsx("div",{className:n.tabs,children:r.jsxs(e,{children:[r.jsx(e.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(e.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(e.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(i,{minHeight:200,description:"Компактный спиннер 16 px рядом с текстом.",code:`import { Box, Spinner, Typography } from '@nlmk/ds-2.0';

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
`,r.jsx(x,{children:r.jsx(p.Provider,{value:m,children:r.jsx(y,{})})})]})}function xt(t={}){const{wrapper:o}={...d(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(a,{...t})}):a()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xt as default};
