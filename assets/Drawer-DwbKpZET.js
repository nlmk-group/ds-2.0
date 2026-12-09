import{j as r}from"./icons-Bxu0fHTk.js";import{u as l,M as d,U as u}from"./blocks-BVi8fu1i.js";import{P as w,T as f,C as i}from"./Tests-B9Lz38xR.js";import{D as s}from"./index-DHZWxHKn.js";import{r as y}from"./iframe-CnslZqWi.js";import{s as m,H as D,E as e}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";import{T as p}from"./index-COjEWgVk.js";import{a as g}from"./argsTypes-2snn11dQ.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./types-TdnjS80C.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const a="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=286-1924",x=()=>{const[t,o]=y.useState(0);return r.jsxs("div",{className:m.wrapper,children:[r.jsx(D,{title:"Drawer",description:"Drawer отображает выдвижную панель поверх интерфейса для вспомогательных действий и контента. Компонент поддерживает позиционирование, управление размерами и гибкую настройку сценариев закрытия.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Drawer",figmaLink:a}),r.jsx("div",{className:m.tabs,children:r.jsxs(p,{children:[r.jsx(p.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),r.jsx(p.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),r.jsx(p.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&r.jsxs(r.Fragment,{children:[r.jsx(e,{minHeight:350,description:"Базовый Drawer с открытием справа.",code:`import { Button, Drawer, Typography }  from '@nlmk/ds-2.0';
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
`,r.jsx(u,{children:r.jsx(i.Provider,{value:s,children:r.jsx(x,{})})})]})}function ct(t={}){const{wrapper:o}={...l(),...t.components};return o?r.jsx(o,{...t,children:r.jsx(n,{...t})}):n()}function c(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ct as default};
