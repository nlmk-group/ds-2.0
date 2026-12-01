import{r as h,j as t}from"./iframe-CPNYF8eR.js";import{u as b,M as f,U as g}from"./blocks-7xFhVv0A.js";import{P as S,T as C,C as n}from"./Tests-s0sGo145.js";import{S as p}from"./index-Bri7zvjg.js";import{s as m,H as I,E as o}from"./Header-D4T4KXat.js";import{F as v}from"./FigmaEmbed-BCSt7uQX.js";/* empty css               */import{T as i}from"./index-C8nyLtxW.js";import{a as k}from"./argsTypes-BPtTmDn9.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BhIy2PRV.js";import"./index-DPmL5Bl9.js";import"./index-BJQM5OjX.js";import"./index-BLeeFkzK.js";import"./index-BY7qvb3g.js";import"./useDialogFocus-CiQlpz-k.js";import"./floating-ui.react-BD3ZbiIu.js";import"./24-DaVgx-WW.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-pgyyGwDV.js";import"./index-B1vuFiZr.js";import"./32-ClQ4j-Xc.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-BBW2MCHg.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-DLjOFB-G.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";import"./index-Cn-XUdL0.js";import"./types-TdnjS80C.js";import"./index-BeAQk2Zu.js";import"./index-9ssNqv8G.js";import"./index-DpkD4Nv2.js";import"./usePreviewTheme-rJy30OOL.js";import"./types-CpBSVUgC.js";import"./index-EIDRyD3M.js";import"./index-ByYImPmN.js";import"./index-CIAUvQqy.js";import"./index-8qtyRiUn.js";import"./index-BWtlIK-v.js";import"./index-D3_IJEjR.js";import"./index-C3hscCO8.js";import"./colorsMapping-C6bFIk14.js";import"./index-DFnlU1xM.js";import"./index-iP1xIN4Q.js";import"./useFloatingReferenceSync-BAzZRcQf.js";import"./index-BjA9QVhH.js";import"./index-3KpsSriq.js";import"./index-BRPr2GUN.js";import"./generateUUID-M57HTP56.js";import"./index-5rUKwWwi.js";import"./index-BYDd4KGB.js";import"./index-CVIoKQdn.js";import"./sizesMapping-D8QavrGc.js";import"./index-CREM2WbA.js";import"./index-DHcs9-k9.js";import"./index-suqH1Y25.js";import"./index-P5bL-c2H.js";import"./index-gvdPTPVp.js";import"./hook-Bx6rlK_c.js";import"./index-_Slqhjac.js";import"./index-CqsB0Qon.js";import"./index-Bj0MNQm-.js";import"./index-CObyf5YN.js";import"./index-DftbT5QW.js";import"./index-BBvWk5_4.js";import"./index-D7bU1yFl.js";import"./index-Am5N5GiH.js";import"./index-sHejGIbP.js";import"./index-Br7g7aoa.js";import"./index-39gJ9T98.js";import"./index-Vy5H8S05.js";import"./index-Dw1VzL2x.js";import"./index-BXNNxpns.js";import"./index-Sv-yMP71.js";import"./index-CLGAGU0Q.js";import"./index-NTqi8GPp.js";import"./index-f2gXPstN.js";import"./index-DbUgqMSE.js";import"./index-C2HXIg4v.js";import"./index-CG2ejLtT.js";import"./index-DtdCxJ05.js";import"./index-CFrWEz3q.js";import"./index-Ch8IRNAG.js";import"./index-BM1d9Yu4.js";import"./index-B9Lm0uFG.js";import"./index-DGwwD9Vo.js";import"./index-CLvPILDW.js";import"./index-DVOgYAOx.js";import"./useThemeSwitcher-DIdrnGBC.js";import"./index-D3JDCnFz.js";import"./index-Ci6s4Uwa.js";import"./index-B9qpdgz4.js";import"./ComboBox-CW1uHGVy.js";import"./index-Br_CUQYH.js";import"./index-CGO1fCbg.js";import"./TreeList-Cpy6eT8P.js";import"./constants-K7ezbZTn.js";import"./index-CSEm67XF.js";import"./copyToClipboard-BdIhqO8F.js";const s="Sidebar",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084",x=`import { useState } from 'react';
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

export default App;`,M=()=>{const[e,r]=h.useState(0),a=u=>e===u;return t.jsxs("div",{className:m.wrapper,children:[t.jsx(I,{title:s,description:"Sidebar используется для навигации по разделам приложения и поддерживает вложенные пункты меню, избранное, режимы отображения и пользовательский блок.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${s}`,figmaLink:c}),t.jsx("div",{className:m.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:a(0),onClick:()=>r(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:a(1),onClick:()=>r(1)}),t.jsx(i.Tab,{label:"Тестирование",active:a(2),onClick:()=>r(2)})]})}),e==0&&t.jsxs(t.Fragment,{children:[t.jsx(o,{stacked:!0,minHeight:440,description:"Базовый пример боковой навигации с вложенными разделами.",code:x}),t.jsx(o,{stacked:!0,minHeight:440,description:"Режим burger с overlay и управлением видимостью пользовательского блока.",code:y}),t.jsx(o,{stacked:!0,minHeight:440,description:"Режим manualExpansion: развернутый сайдбар сворачивается только по кнопке, а клик вне меню закрывает только подменю.",code:P}),t.jsx(o,{stacked:!0,minHeight:440,description:"Длинное меню: пользовательский блок закреплён под шапкой, прокручиваются только пункты меню.",code:w}),t.jsx(S,{argsTypes:k})]}),e==1&&t.jsx(v,{url:c}),e==2&&t.jsx(C,{componentName:s})]})};function d(e){return n||l("ComponentReference",!1),n.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(f,{title:"Components/Sidebar/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084"},jest:["Sidebar.test.tsx"]}}),`
`,t.jsx(g,{children:t.jsx(n.Provider,{value:p,children:t.jsx(M,{})})})]})}function Ue(e={}){const{wrapper:r}={...b(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(d,{...e})}):d()}function l(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Ue as default};
