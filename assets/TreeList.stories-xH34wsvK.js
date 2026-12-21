import{j as e,r as N}from"./iframe-C6o54-al.js";import"./index-OXxp8_ry.js";import{B as L}from"./index-9JwVWYRz.js";import"./index-xOuBM5Az.js";import{D as r,E as x,F as s,l as j,G as w}from"./index-C5Cg0Mtw.js";import"./index-CnITh6yk.js";import{T as n}from"./TreeList-C2XomeGR.js";import{B as S}from"./index-hzsFB6kn.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-CzrJcCSQ.js";import"./getIcon-DMNz7NhM.js";import"./index-DHlI1LRU.js";import"./16-D2P7sa6N.js";import"./16-CS5jalDx.js";import"./index-DsTgJoxj.js";import"./index-D-D7MA8s.js";const F="TreeList-module__wrapper___a2BFO",I={wrapper:F},v=()=>e.jsxs("div",{style:{display:"flex",gap:12},children:[e.jsx(S,{type:"button",onClick:()=>console.log("Edit"),iconButton:e.jsx(j,{}),variant:"secondary",color:"ghost",size:"s",title:"Edit"}),e.jsx(S,{type:"button",onClick:()=>console.log("Delete"),iconButton:e.jsx(w,{}),variant:"secondary",color:"ghost",size:"s",title:"Delete"})]}),d=[{key:"0-0",title:"Производство стали",rightSideControls:e.jsx(v,{}),children:[{key:"0-0-0",title:"Конвертерный цех",children:[{key:"0-0-0-0",title:"Конвертер №1"},{key:"0-0-0-1",title:"Конвертер №2"},{key:"0-0-0-2",title:"МНЛЗ №3"}]},{key:"0-0-1",title:"Электросталеплавильный цех",children:[{key:"0-0-1-0",title:"ДСП №1"},{key:"0-0-1-1",title:"МНЛЗ №4"}]}]},{key:"0-1",title:"Прокатное производство",children:[{key:"0-1-0",title:"Цех горячей прокатки",children:[{key:"0-1-0-0",title:"Стан 2000"},{key:"0-1-0-1",title:"Нагревательные печи"}]},{key:"0-1-1",title:"Цех холодной прокатки",children:[{key:"0-1-1-0",title:"Стан 1400"},{key:"0-1-1-1",title:"Травильная линия"}]}]},{key:"0-2",title:"Вспомогательное производство",children:[{key:"0-2-0",title:"Кислородный цех"},{key:"0-2-1",title:"Энергетический цех"}]}],C=[{key:"0-0",title:"Производство стали",icon:e.jsx(s,{}),rightSideControls:e.jsx(v,{}),children:[{key:"0-0-0",title:"Конвертерный цех",icon:e.jsx(s,{}),children:[{key:"0-0-0-0",title:"Конвертер №1",icon:e.jsx(r,{}),children:[]},{key:"0-0-0-1",title:"Конвертер №2 (заблокирован)",icon:e.jsx(x,{}),disabled:!0},{key:"0-0-0-2",title:"МНЛЗ №3 (нельзя перетаскивать)",icon:e.jsx(r,{}),disableDraggable:!0}]},{key:"0-0-1",title:"Электросталеплавильный цех (полностью заблокирован)",icon:e.jsx(x,{}),disabled:!0,children:[{key:"0-0-1-0",title:"ДСП №1",icon:e.jsx(r,{})},{key:"0-0-1-1",title:"МНЛЗ №4",icon:e.jsx(r,{})}]}]},{key:"0-1",title:"Прокатное производство",icon:e.jsx(s,{}),children:[{key:"0-1-0",title:"Цех горячей прокатки",icon:e.jsx(s,{}),children:[{key:"0-1-0-0",title:"Стан 2000",icon:e.jsx(r,{})},{key:"0-1-0-1",title:"Нагревательные печи (нельзя перетаскивать)",icon:e.jsx(r,{}),disableDraggable:!0}]},{key:"0-1-1",title:"Цех холодной прокатки",icon:e.jsx(s,{}),children:[{key:"0-1-1-0",title:"Стан 1400",icon:e.jsx(r,{})},{key:"0-1-1-1",title:"Травильная линия (заблокирована)",icon:e.jsx(x,{}),disabled:!0}]}]},{key:"0-2",title:"Вспомогательное производство",icon:e.jsx(s,{}),disableDraggable:!0,children:[{key:"0-2-0",title:"Кислородный цех",icon:e.jsx(r,{})},{key:"0-2-1",title:"Энергетический цех",icon:e.jsx(r,{})}]}],f=u=>e.jsx("div",{className:I.wrapper,children:e.jsx(u,{})}),ee={title:"Components/TreeList/Stories",component:n,decorators:[f],parameters:{actions:{argTypesRegex:"^on.*"}}},c=u=>{const[i,l]=N.useState(d),t=o=>{console.log("SelectedNodeEvent: ",o)},A=o=>{console.log("onDataAfterDrag: ",o),l(o)},B=o=>{console.log("Drag start event: ",o.event)},a=o=>{console.log("Drag end event; ",o.event)};return e.jsx(n,{data:i,checkable:u.checkable,draggable:u.draggable,rowHeight:u.rowHeight,onSelectedNode:t,onDataAfterDrag:A,onDragStart:B,onDragEnd:a})};c.args={checkable:!0,draggable:!0,rowHeight:"s"};c.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};c.storyName="Дерево · TreeList";const D=()=>e.jsx(n,{data:d,checkable:!0,rowHeight:"s"});D.storyName="TreeList только с чекбоксами";D.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const g=()=>e.jsx(n,{data:d,draggable:!0,rowHeight:"s"});g.storyName="TreeList с drag-n-drop";g.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const m=()=>e.jsx(n,{data:d,checkableSimple:!0,rowHeight:"s"});m.storyName="TreeList с простыми чекбоксами";m.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const y=()=>e.jsxs(L,{flexDirection:"column",gap:"20px",children:[e.jsxs("div",{children:[e.jsx("h4",{children:"Размер XS"}),e.jsx(n,{data:d,checkable:!0,rowHeight:"xs"})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"Размер S"}),e.jsx(n,{data:d,checkable:!0,rowHeight:"s"})]}),e.jsxs("div",{children:[e.jsx("h4",{children:"Размер M"}),e.jsx(n,{data:d,checkable:!0,rowHeight:"m"})]})]});y.storyName="TreeList с разными размерами строк";y.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const E=()=>{const[u,i]=N.useState(C),l=a=>{console.log("SelectedNodeEvent: ",a)},t=a=>{console.log("onDataAfterDrag: ",a),i(a)},A=a=>{console.log("Drag start event: ",a.event)},B=a=>{console.log("Drag end event: ",a.event)};return e.jsx(n,{data:u,checkable:!0,draggable:!0,rowHeight:"s",onSelectedNode:l,onDataAfterDrag:t,onDragStart:A,onDragEnd:B})};E.storyName="TreeList с комплексным примером";E.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const k=()=>{const u=[{key:"0-0",title:"Папка проекта",icon:e.jsx(s,{}),children:[{key:"0-0-0",title:"Файл документации",icon:e.jsx(r,{})},{key:"0-0-1",title:"Файл конфигурации",icon:e.jsx(r,{})}]},{key:"0-1",title:"Папка с исходным кодом",icon:e.jsx(s,{}),children:[{key:"0-1-0",title:"Главный файл",icon:e.jsx(r,{})}]},{key:"0-2",title:"Узел без иконки (стандартная стрелка)",children:[{key:"0-2-0",title:"Дочерний элемент"}]}];return e.jsx(n,{data:u,rowHeight:"s"})};k.storyName="TreeList с кастомными иконками";k.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const p=()=>{const u=[{key:"0-0",title:"Обычный узел (можно перетаскивать)",children:[{key:"0-0-0",title:"Дочерний узел"},{key:"0-0-1",title:"Еще один дочерний узел"}]},{key:"0-1",title:"Узел с блокировкой перетаскивания",disableDraggable:!0,children:[{key:"0-1-0",title:"Дочерний узел"}]},{key:"0-2",title:"Секция без перетаскивания",disableDraggable:!0,children:[{key:"0-2-0",title:"Обычный дочерний узел (можно перетаскивать)",children:[{key:"0-2-0-0",title:"Внук"}]},{key:"0-2-1",title:"Заблокированный дочерний узел",disableDraggable:!0}]}];return e.jsx(n,{data:u,draggable:!0,rowHeight:"s"})};p.storyName="TreeList с блокировкой перетаскивания";p.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const h=()=>{const u=[{key:"0-0",title:"Обычный узел",children:[{key:"0-0-0",title:"Подчиненный узел"},{key:"0-0-1",title:"Заблокированный узел",disabled:!0}]},{key:"0-1",title:"Полностью заблокированный раздел",disabled:!0,children:[{key:"0-1-0",title:"Дочерний узел 1"},{key:"0-1-1",title:"Дочерний узел 2"}]}];return e.jsx(n,{data:u,checkable:!0,draggable:!0,rowHeight:"s"})};h.storyName="TreeList с заблокированными узлами";h.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const T=()=>{const u=t=>{console.log("onDrop вызван с деталями:"),console.log("- Ключ перетаскиваемого узла:",t.dragNode.key),console.log("- Ключ целевого узла:",t.node.key),console.log("- Позиция сброса:",t.dropPosition),console.log("- Сброшен между узлами:",t.dropToGap),console.log("- Все ключи перетаскиваемых узлов:",t.dragNodesKeys),console.log("- Полный объект события:",t)},i=t=>{console.log("onDataAfterDrag - новые данные:",t)},l=[{key:"0-0",title:"Перетащите меня в другой узел",children:[{key:"0-0-0",title:"Дочерний узел 1"},{key:"0-0-1",title:"Дочерний узел 2"}]},{key:"0-1",title:"Целевой узел для перетаскивания",children:[{key:"0-1-0",title:"Существующий дочерний узел"}]},{key:"0-2",title:"Еще один целевой узел"}];return e.jsx("div",{children:e.jsx(n,{data:l,draggable:!0,rowHeight:"s",onDrop:u,onDataAfterDrag:i})})};T.storyName="TreeList с onDrop callback";T.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const b=()=>{const[u,i]=N.useState([{key:"0",title:"Корневой узел 1",children:[{key:"0-0",title:"Дочерний 1.1"},{key:"0-1",title:"Дочерний 1.2"},{key:"0-2",title:"Дочерний 1.3 с детьми",children:[{key:"0-2-0",title:"Внук 1.3.1"},{key:"0-2-1",title:"Внук 1.3.2"}]}]},{key:"1",title:"Корневой узел 2",children:[{key:"1-0",title:"Дочерний 2.1"},{key:"1-1",title:"Дочерний 2.2"}]},{key:"2",title:"Корневой узел 3 (без детей)"}]),l=t=>{console.log("Обновленные данные после перетаскивания:",t),i(t)};return e.jsx("div",{children:e.jsx(n,{data:u,draggable:!0,sameLevelDragOnly:!0,rowHeight:"s",onDataAfterDrag:l,initialExpandedKeys:["0","1","0-2"]})})};b.storyName="TreeList с ограничением DnD на одном уровне";b.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const ue=["TreeListDefault","TreeListCheckableOnly","TreeListDraggableOnly","TreeListSimpleCheckboxes","TreeListSizes","TreeListWithEnhancements","TreeListCustomIcons","TreeListDragDisabled","TreeListDisabledNodes","TreeListWithOnDrop","TreeListSameLevelDragOnly"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argTypes: TTreeListProps): JSX.Element => {
  const [data, setData] = useState(DEFAULT_TREE_DATA);
  const onSelectedNode = (e: TSelectedNodeEvent) => {
    console.log('SelectedNodeEvent: ', e);
  };
  const onDataAfterDrag = (newData: TNodeItem[]) => {
    console.log('onDataAfterDrag: ', newData);
    setData(newData);
  };
  const onDragStart = (e: TDragEvent) => {
    console.log('Drag start event: ', e.event);
  };
  const onDragEnd = (e: TDragEvent) => {
    console.log('Drag end event; ', e.event);
  };
  return <TreeList data={data} checkable={argTypes.checkable} draggable={argTypes.draggable} rowHeight={argTypes.rowHeight} onSelectedNode={onSelectedNode} onDataAfterDrag={onDataAfterDrag} onDragStart={onDragStart} onDragEnd={onDragEnd} />;
}`,...c.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:'(): JSX.Element => <TreeList data={DEFAULT_TREE_DATA} checkable rowHeight="s" />',...D.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:'(): JSX.Element => <TreeList data={DEFAULT_TREE_DATA} draggable rowHeight="s" />',...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:'(): JSX.Element => <TreeList data={DEFAULT_TREE_DATA} checkableSimple rowHeight="s" />',...m.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(): JSX.Element => <Box flexDirection="column" gap="20px">
    <div>
      <h4>Размер XS</h4>
      <TreeList data={DEFAULT_TREE_DATA} checkable rowHeight="xs" />
    </div>
    <div>
      <h4>Размер S</h4>
      <TreeList data={DEFAULT_TREE_DATA} checkable rowHeight="s" />
    </div>
    <div>
      <h4>Размер M</h4>
      <TreeList data={DEFAULT_TREE_DATA} checkable rowHeight="m" />
    </div>
  </Box>`,...y.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [data, setData] = useState(ENHANCED_TREE_DATA);
  const onSelectedNode = (e: TSelectedNodeEvent) => {
    console.log('SelectedNodeEvent: ', e);
  };
  const onDataAfterDrag = (newData: TNodeItem[]) => {
    console.log('onDataAfterDrag: ', newData);
    setData(newData);
  };
  const onDragStart = (e: TDragEvent) => {
    console.log('Drag start event: ', e.event);
  };
  const onDragEnd = (e: TDragEvent) => {
    console.log('Drag end event: ', e.event);
  };
  return <TreeList data={data} checkable draggable rowHeight="s" onSelectedNode={onSelectedNode} onDataAfterDrag={onDataAfterDrag} onDragStart={onDragStart} onDragEnd={onDragEnd} />;
}`,...E.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const iconsData: TNodeItem[] = [{
    key: '0-0',
    title: 'Папка проекта',
    icon: <IconFolderFilled24 />,
    children: [{
      key: '0-0-0',
      title: 'Файл документации',
      icon: <IconCircleOutlined24 />
    }, {
      key: '0-0-1',
      title: 'Файл конфигурации',
      icon: <IconCircleOutlined24 />
    }]
  }, {
    key: '0-1',
    title: 'Папка с исходным кодом',
    icon: <IconFolderFilled24 />,
    children: [{
      key: '0-1-0',
      title: 'Главный файл',
      icon: <IconCircleOutlined24 />
    }]
  }, {
    key: '0-2',
    title: 'Узел без иконки (стандартная стрелка)',
    children: [{
      key: '0-2-0',
      title: 'Дочерний элемент'
    }]
  }];
  return <TreeList data={iconsData} rowHeight="s" />;
}`,...k.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const dragDisabledData: TNodeItem[] = [{
    key: '0-0',
    title: 'Обычный узел (можно перетаскивать)',
    children: [{
      key: '0-0-0',
      title: 'Дочерний узел'
    } as TNodeItem, {
      key: '0-0-1',
      title: 'Еще один дочерний узел'
    } as TNodeItem]
  }, {
    key: '0-1',
    title: 'Узел с блокировкой перетаскивания',
    disableDraggable: true,
    children: [{
      key: '0-1-0',
      title: 'Дочерний узел'
    } as TNodeItem]
  }, {
    key: '0-2',
    title: 'Секция без перетаскивания',
    disableDraggable: true,
    children: [{
      key: '0-2-0',
      title: 'Обычный дочерний узел (можно перетаскивать)',
      children: [{
        key: '0-2-0-0',
        title: 'Внук'
      } as TNodeItem]
    } as TNodeItem, {
      key: '0-2-1',
      title: 'Заблокированный дочерний узел',
      disableDraggable: true
    } as TNodeItem]
  }];
  return <TreeList data={dragDisabledData} draggable rowHeight="s" />;
}`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const disabledData: TNodeItem[] = [{
    key: '0-0',
    title: 'Обычный узел',
    children: [{
      key: '0-0-0',
      title: 'Подчиненный узел'
    }, {
      key: '0-0-1',
      title: 'Заблокированный узел',
      disabled: true
    }]
  }, {
    key: '0-1',
    title: 'Полностью заблокированный раздел',
    disabled: true,
    children: [{
      key: '0-1-0',
      title: 'Дочерний узел 1'
    }, {
      key: '0-1-1',
      title: 'Дочерний узел 2'
    }]
  }];
  return <TreeList data={disabledData} checkable draggable rowHeight="s" />;
}`,...h.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const onDrop = (dropEvent: TDropEvent) => {
    console.log('onDrop вызван с деталями:');
    console.log('- Ключ перетаскиваемого узла:', dropEvent.dragNode.key);
    console.log('- Ключ целевого узла:', dropEvent.node.key);
    console.log('- Позиция сброса:', dropEvent.dropPosition);
    console.log('- Сброшен между узлами:', dropEvent.dropToGap);
    console.log('- Все ключи перетаскиваемых узлов:', dropEvent.dragNodesKeys);
    console.log('- Полный объект события:', dropEvent);
  };
  const onDataAfterDrag = (newData: TNodeItem[]) => {
    console.log('onDataAfterDrag - новые данные:', newData);
  };
  const simpleData: TNodeItem[] = [{
    key: '0-0',
    title: 'Перетащите меня в другой узел',
    children: [{
      key: '0-0-0',
      title: 'Дочерний узел 1'
    } as TNodeItem, {
      key: '0-0-1',
      title: 'Дочерний узел 2'
    } as TNodeItem]
  } as TNodeItem, {
    key: '0-1',
    title: 'Целевой узел для перетаскивания',
    children: [{
      key: '0-1-0',
      title: 'Существующий дочерний узел'
    } as TNodeItem]
  } as TNodeItem, {
    key: '0-2',
    title: 'Еще один целевой узел'
  } as TNodeItem];
  return <div>
      <TreeList data={simpleData} draggable rowHeight="s" onDrop={onDrop} onDataAfterDrag={onDataAfterDrag} />
    </div>;
}`,...T.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [data, setData] = useState<TNodeItem[]>([{
    key: '0',
    title: 'Корневой узел 1',
    children: [{
      key: '0-0',
      title: 'Дочерний 1.1'
    } as TNodeItem, {
      key: '0-1',
      title: 'Дочерний 1.2'
    } as TNodeItem, {
      key: '0-2',
      title: 'Дочерний 1.3 с детьми',
      children: [{
        key: '0-2-0',
        title: 'Внук 1.3.1'
      } as TNodeItem, {
        key: '0-2-1',
        title: 'Внук 1.3.2'
      } as TNodeItem]
    } as TNodeItem]
  } as TNodeItem, {
    key: '1',
    title: 'Корневой узел 2',
    children: [{
      key: '1-0',
      title: 'Дочерний 2.1'
    } as TNodeItem, {
      key: '1-1',
      title: 'Дочерний 2.2'
    } as TNodeItem]
  } as TNodeItem, {
    key: '2',
    title: 'Корневой узел 3 (без детей)'
  } as TNodeItem]);
  const onDataAfterDrag = (newData: TNodeItem[]) => {
    console.log('Обновленные данные после перетаскивания:', newData);
    setData(newData);
  };
  return <div>
      <TreeList data={data} draggable sameLevelDragOnly rowHeight="s" onDataAfterDrag={onDataAfterDrag} initialExpandedKeys={['0', '1', '0-2']} />
    </div>;
}`,...b.parameters?.docs?.source}}};export{D as TreeListCheckableOnly,k as TreeListCustomIcons,c as TreeListDefault,h as TreeListDisabledNodes,p as TreeListDragDisabled,g as TreeListDraggableOnly,b as TreeListSameLevelDragOnly,m as TreeListSimpleCheckboxes,y as TreeListSizes,E as TreeListWithEnhancements,T as TreeListWithOnDrop,ue as __namedExportsOrder,ee as default};
