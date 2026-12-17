import{j as e}from"./icons-BVTK_0fk.js";import{u as c,M as d,U as u}from"./blocks-BVZXo54B.js";import{P as b,T as v,C as a}from"./Tests-6hm_MZZJ.js";import{A as n}from"./index-C_jNUwkt.js";import{r as f}from"./iframe-CWxoAwKP.js";import{s as r,H as g,E as o}from"./Header-BZNi_Na9.js";import{F as h}from"./FigmaEmbed-CYXHmJoM.js";import{T as i}from"./index-3GPezEHN.js";import{a as x}from"./argsTypes-BFr6lVn-.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-C6CLn-qN.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321918",C="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Autocomplete",S=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' },
  { id: 6, value: 'steel_ladle', label: 'Сталеразливочный ковш' },
  { id: 7, value: 'continuous_casting', label: 'Машина непрерывного литья' },
  { id: 8, value: 'electric_furnace', label: 'Электродуговая печь' },
  { id: 9, value: 'oxygen_plant', label: 'Кислородная станция' },
  { id: 10, value: 'heat_treatment', label: 'Термическая обработка' }
];

export default function App() {
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();
  return (
    <Autocomplete
      items={options}
      selected={selected}
      onChange={setSelected}
      nameGetter={item => item.label || ''}
      label="Autocomplete по умолчанию"
    />
  );
};
`,y=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState, useCallback } from 'react';

const defaultOptions = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
];

export default function WithCreateItemExample() {
  const [items, setItems] = useState(defaultOptions);
  const [selectedItem, setSelectedItem] = useState();

  const handleCreateItem = (value) => {
    const newItem = {
      id: items.length + 1,
      value: value.toLowerCase().replace(/\\s+/g, '_'),
      label: value
    };

    setItems(prev => [...prev, newItem]);
    setSelectedItem(newItem);
  };

  return (
    <Autocomplete
      items={items}
      selected={selectedItem}
      nameGetter={(item) => item.label || ''}
      onChange={setSelectedItem}
      onCreateItem={handleCreateItem}
      createItemText={(value) => \`Создать новый элемент: \${value}\`}
      label="Autocomplete с созданием нового элемента"
      placeholder="Введите название или создайте новый элемент"
    />
  );
}
`,_=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' },
  { id: 6, value: 'steel_ladle', label: 'Сталеразливочный ковш' },
  { id: 7, value: 'continuous_casting', label: 'Машина непрерывного литья' },
  { id: 8, value: 'electric_furnace', label: 'Электродуговая печь' },
  { id: 9, value: 'oxygen_plant', label: 'Кислородная станция' },
  { id: 10, value: 'heat_treatment', label: 'Термическая обработка' }
];

export default function CustomTotalTextExample() {
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();
  return (
    <Autocomplete
      items={options}
      selected={selected}
      onChange={setSelected}
      nameGetter={item => item.label || ''}
      totalText="Найдено:"
      label="Autocomplete с кастомным текстом 'Total'"
    />
  );
};
`,A=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState, useCallback } from 'react';

const defaultOptions = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' },
  { id: 6, value: 'steel_ladle', label: 'Сталеразливочный ковш' },
  { id: 7, value: 'continuous_casting', label: 'Машина непрерывного литья' },
  { id: 8, value: 'electric_furnace', label: 'Электродуговая печь' },
  { id: 9, value: 'oxygen_plant', label: 'Кислородная станция' },
  { id: 10, value: 'heat_treatment', label: 'Термическая обработка' }
];

export default function AsyncLoadingExample() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadOptions = (query) => {
    setIsLoading(true);

    // Имитация запроса к API
    setTimeout(() => {
      const filteredItems = defaultOptions.filter(item =>
        item.label?.toLowerCase().includes(query.toLowerCase())
      );
      setItems(filteredItems);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Autocomplete
      items={items}
      nameGetter={item => item.label || ''}
      onChange={setSelected}
      selected={selected}
      isLoading={isLoading}
      onLoadOptions={handleLoadOptions}
      label="Autocomplete с асинхронной загрузкой данных"
      placeholder="Начните вводить для поиска..."
    />
  );
};
`,I=`
import { Autocomplete, Typography } from '@nlmk/ds-2.0';
import { useState, useCallback } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' },
  { id: 6, value: 'steel_ladle', label: 'Сталеразливочный ковш' },
  { id: 7, value: 'continuous_casting', label: 'Машина непрерывного литья' },
  { id: 8, value: 'electric_furnace', label: 'Электродуговая печь' },
  { id: 9, value: 'oxygen_plant', label: 'Кислородная станция' },
  { id: 10, value: 'heat_treatment', label: 'Термическая обработка' }
];

export default function CustomRenderingExample() {
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();

  const renderCustomLabel = (item) => {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Typography variant="Body-Medium" color="var(--spectrum-red-50)">
          ID: {item.id}
        </Typography>
        <Typography color="var(--steel-90)">{item.label}</Typography>
        <Typography variant="Caption-Medium" color="var(--steel-70)">
          ({item.value})
        </Typography>
      </div>
    );
  };

  return (
    <Autocomplete
      items={options}
      nameGetter={item => item.label || ''}
      onChange={setSelected}
      selected={selected}
      renderLabel={renderCustomLabel}
      label="Autocomplete с кастомным рендерингом опций"
      showTooltip={true}
    />
  );
};
`,w=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' }
];

export default function SizesExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={() => {}}
        size="xs"
        label="Размер XS"
      />

      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={() => {}}
        size="s"
        label="Размер S"
      />

      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={() => {}}
        size="m"
        label="Размер M (по умолчанию)"
      />
    </div>
  );
};
`,T=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' },
  { id: 6, value: 'steel_ladle', label: 'Сталеразливочный ковш' },
  { id: 7, value: 'continuous_casting', label: 'Машина непрерывного литья' },
  { id: 8, value: 'electric_furnace', label: 'Электродуговая печь' },
  { id: 9, value: 'oxygen_plant', label: 'Кислородная станция' },
  { id: 10, value: 'heat_treatment', label: 'Термическая обработка' }
];

export default function PortalExample() {
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();

  return (
    <div style={{ position: 'relative', overflow: 'hidden', height: '200px' }}>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        withPortal={true}
        portalContainerId="root"
        label="Autocomplete с рендерингом через портал"
      />
    </div>
  );
};
`,j=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' },
  { id: 4, value: 'sinter_plant', label: 'Агломерационная фабрика' },
  { id: 5, value: 'coke_plant', label: 'Коксовая батарея' }
];

export default function EmptyDropdownExample() {
  const [selectedWithEmpty, setSelectedWithEmpty] = useState();
  const [selectedWithoutEmpty, setSelectedWithoutEmpty] = useState();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        selected={selectedWithEmpty}
        onChange={setSelectedWithEmpty}
        showEmptyDropdown={true}
        label="С отображением пустого дропдауна (по умолчанию)"
        noResultsText="Ничего не найдено"
      />

      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        selected={selectedWithoutEmpty}
        onChange={setSelectedWithoutEmpty}
        showEmptyDropdown={false}
        label="Без отображения пустого дропдауна"
      />
    </div>
  );
};
`,E=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' }
];

export default function FieldStatesExample() {
  const [selected, setSelected] = useState(options[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        label="Отключённое поле"
        disabled={true}
      />

      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        label="Режим только чтение"
        readOnly={true}
      />

      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        label="Поле с ошибкой"
        error={true}
        helperText="Выберите значение из списка"
      />
    </div>
  );
}
`,k=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' }
];

export default function DebounceExample() {
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();
  const [query, setQuery] = useState('');

  return (
    <div>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        label="Debounce для ввода"
        debounceDelay={1200}
        onDebouncedInputChange={setQuery}
        placeholder="Введите значение"
      />
      <div style={{ marginTop: '8px', color: 'var(--steel-70)', fontSize: '12px' }}>
        Последний debounced-запрос: {query || '—'}
      </div>
    </div>
  );
}
`,L=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' }
];

const noSelectionItem = {
  id: -1,
  value: 'all',
  label: 'Все подразделения'
};

export default function NoSelectionItemExample() {
  const [selected, setSelected] = useState(noSelectionItem);

  return (
    <div>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        selected={selected}
        onChange={item => setSelected(item || noSelectionItem)}
        noSelectionItem={noSelectionItem}
        label="Кастомное пустое значение"
      />
      <div style={{ marginTop: '8px', color: 'var(--steel-70)', fontSize: '12px' }}>
        Текущее значение: {selected?.label || '—'}
      </div>
    </div>
  );
}
`,D=`
import { Autocomplete } from '@nlmk/ds-2.0';
import { useState } from 'react';

const options = [
  { id: 1, value: 'blast_furnace', label: 'Доменная печь' },
  { id: 2, value: 'converter', label: 'Конвертер' },
  { id: 3, value: 'rolling_mill', label: 'Прокатный стан' }
];

export default function TotalCountVisibilityExample() {
  const [selected, setSelected] = useState<React.ComponentProps<typeof Autocomplete>['selected']>();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        label="С отображением счётчика"
        showTotalCount={true}
      />

      <Autocomplete
        items={options}
        nameGetter={item => item.label || ''}
        onChange={setSelected}
        selected={selected}
        label="Без отображения счётчика"
        showTotalCount={false}
      />
    </div>
  );
}
`,G=()=>{const[t,l]=f.useState(0);return e.jsxs("div",{className:r.wrapper,children:[e.jsx(g,{title:"Autocomplete",isStable:!0,description:"Autocomplete помогает выбирать значение из списка с поиском по вводу. Компонент поддерживает локальную и асинхронную загрузку данных, создание новых элементов и гибкую настройку отображения списка.",codeLink:C,figmaLink:s}),e.jsx("div",{className:r.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>l(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>l(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>l(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(o,{minHeight:400,description:"Базовый Autocomplete с выбором элемента из локального списка.",code:S}),e.jsx(o,{minHeight:400,description:"Кастомизация текста счётчика через totalText.",code:_}),e.jsx(o,{minHeight:400,description:"Асинхронная загрузка опций через isLoading и onLoadOptions.",code:A}),e.jsx(o,{minHeight:400,description:"Создание нового элемента через onCreateItem и createItemText.",code:y}),e.jsx(o,{minHeight:400,description:"Кастомный рендер опций через renderLabel.",code:I}),e.jsx(o,{minHeight:400,description:"Размеры компонента: xs, s и m.",code:w}),e.jsx(o,{minHeight:400,description:"Рендер dropdown через портал: withPortal и portalContainerId.",code:T}),e.jsx(o,{minHeight:400,description:"Управление пустым dropdown через showEmptyDropdown.",code:j}),e.jsx(o,{minHeight:400,description:"Состояния поля: disabled, readOnly, error и helperText.",code:E}),e.jsx(o,{minHeight:400,description:"Debounce ввода через debounceDelay и onDebouncedInputChange.",code:k}),e.jsx(o,{minHeight:400,description:"Кастомное пустое значение через noSelectionItem.",code:L}),e.jsx(o,{minHeight:400,description:"Управление отображением счётчика через showTotalCount.",code:D}),e.jsx(b,{argsTypes:x})]}),Number(t)===1&&e.jsx(h,{url:s}),Number(t)===2&&e.jsx(v,{componentName:"Autocomplete"})]})};function m(t){return a||p("ComponentReference",!1),a.Provider||p("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(d,{title:"Components/Autocomplete/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321918"},jest:["Autocomplete.test.tsx"]}}),`
`,e.jsx(u,{children:e.jsx(a.Provider,{value:n,children:e.jsx(G,{})})})]})}function _t(t={}){const{wrapper:l}={...c(),...t.components};return l?e.jsx(l,{...t,children:e.jsx(m,{...t})}):m()}function p(t,l){throw new Error("Expected "+(l?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{_t as default};
