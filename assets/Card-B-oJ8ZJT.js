import{j as r}from"./icons-BVTK_0fk.js";import{u as d,M as g,U as l}from"./blocks-BVZXo54B.js";import{P as x,T as u,C as p}from"./Tests-6hm_MZZJ.js";import{C as e}from"./index-DPlqXYRm.js";import{r as y}from"./iframe-CWxoAwKP.js";import{s as m,H as f,E as s}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as C}from"./argsTypes-BihlnBHB.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=407-46302",b=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(f,{title:"Card",description:"Card отображает контент в структурированном контейнере с визуальным индикатором состояния. Компонент поддерживает вертикальную и горизонтальную ориентацию, а также настройку статуса и толщины индикатора.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Card",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(i,{children:[r.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)==0&&r.jsxs(r.Fragment,{children:[r.jsx(s,{stacked:!0,minHeight:240,description:"Итоги смены. У вертикальной карточки полоса статуса проходит по верхнему краю.",code:`import { Box, Card, Typography } from '@nlmk/ds-2.0';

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
