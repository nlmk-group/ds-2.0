import{r as h,j as t}from"./iframe-DD-KNQMR.js";import{u as b,M as f,U as g}from"./blocks-I25jMrgI.js";import{P as S,T as C,C as n}from"./Tests-BQH4TRjr.js";import{S as p}from"./index-Bfjejusd.js";import{s as m,H as I,E as o}from"./Header-BIHUxFMj.js";import{F as v}from"./FigmaEmbed-B06ydoit.js";/* empty css               */import{T as i}from"./index-BH6pLuzk.js";import{a as k}from"./argsTypes-8rnNvmbD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-oSx86ezw.js";import"./index-BbL7bnoe.js";import"./index-wEUvWrkx.js";import"./index-DNqTmbVA.js";import"./index-DEsRz4Ji.js";import"./useDialogFocus-CjEp0F7y.js";import"./floating-ui.react-D71ktba-.js";import"./24-2094vHXJ.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-D47UamL1.js";import"./index-IbxHml48.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";import"./index-CirRgzhJ.js";import"./types-TdnjS80C.js";import"./index-CJvFu9Dk.js";import"./index-TcmKbOr5.js";import"./index-DSJh1qSy.js";import"./usePreviewTheme-wZC8k2MS.js";import"./types-CpBSVUgC.js";import"./index-4QP_kr1e.js";import"./index-DNbOCLGj.js";import"./index-W5dxY5mZ.js";import"./index-BZ3qTEqC.js";import"./index-O1bn1mBz.js";import"./index-D8xuTTVz.js";import"./index-S6WA12YC.js";import"./colorsMapping-C6bFIk14.js";import"./index-HwKKEeiy.js";import"./index-DQmGgRb6.js";import"./useFloatingReferenceSync-BbAeP0xU.js";import"./index-CHjqiUR3.js";import"./index-BJ3tL48f.js";import"./index-BsIy1idt.js";import"./generateUUID-M57HTP56.js";import"./index-B9-8czDo.js";import"./index-BINArbbh.js";import"./index-B_W9lZ8j.js";import"./sizesMapping-D8QavrGc.js";import"./index-CKEGh5BY.js";import"./index-CvRiYldx.js";import"./index-QSZXlXLe.js";import"./index-B8TLO3-9.js";import"./index-CP5cshs1.js";import"./hook-MdF8X9xx.js";import"./index-CCfV7e1D.js";import"./index-BUxgENhR.js";import"./index-qIvWjUWa.js";import"./index-Cp1mfkCH.js";import"./index-BG-zVY4w.js";import"./index-B3P4UJHg.js";import"./index-CLIZdLvz.js";import"./index-Ce-f11lo.js";import"./index-D6bI4kOb.js";import"./index-BRnQ2SP2.js";import"./index-Drs_hHwe.js";import"./index-oxVkHGmi.js";import"./index-BLeK-dL3.js";import"./index-CxwVKtGS.js";import"./index-DR_wHqqy.js";import"./index-B0tIiSSk.js";import"./index-a7N1lKME.js";import"./index-obrdPO9W.js";import"./index-CIxIuxDl.js";import"./index-B_IcxGVl.js";import"./index-DcAtmZb4.js";import"./index-hNeN4L4X.js";import"./index-Omwn-eHb.js";import"./index-ClNsMnS9.js";import"./index-B9ZKGvcr.js";import"./index-Z03fbDEg.js";import"./index-BWi2K1qb.js";import"./index-CmeZwsip.js";import"./index-Bq7W_QTK.js";import"./useThemeSwitcher-bb_zjvto.js";import"./index-QabpuOF1.js";import"./index-DF6dEYdZ.js";import"./index-D-vW5_Tx.js";import"./ComboBox-DxbJD7zG.js";import"./index-BE7xfF87.js";import"./index-D2ABXNvf.js";import"./TreeList-CBsvvHgd.js";import"./constants-BA4BEMKM.js";import"./index-D48_bd6A.js";import"./copyToClipboard-BdIhqO8F.js";const s="Sidebar",c="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2084",x=`import { useState } from 'react';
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
`,t.jsx(g,{children:t.jsx(n.Provider,{value:p,children:t.jsx(M,{})})})]})}function He(e={}){const{wrapper:r}={...b(),...e.components};return r?t.jsx(r,{...e,children:t.jsx(d,{...e})}):d()}function l(e,r){throw new Error("Expected "+(r?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{He as default};
