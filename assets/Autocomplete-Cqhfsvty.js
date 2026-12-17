import{j as e}from"./icons-CTa7H593.js";import{u as c,M as d,U as u}from"./blocks-BmaaZSto.js";import{P as b,T as v,C as a}from"./Tests-B3vUAEZ5.js";import{A as n}from"./index-fCR5tYkR.js";import{r as f}from"./iframe-CKMXUIBj.js";import{s as r,H as g,E as o}from"./Header-DskoMHD-.js";import{F as h}from"./FigmaEmbed-DoTuYw3g.js";import{T as i}from"./index-CnWro7GK.js";import{a as x}from"./argsTypes-BFr6lVn-.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-B907due8.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321918",C="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Autocomplete",S=`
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
