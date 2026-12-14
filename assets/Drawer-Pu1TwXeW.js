import{j as r}from"./icons-BBmS8kV3.js";import{u as l,M as d,U as u}from"./blocks-KjokNA_c.js";import{P as w,T as f,C as i}from"./Tests-nYmf37QA.js";import{D as s}from"./index-Dtx3W33b.js";import{r as y}from"./iframe-BKmc9y2H.js";import{s as m,H as D,E as e}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";import{T as p}from"./index-C5FkhLuA.js";import{a as g}from"./argsTypes-2snn11dQ.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./types-TdnjS80C.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-1924",x=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(D,{title:"Drawer",description:"Drawer отображает выдвижную панель поверх интерфейса для вспомогательных действий и контента. Компонент поддерживает позиционирование, управление размерами и гибкую настройку сценариев закрытия.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Drawer",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(p,{children:[r.jsx(p.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(p.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(p.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:350,description:"Базовый Drawer с открытием справа.",code:`import { Button, Drawer, Typography }  from '@nlmk/ds-2.0';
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
`,r.jsx(u,{children:r.jsx(i.Provider,{value:s,children:r.jsx(x,{})})})]})}function ut(t={}){const{wrapper:o}={...l(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ut as default};
