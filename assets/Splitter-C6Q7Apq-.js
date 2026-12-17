import{j as t}from"./icons-BVTK_0fk.js";import{u as d,M as c,U as g}from"./blocks-BVZXo54B.js";import{P as x,T as y,C as e}from"./Tests-6hm_MZZJ.js";import{S as p}from"./index-D-8BdUJS.js";import{r as u}from"./iframe-CWxoAwKP.js";import{s as m,H as b,E as n}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const v={topComponent:{description:"Верхний компонент",type:{summary:"ReactNode"}},bottomComponent:{description:"Нижний компонент",type:{summary:"ReactNode"}},orientation:{description:"Ориентация разделителя",type:{summary:"ESplitterOrientation"}},topComponentSize:{description:"Размер верхней панели",type:{summary:"number"}},bottomComponentSize:{description:"Размер нижней панели",type:{summary:"number"}},isShowBottomComponent:{description:"Показ нижней панели",type:{summary:"boolean"}}},a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862",f=()=>{const[o,r]=u.useState(0);return t.jsxs("div",{className:m.wrapper,children:[t.jsx(b,{title:"Splitter",description:"Splitter разделяет область на две панели и позволяет пользователю интерактивно менять их размеры. Поддерживаются горизонтальная и вертикальная ориентации.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Splitter",figmaLink:a}),t.jsx("div",{className:m.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>r(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(n,{stacked:!0,minHeight:280,description:"Базовое использование Splitter в горизонтальной ориентации.",code:`import React from 'react';
import { Splitter, Box, Typography } from '@nlmk/ds-2.0';

const SplitterExample = () => {
  const topComponent = (
    <Box
      alignItems="flex-start"
      gap="16px"
      style={{
        minHeight: '100%',
        boxSizing: 'border-box',
        padding: '16px',
        background: 'var(--unique-background)'
      }}
    >
      <Typography variant="Heading4" color="var(--steel-90)">
        Информация
      </Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">
        Верхняя панель со скроллом при необходимости.
        Разделитель можно перетаскивать для изменения размеров панелей.
      </Typography>
    </Box>
  );

  const bottomComponent = (
    <Box
      alignItems="flex-start"
      gap="16px"
      style={{
        minHeight: '100%',
        boxSizing: 'border-box',
        padding: '16px',
        background: 'var(--unique-background)'
      }}
    >
      <Typography variant="Heading4" color="var(--steel-90)">
        Информация
      </Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">
        Нижняя панель со скроллом при необходимости.
        Разделитель можно перетаскивать для изменения размеров панелей.
      </Typography>
    </Box>
  );

  return (
    <>
      <div style={{ width: '100%', height: '320px' }}>
        <Splitter
          topComponent={topComponent}
          bottomComponent={bottomComponent}
        />
      </div>
    </>
  );
};

export default SplitterExample;`}),t.jsx(n,{stacked:!0,minHeight:280,description:"Вертикальная ориентация разделителя через orientation='vertical'.",code:`import React from 'react';
import { Splitter, Box, Typography } from '@nlmk/ds-2.0';

const SplitterExample = () => {
  const leftPanel = (
    <Box alignItems="flex-start" gap="12px" style={{ minHeight: '100%', boxSizing: 'border-box', padding: '16px', background: 'var(--unique-background)' }}>
      <Typography variant="Heading4" color="var(--steel-90)">Левая панель</Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">Контент для левой части вертикального разделителя.</Typography>
    </Box>
  );

  const rightPanel = (
    <Box alignItems="flex-start" gap="12px" style={{ minHeight: '100%', boxSizing: 'border-box', padding: '16px', background: 'var(--unique-background)' }}>
      <Typography variant="Heading4" color="var(--steel-90)">Правая панель</Typography>
      <Typography variant="Body1-Medium" color="var(--steel-90)">Контент для правой части вертикального разделителя.</Typography>
    </Box>
  );

  return (
    <div style={{ width: '100%', height: '300px' }}>
      <Splitter
        orientation="vertical"
        topComponent={leftPanel}
        bottomComponent={rightPanel}
      />
    </div>
  );
};

export default SplitterExample;`}),t.jsx(x,{argsTypes:v})]}),Number(o)===1&&t.jsx(h,{url:a}),Number(o)===2&&t.jsx(y,{componentName:"Splitter"})]})};function s(o){return e||l("ComponentReference",!1),e.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(c,{title:"Components/Splitter/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-17862"},jest:["Splitter.test.tsx"]}}),`
`,t.jsx(g,{children:t.jsx(e.Provider,{value:p,children:t.jsx(f,{})})})]})}function co(o={}){const{wrapper:r}={...d(),...o.components};return r?t.jsx(r,{...o,children:t.jsx(s,{...o})}):s()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{co as default};
