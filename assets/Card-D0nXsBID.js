import{j as r}from"./icons-Bxu0fHTk.js";import{u as d,M as g,U as l}from"./blocks-BVi8fu1i.js";import{P as x,T as u,C as e}from"./Tests-B9Lz38xR.js";import{C as p}from"./index-BBzAeWoD.js";import{r as y}from"./iframe-CnslZqWi.js";import{s as m,H as f,E as s}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as C}from"./argsTypes-CmdrXYO0.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-46302",b=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(f,{title:"Card",description:"Card отображает контент в структурированном контейнере с визуальным индикатором состояния. Компонент поддерживает вертикальную и горизонтальную ориентацию, а также настройку статуса и толщины индикатора.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Card",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(s,{stacked:!0,minHeight:240,description:"Итоги смены. У вертикальной карточки полоса статуса проходит по верхнему краю.",code:`import { Box, Card, Typography } from '@nlmk/ds-2.0';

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
`,r.jsx(l,{children:r.jsx(e.Provider,{value:p,children:r.jsx(b,{})})})]})}function st(t={}){const{wrapper:o}={...d(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{st as default};
