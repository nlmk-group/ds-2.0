import{j as e}from"./icons-BBmS8kV3.js";import{u as c,M as d,U as u}from"./blocks-KjokNA_c.js";import{P as b,T as v,C as a}from"./Tests-nYmf37QA.js";import{A as n}from"./index-CUN-8Rhf.js";import{r as f}from"./iframe-BKmc9y2H.js";import{s as r,H as g,E as o}from"./Header-Bnd9vDEc.js";import{F as h}from"./FigmaEmbed-BM6GO43p.js";import{T as i}from"./index-C5FkhLuA.js";import{a as x}from"./argsTypes-BFr6lVn-.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-BOaJBi47.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-321918",C="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Autocomplete",S=`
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
`,e.jsx(u,{children:e.jsx(a.Provider,{value:n,children:e.jsx(G,{})})})]})}function yt(t={}){const{wrapper:l}={...c(),...t.components};return l?e.jsx(l,{...t,children:e.jsx(m,{...t})}):m()}function p(t,l){throw new Error("Expected "+(l?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{yt as default};
