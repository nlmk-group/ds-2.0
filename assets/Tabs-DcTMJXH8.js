import{j as t}from"./icons-BBmS8kV3.js";import{u as b,M as c,U as l}from"./blocks-KjokNA_c.js";import{P as d,T,C as r}from"./Tests-nYmf37QA.js";import{T as o}from"./index-C5FkhLuA.js";import{r as v}from"./iframe-BKmc9y2H.js";import{s,H as x,E as i}from"./Header-Bnd9vDEc.js";import{F as g}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{t as y,a as u}from"./argsTypes-DMAAxhew.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-C2lrAaNz.js";import"./IconFrame-VQdVOthk.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=45-1167",f=()=>{const[e,a]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(x,{title:"Tabs",description:"Tabs — компонент навигации по связанным разделам интерфейса. Поддерживает compound pattern, бейджи, иконки, горизонтальную прокрутку и вертикальную ориентацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Tabs",figmaLink:p}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>a(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>a(1)}),t.jsx(o.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>a(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовое использование: переключение активной вкладки, бейдж и подсказка с иконкой.",code:`import { Tabs, Typography, Box } from '@nlmk/ds-2.0';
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
`,t.jsx(l,{children:t.jsx(r.Provider,{value:o,children:t.jsx(f,{})})})]})}function ve(e={}){const{wrapper:a}={...b(),...e.components};return a?t.jsx(a,{...e,children:t.jsx(n,{...e})}):n()}function m(e,a){throw new Error("Expected "+(a?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ve as default};
