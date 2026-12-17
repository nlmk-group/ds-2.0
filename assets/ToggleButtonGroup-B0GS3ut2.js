import{j as t}from"./icons-CTa7H593.js";import{u as d,M as T,U as B}from"./blocks-BmaaZSto.js";import{P as b,T as f,C as l}from"./Tests-B3vUAEZ5.js";import{T as p}from"./index-DWQjQqKr.js";import{r as x}from"./iframe-CKMXUIBj.js";import{s as u,H as L,E as r}from"./Header-DskoMHD-.js";import{F as G}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as n}from"./index-CnWro7GK.js";import{a as j}from"./argsTypes-C8Pip_kR.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./index-BZ1119Cg.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const g="ToggleButtonGroup",s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27629",v=()=>{const[o,e]=x.useState(0),i=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(L,{title:g,description:"ToggleButtonGroup объединяет переключаемые кнопки для выбора одного активного варианта. Поддерживает размеры, disabled-состояния, иконки, тултипы и бейджи.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${g}`,figmaLink:s}),t.jsx("div",{className:u.tabs,children:t.jsxs(n,{children:[t.jsx(n.Tab,{label:"Разработчику",active:i(0),onClick:()=>e(0)}),t.jsx(n.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>e(1)}),t.jsx(n.Tab,{label:"Тестирование",active:i(2),onClick:()=>e(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовая группа переключателей с одним активным вариантом.",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';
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
