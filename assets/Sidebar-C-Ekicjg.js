import{r as h,j as t}from"./iframe-CabGkCS_.js";import{u as b,M as f,U as g}from"./blocks-CL9uMvdw.js";import{P as S,T as C,C as n}from"./Tests-CETZHIke.js";import{S as p}from"./index-cuNpqYDb.js";import{s as m,H as I,E as o}from"./Header-B_Y03Jmf.js";import{F as v}from"./FigmaEmbed-C9zu61uC.js";/* empty css               */import{T as i}from"./index-DKLt4VjB.js";import{a as k}from"./argsTypes-locH4aaI.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cy26E_gj.js";import"./index-CxsAFT6-.js";import"./index-BAQWJ3Cp.js";import"./index-D-man3ZE.js";import"./index-CveYVvlQ.js";import"./useDialogFocus-D8Mp1rAO.js";import"./floating-ui.react-DkgFoXY_.js";import"./24-DlVSfyU9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-a6atPfH0.js";import"./index-jU7FiUPH.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-Csnk4ab1.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";import"./index-H8rm0Mk5.js";import"./types-TdnjS80C.js";import"./index-CMXyo3hS.js";import"./index-z35XAp2f.js";import"./index-CcSlx8rc.js";import"./usePreviewTheme-DnqOmxs3.js";import"./types-CpBSVUgC.js";import"./index-dHOd9Xjj.js";import"./index-cg1KBR_J.js";import"./index-C-HGLGr2.js";import"./index-mAz9HND2.js";import"./index-DmlP0Oj1.js";import"./index-CQOrrZZj.js";import"./index-AjqQkkXA.js";import"./colorsMapping-C6bFIk14.js";import"./index-C9m6QOua.js";import"./index-BCO9_Tb4.js";import"./useFloatingReferenceSync-DdmMbSpb.js";import"./index-CuNEDkrf.js";import"./index-BxXH5dqL.js";import"./index-O1OKMHE7.js";import"./generateUUID-M57HTP56.js";import"./index-CJ0P9QWF.js";import"./index-C0HVwN-3.js";import"./index-BtSZsOQg.js";import"./sizesMapping-D8QavrGc.js";import"./index-Dm_4FQsV.js";import"./index-C8qqPcaQ.js";import"./index-DBTaE3lf.js";import"./index-BRCIRZAT.js";import"./index-nAxxouUh.js";import"./hook-D3QhWgUH.js";import"./index-MUMe13Dy.js";import"./index-DaO1itJJ.js";import"./index-CjTJUjbJ.js";import"./index-BalXHbeC.js";import"./index-CStYGPjx.js";import"./index-CmeXreyM.js";import"./index-BPA3mrsq.js";import"./index-dM4Tg3nn.js";import"./index-DheK_T4s.js";import"./index-BVerwnUP.js";import"./index-FapY1ROb.js";import"./index-CkPb9iDR.js";import"./index-DK1NU5-u.js";import"./index-B3HmNYla.js";import"./index-DYyFBAKS.js";import"./index-DuGk7kI2.js";import"./index-a189saEz.js";import"./index-BELbf3Q-.js";import"./index-C_TYsr4Y.js";import"./index-DPawrLW8.js";import"./index-v0Q0Iav8.js";import"./index-BscQW9l0.js";import"./index-CtQMbUOI.js";import"./index-DfoBd-6L.js";import"./index-W294-UF7.js";import"./index-Bf_dHNbx.js";import"./index-CgAEe9L5.js";import"./index-Osk0gETt.js";import"./index-hB-B0nXK.js";import"./useThemeSwitcher-Cwmlxg15.js";import"./index-BIVMZlcs.js";import"./index-jvFJ4PJJ.js";import"./index-DPLdIrws.js";import"./ComboBox-ClAOCpXm.js";import"./index-BHQnFJn7.js";import"./index-7W2FBXP2.js";import"./TreeList-B6Tj82Kv.js";import"./constants-sQ2XHT_7.js";import"./index-DNxtMgyl.js";import"./copyToClipboard-BdIhqO8F.js";const s="Sidebar",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084",x=`import { useState } from 'react';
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
