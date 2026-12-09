import{j as e}from"./icons-Bxu0fHTk.js";import{u as c,M as d,U as u}from"./blocks-BVi8fu1i.js";import{P as b,T as v,C as a}from"./Tests-B9Lz38xR.js";import{A as n}from"./index-VuwvyZyn.js";import{r as f}from"./iframe-CnslZqWi.js";import{s as r,H as g,E as o}from"./Header-B-iapbzz.js";import{F as h}from"./FigmaEmbed-BAq65vY8.js";import{T as i}from"./index-COjEWgVk.js";import{a as x}from"./argsTypes-BFr6lVn-.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-CnPuLgkO.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321918",C="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Autocomplete",S=`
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
`,e.jsx(u,{children:e.jsx(a.Provider,{value:n,children:e.jsx(G,{})})})]})}function xt(t={}){const{wrapper:l}={...c(),...t.components};return l?e.jsx(l,{...t,children:e.jsx(m,{...t})}):m()}function p(t,l){throw new Error("Expected "+(l?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xt as default};
