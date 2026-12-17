import{j as o}from"./icons-BVTK_0fk.js";import{u as n,M as b,U as c}from"./blocks-BVZXo54B.js";import{P as x,T as C,C as m}from"./Tests-6hm_MZZJ.js";import{r as h}from"./iframe-CWxoAwKP.js";import{s,H as g,E as i}from"./Header-BZNi_Na9.js";import{F as u}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as r}from"./index-3GPezEHN.js";import{a as f}from"./argsTypes-Cp1atgSO.js";import{C as p}from"./ComboBox-DqJGOGWi.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";import"./index-Dz_5XJTT.js";const l="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=594-273525",B="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/ComboBox",j=`import { ComboBox, ComboList } from '@nlmk/ds-2.0';

const items = [
  { id: '1', label: 'Опция 1' },
  { id: '2', label: 'Опция 2' },
  { id: '3', label: 'Опция 3' }
];

export default () => (
  <ComboBox label="Одиночный выбор">
    <ComboList
      items={items}
      onChange={(selected) => console.log(selected)}
      isMultiple={false}
    />
  </ComboBox>
);`,L=`import { ComboBox, ComboList } from '@nlmk/ds-2.0';

const items = [
  { id: '1', label: 'Лист стальной' },
  { id: '2', label: 'Прокат сортовой' },
  { id: '3', label: 'Труба профильная' },
  { id: '4', label: 'Арматура' }
];

export default () => (
  <ComboBox label="Множественный выбор">
    <ComboList
      items={items}
      isMultiple
      isSearch
      isCheckAll
      onChange={(selected) => console.log(selected)}
    />
  </ComboBox>
);`,w=`import { ComboBox, ComboGroupList } from '@nlmk/ds-2.0';

const items = [
  { id: '1', label: 'Лист 2 мм', groupId: 'sheets', groupLabel: 'Листы' },
  { id: '2', label: 'Лист 3 мм', groupId: 'sheets', groupLabel: 'Листы' },
  { id: '3', label: 'Труба 40x40', groupId: 'pipes', groupLabel: 'Трубы' },
  { id: '4', label: 'Труба 60x60', groupId: 'pipes', groupLabel: 'Трубы' }
];

export default () => (
  <ComboBox label="Группированный список">
    <ComboGroupList
      items={items}
      isMultiple
      isSearch
      onChange={(selected) => console.log(selected)}
    />
  </ComboBox>
);`,k=`import { ComboBox, ComboTreeList } from '@nlmk/ds-2.0';

const items = [
  {
    id: 'metallurgy',
    label: 'Металлургия',
    children: [
      { id: 'steelmaking', label: 'Сталеплавильное производство' },
      { id: 'rolling', label: 'Прокатное производство' }
    ]
  },
  {
    id: 'logistics',
    label: 'Логистика',
    children: [
      { id: 'warehouse', label: 'Склад' },
      { id: 'delivery', label: 'Доставка' }
    ]
  }
];

export default () => (
  <ComboBox label="Древовидный список" autoExpandOnSearch>
    <ComboTreeList
      items={items}
      isMultiple
      isSearch
      isCheckAll
      onChange={(selected) => console.log(selected)}
    />
  </ComboBox>
);`,v=`import { ComboBox, ComboList } from '@nlmk/ds-2.0';

const items = [
  { id: '1', label: 'Пункт 1' },
  { id: '2', label: 'Пункт 2' }
];

export default () => (
  <>
    <ComboBox label="Отключённый ComboBox" isDisabled>
      <ComboList items={items} />
    </ComboBox>

    <div style={{ height: 12 }} />

    <ComboBox
      label="Кастомизация контейнера и dropdown"
      className="custom-combobox"
      style={{ maxWidth: 420 }}
      dropdownStyle={{ maxHeight: 260 }}
      inputStyle={{ borderColor: 'var(--brand-sapphire-60)' }}
    >
      <ComboList items={items} isSearch />
    </ComboBox>
  </>
);`,y=`import { ComboBox, ComboList } from '@nlmk/ds-2.0';

const items = [
  { id: '1', label: 'Пункт 1' },
  { id: '2', label: 'Пункт 2' },
  { id: '3', label: 'Пункт 3' }
];

export default () => (
  <div style={{ height: 260, overflow: 'hidden' }}>
    <ComboBox
      label="Resize и портал"
      isResize
      withPortal
      portalContainerId="root"
      dropdownWidth={420}
      dropdownMinHeight={180}
    >
      <ComboList items={items} isSearch />
    </ComboBox>
  </div>
);`,M=()=>{const[t,e]=h.useState(0);return o.jsxs("div",{className:s.wrapper,children:[o.jsx(g,{title:"ComboBox",description:"ComboBox предназначен для выбора значений из выпадающего списка с расширенными сценариями работы. Компонент поддерживает поиск, множественный выбор, группировку, дерево и настройку поведения dropdown.",isStable:!0,codeLink:B,figmaLink:l}),o.jsx("div",{className:s.tabs,children:o.jsxs(r,{children:[o.jsx(r.Tab,{label:"Разработчику",active:t===0,onClick:()=>e(0)}),o.jsx(r.Tab,{label:"Дизайнеру",active:t===1,onClick:()=>e(1)}),o.jsx(r.Tab,{label:"Тестирование",active:t===2,onClick:()=>e(2)})]})}),t===0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{minHeight:500,description:"Базовый ComboBox с одиночным выбором.",code:j}),o.jsx(i,{minHeight:500,description:"Множественный выбор с поиском и чекбоксом «Выбрать все».",code:L}),o.jsx(i,{minHeight:500,description:"Группированный список через ComboGroupList.",code:w}),o.jsx(i,{minHeight:500,description:"Древовидный список через ComboTreeList.",code:k}),o.jsx(i,{minHeight:500,description:"Состояние disabled и кастомизация через style/className.",code:v}),o.jsx(i,{minHeight:500,description:"Управление dropdown через isResize, withPortal и размеры.",code:y}),o.jsx(x,{argsTypes:f})]}),t===1&&o.jsx(u,{url:l}),t===2&&o.jsx(C,{componentName:"ComboBox"})]})};function a(t){return m||d("ComponentReference",!1),m.Provider||d("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(b,{title:"Components/ComboBox/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=594-273525"},jest:["ComboBox.test.tsx"]}}),`
`,o.jsx(c,{children:o.jsx(m.Provider,{value:p,children:o.jsx(M,{})})})]})}function ft(t={}){const{wrapper:e}={...n(),...t.components};return e?o.jsx(e,{...t,children:o.jsx(a,{...t})}):a()}function d(t,e){throw new Error("Expected "+(e?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ft as default};
