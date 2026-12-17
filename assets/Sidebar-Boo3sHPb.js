import{j as t}from"./icons-CTa7H593.js";import{u as h,M as b,U as f}from"./blocks-BmaaZSto.js";import{P as g,T as S,C as n}from"./Tests-B3vUAEZ5.js";import{S as p}from"./index-6FbYjDad.js";import{r as C}from"./iframe-CKMXUIBj.js";import{s as m,H as I,E as o}from"./Header-DskoMHD-.js";import{F as v}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as k}from"./argsTypes-D00k3WLz.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./localeMapping-Cf4j9Ek8.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./index-gXlN0ytP.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-DgsosPl_.js";import"./index-CvKyvlB-.js";import"./index-CPNEMPC8.js";import"./index-CnvcX4VB.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-xzecbNka.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="Sidebar",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084",x=`import { useState } from 'react';
import { Sidebar, Typography } from '@nlmk/ds-2.0';

const sections = {
  shift: 'Журнал смены',
  acceptance: 'Приёмка партии',
  sampling: 'Отбор проб',
  reference: 'Справочники'
};

const App = () => {
  const [currentPath, setCurrentPath] = useState('shift');
  return (
    <div style={{ display: 'flex', position: 'relative', transform: 'translateZ(0)', overflow: 'hidden', height: 400, width: '100%' }}>
      <Sidebar orientation="vertical" style={{ height: '100%' }}
        defaultMenuOpen={!window.matchMedia('(max-width: 767px)').matches}
        keyboardNavigation currentPath={currentPath} systemName="Рабочее место мастера" isShowUserControl={false}>
        <Sidebar.MenuItem path="shift" label={sections.shift} icon="IconKovsh32" position="top" onClick={() => setCurrentPath('shift')} />
        <Sidebar.MenuItem path="quality" label="Контроль качества" icon="IconChartDonut32" position="top">
          <Sidebar.SubmenuItem path="acceptance" label={sections.acceptance} onClick={() => setCurrentPath('acceptance')} />
          <Sidebar.SubmenuItem path="sampling" label={sections.sampling} onClick={() => setCurrentPath('sampling')} />
        </Sidebar.MenuItem>
        <Sidebar.MenuItem path="reference" label={sections.reference} icon="IconInfoOutlined32" position="bottom" onClick={() => setCurrentPath('reference')} />
      </Sidebar>
      <div style={{ padding: 16 }}><Typography variant="Heading3">{sections[currentPath]}</Typography></div>
    </div>
  );
};
export default App;`,y=`import { useState } from 'react';
import { Sidebar } from '@nlmk/ds-2.0';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPath, setCurrentPath] = useState('dashboard');

  return (
    <div style={{ backgroundColor: 'var(--unique-background)', width: '100%', position: 'relative', height: 400, overflow: 'hidden', transform: 'translateZ(0)' }}>
      <Sidebar
        style={{ height: 400 }}
        keyboardNavigation
        orientation="vertical"
        variant="burger"
        currentPath={currentPath}
        isLoggedIn={isLoggedIn}
        defaultMenuOpen={!window.matchMedia('(max-width: 767px)').matches}
        overlay
        isShowUserControl={false}
        onLogin={() => setIsLoggedIn(true)}
        onLogout={() => setIsLoggedIn(false)}
      >
        <Sidebar.Avatar imageSrc="" />
        <Sidebar.MenuItem path="dashboard" label="Дашборд" position="top" icon="IconKovsh32" onClick={() => setCurrentPath('dashboard')} />
        <Sidebar.MenuItem path="reports" label="Отчеты" position="top" icon="IconChartDonut32" onClick={() => setCurrentPath('reports')}>
          <Sidebar.SubmenuItem path="daily" label="Ежедневные" onClick={() => setCurrentPath('daily')} />
          <Sidebar.SubmenuItem path="weekly" label="Недельные" onClick={() => setCurrentPath('weekly')} />
        </Sidebar.MenuItem>
        <Sidebar.MenuItem path="help" label="Помощь" position="bottom" icon="IconInfoOutlined32" onClick={() => setCurrentPath('help')} />
      </Sidebar>
    </div>
  );
};

export default App;`,P=`import { useState } from 'react';
import { Sidebar } from '@nlmk/ds-2.0';

const App = () => {
  const [currentPath, setCurrentPath] = useState('dashboard');

  return (
    <div style={{ backgroundColor: 'var(--unique-background)', width: '100%', position: 'relative', height: 400, overflow: 'hidden', transform: 'translateZ(0)' }}>
      <Sidebar
        style={{ height: 400 }}
        keyboardNavigation
        orientation="vertical"
        currentPath={currentPath}
        defaultMenuOpen={!window.matchMedia('(max-width: 767px)').matches}
        manualExpansion
      >
        <Sidebar.MenuItem path="dashboard" label="Дашборд" position="top" icon="IconKovsh32" onClick={() => setCurrentPath('dashboard')} />
        <Sidebar.MenuItem path="reports" label="Отчеты" position="top" icon="IconChartDonut32" onClick={() => setCurrentPath('reports')}>
          <Sidebar.SubmenuItem path="daily" label="Ежедневные" onClick={() => setCurrentPath('daily')} />
          <Sidebar.SubmenuItem path="weekly" label="Недельные" onClick={() => setCurrentPath('weekly')} />
        </Sidebar.MenuItem>
      </Sidebar>
    </div>
  );
};

export default App;`,w=`import { useState } from 'react';
import { Sidebar } from '@nlmk/ds-2.0';

const menuItems = [
  { path: 'shift', label: 'Журнал смены', icon: 'IconKovsh32' },
  { path: 'plan', label: 'План производства', icon: 'IconChartDonut32' },
  { path: 'units', label: 'Оборудование', icon: 'IconLightningStroke32' },
  { path: 'sites', label: 'Площадки', icon: 'IconMapPinaltOutlined32' },
  { path: 'reports', label: 'Отчёты по сменам', icon: 'IconChartDonut32' },
  { path: 'reference', label: 'Справочники', icon: 'IconInfoOutlined32' }
];

const App = () => {
  const [currentPath, setCurrentPath] = useState('shift');

  return (
    <div style={{ backgroundColor: 'var(--unique-background)', width: '100%', position: 'relative', height: 400, overflow: 'hidden', transform: 'translateZ(0)' }}>
      <Sidebar
        style={{ height: 400 }}
        keyboardNavigation
        orientation="vertical"
        currentPath={currentPath}
        defaultMenuOpen={!window.matchMedia('(max-width: 767px)').matches}
        isLoggedIn
        userName="Иван"
        userSurname="Иванов"
        systemName="НЛМК"
        isShowUserControl={false}
      >
        <Sidebar.Avatar size="s" imageSrc="" />
        {menuItems.map(item => (
          <Sidebar.MenuItem
            key={item.path}
            path={item.path}
            label={item.label}
            position="top"
            icon={item.icon}
            onClick={() => setCurrentPath(item.path)}
          />
        ))}
        <Sidebar.MenuItem
          path="resources"
          label="Ресурсы"
          position="bottom"
          icon="IconInfoOutlined32"
          onClick={() => setCurrentPath('resources')}
        />
      </Sidebar>
    </div>
  );
};

export default App;`,M=()=>{const[e,r]=C.useState(0),a=u=>e===u;return t.jsxs("div",{className:m.wrapper,children:[t.jsx(I,{title:s,description:"Sidebar используется для навигации по разделам приложения и поддерживает вложенные пункты меню, избранное, режимы отображения и пользовательский блок.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:c}),t.jsx("div",{className:m.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:a(0),onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:a(1),onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:a(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(o,{stacked:!0,minHeight:440,description:"Базовый пример боковой навигации с вложенными разделами.",code:x}),t.jsx(o,{stacked:!0,minHeight:440,description:"Режим burger с overlay и управлением видимостью пользовательского блока.",code:y}),t.jsx(o,{stacked:!0,minHeight:440,description:"Режим manualExpansion: развернутый сайдбар сворачивается только по кнопке, а клик вне меню закрывает только подменю.",code:P}),t.jsx(o,{stacked:!0,minHeight:440,description:"Длинное меню: пользовательский блок закреплён под шапкой, прокручиваются только пункты меню.",code:w}),t.jsx(g,{argsTypes:k})]}),e==1&&t.jsx(v,{url:c}),e==2&&t.jsx(S,{componentName:s})]})};function d(e){return n||l("ComponentReference",!1),n.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(b,{title:"Components/Sidebar/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084"},jest:["Sidebar.test.tsx"]}}),`
`,t.jsx(f,{children:t.jsx(n.Provider,{value:p,children:t.jsx(M,{})})})]})}function Se(e={}){const{wrapper:r}={...h(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(d,{...e})}):d()}function l(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Se as default};
