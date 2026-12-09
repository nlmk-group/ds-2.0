import{j as t}from"./icons-Bxu0fHTk.js";import{u as d,M as T,U as B}from"./blocks-BVi8fu1i.js";import{P as b,T as f,C as l}from"./Tests-B9Lz38xR.js";import{T as p}from"./index-MBgNNl8f.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as u,H as L,E as r}from"./Header-B-iapbzz.js";import{F as G}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as n}from"./index-COjEWgVk.js";import{a as j}from"./argsTypes-C4X-xK9Y.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DhWBFelq.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const g="ToggleButtonGroup",s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27629",v=()=>{const[o,e]=x.useState(0),i=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(L,{title:g,description:"ToggleButtonGroup объединяет переключаемые кнопки для выбора одного активного варианта. Поддерживает размеры, disabled-состояния, иконки, тултипы и бейджи.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${g}`,figmaLink:s}),t.jsx("div",{className:u.tabs,children:t.jsxs(n,{children:[t.jsx(n.Tab,{label:"Разработчику",active:i(0),onClick:()=>e(0)}),t.jsx(n.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>e(1)}),t.jsx(n.Tab,{label:"Тестирование",active:i(2),onClick:()=>e(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовая группа переключателей с одним активным вариантом.",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';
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
`,t.jsx(B,{children:t.jsx(l.Provider,{value:p,children:t.jsx(v,{})})})]})}function To(o={}){const{wrapper:e}={...d(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(m,{...o})}):m()}function a(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{To as default};
