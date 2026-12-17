import{j as t}from"./icons-BVTK_0fk.js";import{u as d,M as T,U as B}from"./blocks-BVZXo54B.js";import{P as b,T as f,C as l}from"./Tests-6hm_MZZJ.js";import{T as p}from"./index-OnVN42xR.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s as u,H as L,E as r}from"./Header-BZNi_Na9.js";import{F as G}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as n}from"./index-3GPezEHN.js";import{a as j}from"./argsTypes-Bf5SrGKH.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-D_yUn7Bx.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const g="ToggleButtonGroup",s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27629",v=()=>{const[o,e]=x.useState(0),i=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(L,{title:g,description:"ToggleButtonGroup объединяет переключаемые кнопки для выбора одного активного варианта. Поддерживает размеры, disabled-состояния, иконки, тултипы и бейджи.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${g}`,figmaLink:s}),t.jsx("div",{className:u.tabs,children:t.jsxs(n,{children:[t.jsx(n.Tab,{label:"Разработчику",active:i(0),onClick:()=>e(0)}),t.jsx(n.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>e(1)}),t.jsx(n.Tab,{label:"Тестирование",active:i(2),onClick:()=>e(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовая группа переключателей с одним активным вариантом.",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';
import { useState } from 'react';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  const [selected, setSelected] = useState<'plus' | 'result' | 'minus'>('plus');

  return (
    <ToggleButtonGroup>
      <ToggleButton active={selected === 'plus'} onClick={() => setSelected('plus')}>
        <ToggleButton.Label>Плюс</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton active={selected === 'result'} onClick={() => setSelected('result')}>
        <ToggleButton.Label>Результат</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton active={selected === 'minus'} onClick={() => setSelected('minus')}>
        <ToggleButton.Label>Минус</ToggleButton.Label>
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default App;
`}),t.jsx(r,{description:"Размеры группы через `size`",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <ToggleButtonGroup size="m">
        <ToggleButton active={true}>
          <ToggleButton.Label>Размер m</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton>
          <ToggleButton.Label>Опция</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup size="s">
        <ToggleButton active={true}>
          <ToggleButton.Label>Размер s</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton>
          <ToggleButton.Label>Опция</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
};

export default App;
`}),t.jsx(r,{description:"Сценарии блокировки через `disabled` для всей группы и отдельных кнопок.",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <ToggleButtonGroup disabled={true}>
        <ToggleButton active={true}>
          <ToggleButton.Label>Вся группа disabled</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton>
          <ToggleButton.Label>Опция</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup>
        <ToggleButton active={true}>
          <ToggleButton.Label>Активная</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton disabled={true}>
          <ToggleButton.Label>Только эта кнопка disabled</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
};

export default App;
`}),t.jsx(r,{description:"Использование иконок, тултипа и бейджа в группе.",code:`import { ToggleButtonGroup, IconAddPlusCircleOutlined24, IconDeleteMinusOutlined24 } from '@nlmk/ds-2.0';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  return (
    <ToggleButtonGroup>
      <ToggleButton active={true}>
        <ToggleButton.Icon>
          <IconAddPlusCircleOutlined24 />
        </ToggleButton.Icon>
        <ToggleButton.Label>Создать</ToggleButton.Label>
        <ToggleButton.Badge>3</ToggleButton.Badge>
      </ToggleButton>
      <ToggleButton>
        <ToggleButton.Tooltip description="Проверить выбранные изменения" placement="bottom">
          <ToggleButton.Label>Проверка</ToggleButton.Label>
        </ToggleButton.Tooltip>
      </ToggleButton>
      <ToggleButton>
        <ToggleButton.Icon>
          <IconDeleteMinusOutlined24 />
        </ToggleButton.Icon>
        <ToggleButton.Label>Удалить</ToggleButton.Label>
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default App;
`}),t.jsx(b,{argsTypes:j})]}),o==1&&t.jsx(G,{url:s}),o==2&&t.jsx(f,{componentName:g})]})};function m(o){return l||a("ComponentReference",!1),l.Provider||a("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(T,{title:"Components/ToggleButtonGroup/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27629"},jest:["ToggleButtonGroup.test.tsx"]}}),`
`,t.jsx(B,{children:t.jsx(l.Provider,{value:p,children:t.jsx(v,{})})})]})}function xo(o={}){const{wrapper:e}={...d(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(m,{...o})}):m()}function a(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xo as default};
