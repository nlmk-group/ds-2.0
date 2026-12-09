import{j as t}from"./icons-Bxu0fHTk.js";import{u as b,M as c,U as l}from"./blocks-BVi8fu1i.js";import{P as d,T,C as r}from"./Tests-B9Lz38xR.js";import{T as o}from"./index-COjEWgVk.js";import{r as v}from"./iframe-CnslZqWi.js";import{s,H as x,E as i}from"./Header-B-iapbzz.js";import{F as g}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{t as y,a as u}from"./argsTypes-DfTqFit5.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-DVxCwWzN.js";import"./IconFrame-DhQHX0SH.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=45-1167",f=()=>{const[e,a]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(x,{title:"Tabs",description:"Tabs — компонент навигации по связанным разделам интерфейса. Поддерживает compound pattern, бейджи, иконки, горизонтальную прокрутку и вертикальную ориентацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Tabs",figmaLink:p}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>a(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>a(1)}),t.jsx(o.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>a(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовое использование: переключение активной вкладки, бейдж и подсказка с иконкой.",code:`import { Tabs, Typography, Box } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <Tabs>
        <Tabs.Tab label="Входящие" active={activeTab === 0} onClick={() => setActiveTab(0)} />
        <Tabs.Tab label="Мои папки" active={activeTab === 1} onClick={() => setActiveTab(1)} />
        <Tabs.Tab
          label="Спам"
          active={activeTab === 2}
          onClick={() => setActiveTab(2)}
          hasBadge={true}
          badgeChildren="91"
        >
          <Tabs.Tooltip
            render={<Typography variant="Caption-Medium" color="var(--steel-90)">Сюда вы можете добавить текст-подсказку для компонента</Typography>}
          >
            <Tabs.Icon name="IconInfoOutlined16" containerSize={16} htmlColor="var(--steel-90)" />
          </Tabs.Tooltip>
        </Tabs.Tab>
      </Tabs>

      <Box width={350}>
        {activeTab === 0 && <Typography variant="Heading4" color="var(--steel-90)">Входящие</Typography>}
        {activeTab === 1 && <Typography variant="Heading4" color="var(--steel-90)">Мои папки</Typography>}
        {activeTab === 2 && <Typography variant="Heading4" color="var(--steel-90)">Папка со спамом</Typography>}
      </Box>
    </>
  );
};

export default App;
`}),t.jsx(i,{description:"Индикатор активной вкладки сверху через indicatorPosition='top'.",code:`import { useState } from 'react';
import { Tabs, Typography } from '@nlmk/ds-2.0';

const App = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Входящие', 'Мои папки', 'Спам', 'Черновики'];

  return (
    <>
      <div style={{ padding: '8px' }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {tabs[activeTab]}
        </Typography>
      </div>
      <Tabs indicatorPosition="top">
        {tabs.map((label, index) => (
          <Tabs.Tab
            key={label}
            label={label}
            active={activeTab === index}
            onClick={() => setActiveTab(index)}
          />
        ))}
      </Tabs>
    </>
  );
};

export default App;
`}),t.jsx(i,{description:"Автоматическая прокрутка со стрелками навигации при переполнении контейнера. Работает через ResizeObserver без дополнительных пропов.",code:`import { Tabs } from '@nlmk/ds-2.0';
import { useState } from 'react';

const tabLabels = [
  'Профиль',
  'Уведомления',
  'История',
  'Документы',
  'Платежи',
  'Интеграции',
  'Доступы',
  'Логи'
];

// Прокрутка работает автоматически: компонент через ResizeObserver
// отслеживает переполнение и сам показывает стрелки навигации.
// Проп scrollable передавать НЕ нужно.
const App = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{ maxWidth: 480, padding: '0 48px', marginInline: -20 }}>
      <Tabs>
        {tabLabels.map((label, index) => (
          <Tabs.Tab key={label} label={label} active={activeTab === index} onClick={() => setActiveTab(index)} />
        ))}
      </Tabs>
    </div>
  );
};

export default App;
`}),t.jsx(i,{description:"Вертикальные табы с расположением слева от контента.",code:`import { useState } from 'react';
import { Tabs, Typography, ETabsOrientation, ETabsTabPosition } from '@nlmk/ds-2.0';

const App = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Входящие', 'Мои папки', 'Спам', 'Черновики'];

  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.left}>
        {tabs.map((label, index) => (
          <Tabs.Tab
            key={label}
            label={label}
            active={activeTab === index}
            onClick={() => setActiveTab(index)}
          />
        ))}
      </Tabs>
      <div style={{ padding: '8px', width: 200 }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {tabs[activeTab]}
        </Typography>
      </div>
    </div>
  );
};

export default App;
`}),t.jsx(i,{description:"Вертикальные табы с расположением справа от контента.",code:`import { useState } from 'react';
import { Tabs, Typography, ETabsOrientation, ETabsTabPosition } from '@nlmk/ds-2.0';

const App = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Входящие', 'Мои папки', 'Черновики'];

  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      <div style={{ padding: '8px', width: 200 }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {tabs[activeTab]}
        </Typography>
      </div>
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.right}>
        {tabs.map((label, index) => (
          <Tabs.Tab
            key={label}
            label={label}
            active={activeTab === index}
            onClick={() => setActiveTab(index)}
          />
        ))}
      </Tabs>
    </div>
  );
};

export default App;
`}),t.jsx(d,{argsTypes:u,related:[{name:"Tabs.Tab",component:o.Tab,args:y}]})]}),Number(e)==1&&t.jsx(g,{url:p}),Number(e)==2&&t.jsx(T,{componentName:"Tabs"})]})};function n(e){return r||m("ComponentReference",!1),r.Provider||m("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(c,{title:"Components/Tabs/Info",component:o,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=45-1167"},jest:["Tabs.test.tsx"]}}),`
`,t.jsx(l,{children:t.jsx(r.Provider,{value:o,children:t.jsx(f,{})})})]})}function le(e={}){const{wrapper:a}={...b(),...e.components};return a?t.jsx(a,{...e,children:t.jsx(n,{...e})}):n()}function m(e,a){throw new Error("Expected "+(a?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{le as default};
