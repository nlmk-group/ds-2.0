import{j as t}from"./icons-BVTK_0fk.js";import{u as b,M as c,U as l}from"./blocks-BVZXo54B.js";import{P as d,T,C as r}from"./Tests-6hm_MZZJ.js";import{T as o}from"./index-3GPezEHN.js";import{r as v}from"./iframe-CWxoAwKP.js";import{s,H as x,E as i}from"./Header-BZNi_Na9.js";import{F as g}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{t as y,a as u}from"./argsTypes-l0Sympk1.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./index-stI1vMI5.js";import"./IconFrame-CzrjDn7i.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=45-1167",f=()=>{const[e,a]=v.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(x,{title:"Tabs",description:"Tabs — компонент навигации по связанным разделам интерфейса. Поддерживает compound pattern, бейджи, иконки, горизонтальную прокрутку и вертикальную ориентацию.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Tabs",figmaLink:p}),t.jsx("div",{className:s.tabs,children:t.jsxs(o,{children:[t.jsx(o.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>a(0)}),t.jsx(o.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>a(1)}),t.jsx(o.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>a(2)})]})}),Number(e)==0&&t.jsxs(t.Fragment,{children:[t.jsx(i,{description:"Базовое использование: переключение активной вкладки, бейдж и подсказка с иконкой.",code:`import { Tabs, Typography, Box } from '@nlmk/ds-2.0';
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
`,t.jsx(l,{children:t.jsx(r.Provider,{value:o,children:t.jsx(f,{})})})]})}function xe(e={}){const{wrapper:a}={...b(),...e.components};return a?t.jsx(a,{...e,children:t.jsx(n,{...e})}):n()}function m(e,a){throw new Error("Expected "+(a?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xe as default};
