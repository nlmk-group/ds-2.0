import{j as e}from"./icons-Bxu0fHTk.js";import{u as c,M as d,U as u}from"./blocks-BVi8fu1i.js";import{P as y,T as b,C as r}from"./Tests-B9Lz38xR.js";import{T as n}from"./TreeList-v5yaM8Eu.js";import{r as f}from"./iframe-CnslZqWi.js";import{s as l,H as g,E as a}from"./Header-B-iapbzz.js";import{F as k}from"./FigmaEmbed-BAq65vY8.js";import{T as i}from"./index-COjEWgVk.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./index-CjsGZ7pW.js";import"./index-BTs1MbMN.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const h={data:{description:"Массив данных для построения дерева",table:{type:{summary:"TNodeItem[]"}}},onSelectedNode:{description:"Callback, вызываемый при выборе узла. Возвращает информацию о выбранном узле и всех выбранных узлах",action:"выбран узел",table:{type:{summary:"(e: TSelectedNodeEvent) => void"}}},onDataAfterDrag:{description:"Callback, вызываемый после перетаскивания узла. Возвращает обновленный массив данных",action:"перемещен узел",table:{type:{summary:"(e: TNodeItem[]) => void"}}},onDragStart:{description:"Callback, вызываемый в начале перетаскивания узла. Возвращает информацию о событии и перетаскиваемом узле",action:"начало перетаскивания узла",table:{type:{summary:"(e: TDragEvent) => void"}}},onDragEnd:{description:"Callback, вызываемый в конце перетаскивания узла. Возвращает информацию о событии и перетаскиваемом узле",action:"конец перетаскивания узла",table:{type:{summary:"(e: TDragEvent) => void"}}},checkable:{description:"Включает отображение чекбоксов с каскадным выделением",table:{defaultValue:{summary:!1},type:{summary:"boolean"}},control:{type:"boolean"}},draggable:{description:"Включает возможность перетаскивания узлов",table:{defaultValue:{summary:!1},type:{summary:"boolean"}},control:{type:"boolean"}},checkableSimple:{description:"Включает отображение простых чекбоксов без каскадного выделения",table:{defaultValue:{summary:!1},type:{summary:"boolean"}},control:{type:"boolean"}},rowHeight:{description:"Определяет высоту строки узла",table:{defaultValue:{summary:"s"},type:{summary:"ERowHeight"}},options:["m","s","xs"],control:{type:"select"}},initialCheckedKeys:{description:"Массив ключей элементов, которые должны быть отмечены (выбраны) при первом рендере",table:{type:{summary:"Key[]"}}},initialExpandedKeys:{description:"Массив ключей элементов, которые должны быть развернуты при первом рендере",table:{type:{summary:"Key[]"}}}},m="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=417-86981",x=()=>{const[t,o]=f.useState(0);return e.jsxs("div",{className:l.wrapper,children:[e.jsx(g,{title:"TreeList",description:"TreeList отображает иерархические данные с поддержкой выбора, раскрытия узлов и drag-and-drop. Компонент подходит для навигации по структурированным объектам.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/TreeList",figmaLink:m}),e.jsx("div",{className:l.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(i.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(a,{minHeight:600,description:"Базовый пример с `checkable`, `draggable`, обработчиками выбора и перетаскивания.",code:`import React, { useState } from 'react';
import { TreeList, IconFolderFilled24, IconCircleOutlined24, IconWarningFilled24, IconFolderOutlined24 } from '@nlmk/ds-2.0';

const defaultTreeData = [
  {
    key: '0-0',
    title: 'Производство стали',
    icon: <IconFolderFilled24 />, // Кастомная иконка
    children: [
      {
        key: '0-0-0',
        title: 'Конвертерный цех',
        icon: <IconFolderFilled24 />,
        children: [
          {
            key: '0-0-0-0',
            title: 'Конвертер №1',
            icon: <IconCircleOutlined24 />
          },
          {
            key: '0-0-0-1',
            title: 'МНЛЗ №3 (заблокировано)',
            icon: <IconWarningFilled24 />,
            disabled: true // Полная блокировка узла
          },
          {
            key: '0-0-0-2',
            title: 'Установка ковш-печь (нельзя перетаскивать)',
            icon: <IconCircleOutlined24 />,
            disableDraggable: true // Запрет только на перетаскивание
          }
        ]
      },
      {
        key: '0-0-1',
        title: 'Электросталеплавильный цех',
        icon: <IconFolderFilled24 />,
        children: [
          {
            key: '0-0-1-0',
            title: 'ДСП №1',
            icon: <IconCircleOutlined24 />
          },
          {
            key: '0-0-1-1',
            title: 'Агрегат печь-ковш',
            icon: <IconCircleOutlined24 />
          }
        ]
      }
    ]
  },
  {
    key: '0-1',
    title: 'Прокатное производство',
    icon: <IconFolderOutlined24 />,
    children: [
      {
        key: '0-1-0',
        title: 'Цех горячей прокатки',
        icon: <IconFolderFilled24 />,
        children: [
          {
            key: '0-1-0-0',
            title: 'Стан 2000',
            icon: <IconCircleOutlined24 />
          },
          {
            key: '0-1-0-1',
            title: 'Методические печи',
            icon: <IconCircleOutlined24 />
          }
        ]
      }
    ]
  }
];

const App = () => {
  const [data, setData] = useState<React.ComponentProps<typeof TreeList>['data']>(defaultTreeData);

  return (
    <TreeList
      data={data}
      checkable
      draggable
      rowHeight="s"
      onSelectedNode={event => console.log('Выбранный узел', event)}
      onDataAfterDrag={setData}
    />
  );
};

export default App;`}),e.jsx(a,{minHeight:600,description:"Упрощенный режим выбора через `checkableSimple` с начальными выделениями и раскрытием.",code:`import React from 'react';
import { TreeList, IconFolderFilled24, IconCircleOutlined24 } from '@nlmk/ds-2.0';

const data = [
  {
    key: 'root-1',
    title: 'Служба главного энергетика',
    icon: <IconFolderFilled24 />,
    children: [
      { key: 'root-1-1', title: 'Подстанция №1', icon: <IconCircleOutlined24 /> },
      { key: 'root-1-2', title: 'Подстанция №2', icon: <IconCircleOutlined24 /> }
    ]
  },
  {
    key: 'root-2',
    title: 'Служба механика',
    icon: <IconFolderFilled24 />,
    children: [{ key: 'root-2-1', title: 'Участок диагностики', icon: <IconCircleOutlined24 /> }]
  }
];

const App = () => {
  return (
    <TreeList
      data={data}
      checkableSimple
      rowHeight="xs"
      initialExpandedKeys={['root-1']}
      initialCheckedKeys={['root-1-1']}
      onSelectedNode={(event) => console.log('selected node', event)}
    />
  );
};

export default App;`}),e.jsx(y,{argsTypes:h})]}),Number(t)===1&&e.jsx(k,{url:m}),Number(t)===2&&e.jsx(b,{componentName:"TreeList"})]})};function p(t){return r||s("ComponentReference",!1),r.Provider||s("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(d,{title:"Components/TreeList/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=417-86981"},jest:["TreeList.test.tsx"]}}),`
`,e.jsx(u,{children:e.jsx(r.Provider,{value:n,children:e.jsx(x,{})})})]})}function at(t={}){const{wrapper:o}={...c(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(p,{...t})}):p()}function s(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{at as default};
