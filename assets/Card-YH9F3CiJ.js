import{j as r}from"./icons-CTa7H593.js";import{u as d,M as g,U as l}from"./blocks-BmaaZSto.js";import{P as x,T as u,C as p}from"./Tests-B3vUAEZ5.js";import{C as e}from"./index-DpY6TcLF.js";import{r as y}from"./iframe-CKMXUIBj.js";import{s as m,H as f,E as s}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as C}from"./argsTypes-ByE70wPk.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-46302",b=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(f,{title:"Card",description:"Card отображает контент в структурированном контейнере с визуальным индикатором состояния. Компонент поддерживает вертикальную и горизонтальную ориентацию, а также настройку статуса и толщины индикатора.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Card",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(s,{stacked:!0,minHeight:240,description:"Итоги смены. У вертикальной карточки полоса статуса проходит по верхнему краю.",code:`import { Box, Card, Typography } from '@nlmk/ds-2.0';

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
};`}),r.jsx(x,{argsTypes:C})]}),Number(t)==1&&r.jsx(h,{url:a}),Number(t)==2&&r.jsx(u,{componentName:"Card"})]})};function n(t){return p||c("ComponentReference",!1),p.Provider||c("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(g,{title:"Components/Card/Info",component:e,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-46302"},jest:["Card.test.tsx"]}}),`
`,r.jsx(l,{children:r.jsx(p.Provider,{value:e,children:r.jsx(b,{})})})]})}function dt(t={}){const{wrapper:o}={...d(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{dt as default};
