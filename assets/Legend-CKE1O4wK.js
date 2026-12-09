import{j as e}from"./icons-Bxu0fHTk.js";import{u as l,M as d,U as u}from"./blocks-BVi8fu1i.js";import{P as v,T as g,C as s}from"./Tests-B9Lz38xR.js";import{L as n}from"./index-B6kEqTyq.js";import{r as C}from"./iframe-CnslZqWi.js";import{s as a,H as f,E as t}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as b}from"./argsTypes-D_yvR4vd.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=316-3599",L=()=>{const[r,o]=C.useState(0);return e.jsxs("div",{className:a.wrapper,children:[e.jsx(f,{title:"Legend",description:"Legend отображает цветовые метки и поддерживает выбор цвета из списка. Компонент работает в режимах просмотра и редактирования, включая кастомные цветовые элементы.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Legend",figmaLink:p}),e.jsx("div",{className:a.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>o(2)})]})}),Number(r)===0&&e.jsxs(e.Fragment,{children:[e.jsx(t,{description:"Режим просмотра цвета через type='VIEW'.",code:`import { Legend } from '@nlmk/ds-2.0';

const color = {
  default: 'var(--spectrum-green-20)',
  hover: 'var(--spectrum-green-30)',
  active: 'var(--spectrum-green-10)'
};

const App = () => (
  <Legend
    type="VIEW"
    color={color}
    label="Согласовано"
  />
);

export default App;`}),e.jsx(t,{description:"Выбор цвета в режиме редактирования через type='EDIT' и colorList.",code:`import { useState } from 'react';
import { Legend } from '@nlmk/ds-2.0';

const color = {
  default: 'var(--spectrum-red-20)', hover: 'var(--spectrum-red-30)', active: 'var(--spectrum-red-10)'
}

const colorList = [
  { default: 'var(--spectrum-red-20)', hover: 'var(--spectrum-red-30)', active: 'var(--spectrum-red-10)' },
  { default: 'var(--spectrum-green-20)', hover: 'var(--spectrum-green-30)', active: 'var(--spectrum-green-10)' },
  { default: 'var(--spectrum-orange-20)', hover: 'var(--spectrum-orange-30)', active: 'var(--spectrum-orange-10)' }
]

const App = () => {
  const [currentColor, setCurrentColor] = useState(color);

  const onChange = (val) => {
    setCurrentColor(val);
  }

  return (
    <Legend color={currentColor} type="EDIT" colorList={colorList} onColorChange={onChange} />
  );
}

export default App;`}),e.jsx(t,{description:"Настройка подписи меню, tooltip и блокировки выбора.",code:`import { useState } from 'react';
import { Legend } from '@nlmk/ds-2.0';

const colorList = [
  { default: 'var(--spectrum-red-20)', hover: 'var(--spectrum-red-30)', active: 'var(--spectrum-red-10)' },
  { default: 'var(--spectrum-green-20)', hover: 'var(--spectrum-green-30)', active: 'var(--spectrum-green-10)' },
  { default: 'var(--spectrum-orange-20)', hover: 'var(--spectrum-orange-30)', active: 'var(--spectrum-orange-10)' }
];

const App = () => {
  const [color, setColor] = useState(colorList[0]);

  return (
    <Legend
      type="EDIT"
      label="Выбор состояния"
      color={color}
      colorList={colorList}
      menuLabel="Выберите цвет"
      tooltipText="Выбор цвета недоступен при блокировке"
      isDisabled={false}
      onColorChange={setColor}
    />
  );
};

export default App;`}),e.jsx(t,{description:"Кастомные компоненты выбора цвета через viewColor и editColor.",code:`import { useState } from 'react';
import { Legend, Typography } from '@nlmk/ds-2.0';

const containerColor = {
  default: 'var(--spectrum-sky-20)',
  hover: 'var(--spectrum-sky-30)',
  active: 'var(--spectrum-sky-10)'
};

const color = {
  default: 'var(--spectrum-red-20)',
  hover: 'var(--spectrum-red-30)',
  active: 'var(--spectrum-red-10)'
};

const colorList = [
  { default: 'var(--spectrum-red-20)', hover: 'var(--spectrum-red-30)', active: 'var(--spectrum-red-10)' },
  {
    default: 'container',
    viewColor: ({ className, isActive, onColorChange, color }) => {
      const [isHover, setHover] = useState(false);

      const conditions = [
          { check: isHover, result: containerColor.hover },
          { check: isActive, result: containerColor.active }
      ];

      const backgroundColor = conditions.find(cond => cond.check)?.result ?? containerColor.default;

      return (
        <div
          onClick={() => onColorChange?.(color)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={className}
          style={{ backgroundColor, border: isActive ? '1px solid var(--steel-90)' : 'none', boxSizing: 'border-box' }}
        >
          <Typography color="var(--steel-90)" variant="Caption-Bold">PT-23</Typography>
        </div>
      );
    },
    editColor: ({ className, onClick, isDisabled, isOpen }) => {
      const [isHover, setHover] = useState(false);

      const conditions = [
        { check: isDisabled, result: containerColor.default },
        { check: isOpen, result: containerColor.active },
        { check: isHover, result: containerColor.hover }
      ];

      const backgroundColor = conditions.find(cond => cond.check)?.result ?? containerColor.default;

      return (
        <div
          onClick={onClick}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className={className}
          style={{ backgroundColor, border: '1px solid var(--steel-90)', boxSizing: 'border-box' }}
        >
          <Typography color="var(--steel-90)" variant="Caption-Bold">PT-23</Typography>
        </div>
      );
    }
  },
  { default: 'var(--spectrum-orange-20)', hover: 'var(--spectrum-orange-30)', active: 'var(--spectrum-orange-10)' }
];

const App = () => {
  const [currentColor, setCurrentColor] = useState(color);

  const onChange = val => {
    setCurrentColor(val);
  };

  return <Legend color={currentColor} colorList={colorList} type="EDIT" onColorChange={onChange} />;
};

export default App;`}),e.jsx(v,{argsTypes:b})]}),Number(r)===1&&e.jsx(h,{url:p}),Number(r)===2&&e.jsx(g,{componentName:"Legend"})]})};function c(r){return s||m("ComponentReference",!1),s.Provider||m("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(d,{title:"Components/Legend/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=316-3599"},jest:["Legend.test.tsx"]}}),`
`,e.jsx(u,{children:e.jsx(s.Provider,{value:n,children:e.jsx(L,{})})})]})}function lr(r={}){const{wrapper:o}={...l(),...r.components};return o?e.jsx(o,{...r,children:e.jsx(c,{...r})}):c()}function m(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lr as default};
