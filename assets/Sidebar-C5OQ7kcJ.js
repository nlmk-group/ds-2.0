import{j as t}from"./icons-BVTK_0fk.js";import{u as h,M as b,U as f}from"./blocks-BVZXo54B.js";import{P as g,T as S,C as n}from"./Tests-6hm_MZZJ.js";import{S as p}from"./index-DyX-Kusz.js";import{r as C}from"./iframe-CWxoAwKP.js";import{s as m,H as I,E as o}from"./Header-BZNi_Na9.js";import{F as v}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as k}from"./argsTypes-C7tGFxQS.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./localeMapping-Cf4j9Ek8.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-Cfl-MaiH.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-GlRDMW7K.js";import"./index-BRYqqX4V.js";import"./index-stI1vMI5.js";import"./index-cJ0ZjySX.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-B9YvP2KV.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="Sidebar",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084",x=`import { useState } from 'react';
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
