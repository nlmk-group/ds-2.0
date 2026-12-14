import{j as r}from"./icons-BBmS8kV3.js";import{u as d,M as g,U as l}from"./blocks-KjokNA_c.js";import{P as x,T as u,C as e}from"./Tests-nYmf37QA.js";import{C as p}from"./index-JI399wyC.js";import{r as y}from"./iframe-BKmc9y2H.js";import{s as m,H as f,E as s}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import{a as C}from"./argsTypes-0E9Rtv2g.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-46302",b=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(f,{title:"Card",description:"Card отображает контент в структурированном контейнере с визуальным индикатором состояния. Компонент поддерживает вертикальную и горизонтальную ориентацию, а также настройку статуса и толщины индикатора.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Card",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(s,{stacked:!0,minHeight:240,description:"Итоги смены. У вертикальной карточки полоса статуса проходит по верхнему краю.",code:`import { Box, Card, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Box justifyContent="center" width="100%" p={16}>
    <Card indicatorStatus="success" indicatorSize="m">
      <Box flexDirection="column" gap={4}>
        <Typography variant="Caption">Прокатный цех · Смена № 2</Typography>
        <Typography variant="Heading4">Выпуск проката</Typography>
      </Box>
      <Box flexDirection="column" gap={4}>
        <Typography variant="Heading2">186 т</Typography>
        <Typography>103% от плана · План 180 т</Typography>
      </Box>
    </Card>
  </Box>
);`}),r.jsx(s,{stacked:!0,minHeight:210,description:"Горизонтальная карточка заявки. Возьмите заявку в работу, чтобы изменить подпись, цвет и толщину боковой полосы.",code:`import { useState } from 'react';
import { Box, Button, Card, Typography } from '@nlmk/ds-2.0';

export default () => {
  const [inProgress, setInProgress] = useState(false);

  return (
    <Box justifyContent="center" width="100%" p={16}>
      <Card orientation="horizontal"
        indicatorStatus={inProgress ? 'info' : 'warning'}
        indicatorSize={inProgress ? 's' : 'l'}>
        <Box flexDirection="column" alignItems="flex-start" gap={8}>
          <Typography variant="Caption">Заявка ТО-214</Typography>
          <Typography variant="Heading4">Замена датчика давления</Typography>
          <Typography role="status">
            {inProgress ? 'В работе' : 'Ожидает исполнителя'}
          </Typography>
        </Box>
        <Box alignItems="center">
          <Button type="button" variant={inProgress ? 'secondary' : 'primary'}
            onClick={() => setInProgress(!inProgress)}>
            {inProgress ? 'Вернуть в очередь' : 'Взять в работу'}
          </Button>
        </Box>
      </Card>
    </Box>
  );
};`}),r.jsx(x,{argsTypes:C})]}),Number(t)==1&&r.jsx(h,{url:a}),Number(t)==2&&r.jsx(u,{componentName:"Card"})]})};function n(t){return e||c("ComponentReference",!1),e.Provider||c("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(g,{title:"Components/Card/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-46302"},jest:["Card.test.tsx"]}}),`
`,r.jsx(l,{children:r.jsx(e.Provider,{value:p,children:r.jsx(b,{})})})]})}function ct(t={}){const{wrapper:o}={...d(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ct as default};
