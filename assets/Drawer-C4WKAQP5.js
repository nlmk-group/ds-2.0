import{j as r}from"./icons-BVTK_0fk.js";import{u as l,M as d,U as u}from"./blocks-BVZXo54B.js";import{P as w,T as f,C as i}from"./Tests-6hm_MZZJ.js";import{D as s}from"./index-DQrkHVCl.js";import{r as y}from"./iframe-CWxoAwKP.js";import{s as m,H as D,E as e}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";import{T as p}from"./index-3GPezEHN.js";import{a as g}from"./argsTypes-2snn11dQ.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./types-TdnjS80C.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-1924",x=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(D,{title:"Drawer",description:"Drawer отображает выдвижную панель поверх интерфейса для вспомогательных действий и контента. Компонент поддерживает позиционирование, управление размерами и гибкую настройку сценариев закрытия.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Drawer",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(p,{children:[r.jsx(p.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(p.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(p.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:350,description:"Базовый Drawer с открытием справа.",code:`import { Button, Drawer, Typography }  from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <>
        <Button type="button" onClick={() => setIsOpen(true)}>Открыть Drawer</Button>
        <Drawer
            isOpen={isOpen}
            onClose={() => {
                setIsOpen(false);
            }}
        >
            <Typography color="primary">Содержимое Drawer</Typography>
        </Drawer>
      </>
  );
};
`}),r.jsx(e,{minHeight:350,description:"Drawer с открытием слева.",code:`import { Button, Drawer, Typography }  from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <>
        <Button type="button" onClick={() => setIsOpen(true)}>Открыть Drawer слева</Button>
        <Drawer
            isOpen={isOpen}
            position="left"
            onClose={() => {
                setIsOpen(false);
            }}
        >
            <Typography color="primary">Drawer, открывающийся слева</Typography>
        </Drawer>
      </>
  );
};
`}),r.jsx(e,{minHeight:400,description:"Drawer с вертикальным открытием: top и bottom.",code:`import { Button, Drawer, Typography }  from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [topOpen, setTopOpen] = useState(false);
  const [bottomOpen, setBottomOpen] = useState(false);

  return (
      <>
        <Button type="button" onClick={() => setTopOpen(true)}>Открыть Drawer сверху</Button>
        <Button type="button" variant="secondary" onClick={() => setBottomOpen(true)}>Открыть Drawer снизу</Button>

        <Drawer
            isOpen={topOpen}
            position="top"
            height="260px"
            onClose={() => setTopOpen(false)}
        >
            <Typography color="primary">Drawer, открывающийся сверху</Typography>
        </Drawer>

        <Drawer
            isOpen={bottomOpen}
            position="bottom"
            height="220px"
            onClose={() => setBottomOpen(false)}
        >
            <Typography color="primary">Drawer, открывающийся снизу</Typography>
        </Drawer>
      </>
  );
};
`}),r.jsx(e,{minHeight:380,description:"Настройка поведения через overlay, disableBackdropClick и isViewCloseButton, с закрытием по Esc.",code:`import { Button, Drawer, Typography }  from '@nlmk/ds-2.0';
import { useState } from 'react';

export default () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <>
        <Button type="button" onClick={() => setIsOpen(true)}>Поведение Drawer</Button>
        <Drawer
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            width="520px"
            overlay={false}
            disableBackdropClick
            isViewCloseButton={false}
            clickAwayEventType="mousedown"
        >
            <Typography color="primary">Drawer без оверлея и без кнопки закрытия.</Typography>
            <Typography color="primary">Закрытие по backdrop отключено.</Typography>
        </Drawer>
      </>
  );
};
`}),r.jsx(w,{argsTypes:g})]}),Number(t)===1&&r.jsx(h,{url:a}),Number(t)===2&&r.jsx(f,{componentName:"Drawer"})]})};function n(t){return i||c("ComponentReference",!1),i.Provider||c("ComponentReference.Provider",!0),r.jsxs(r.Fragment,{children:[r.jsx(d,{title:"Components/Drawer/Info",component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-1924"},jest:["Drawer.test.tsx"]}}),`
`,r.jsx(u,{children:r.jsx(i.Provider,{value:s,children:r.jsx(x,{})})})]})}function wt(t={}){const{wrapper:o}={...l(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{wt as default};
