import{j as a,r as s}from"./iframe-DD-KNQMR.js";import{E as y}from"./index-DNqTmbVA.js";import{T as t,a as g,b as x}from"./index-BH6pLuzk.js";import{T as n}from"./index-wEUvWrkx.js";import{a as E}from"./argsTypes-DLWaC1l1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-oSx86ezw.js";import"./index-BbL7bnoe.js";import"./index-IbxHml48.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-2094vHXJ.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";import"./index-BJ3tL48f.js";import"./index-BsIy1idt.js";import"./generateUUID-M57HTP56.js";const j="Tabs-stories-module__wrapper___JIaiC",C={wrapper:j,"scrollable-wrapper":"Tabs-stories-module__scrollable-wrapper___gsg7u"},A=e=>a.jsx("div",{className:C.wrapper,children:a.jsx(e,{})}),la={title:"Components/Tabs/Stories",component:t,decorators:[A],argTypes:E},l=e=>{const[u,r]=s.useState(0);return a.jsxs("div",{children:[a.jsxs(t,{children:[a.jsx(t.Tab,{...e,label:"Входящие",active:Number(u)===0,onClick:()=>r(0)}),a.jsx(t.Tab,{...e,label:"Черновики",active:Number(u)===1,onClick:()=>r(1)})]}),Number(u)==0&&a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:"Входящие"}),Number(u)==1&&a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:"Черновики"})]})};l.storyName="Вкладки · Tabs";l.args={hasBadge:!0,hasIcon:!0,badgeChildren:"11",badgeColor:y.brand};const c=e=>{const[u,r]=s.useState(0);return a.jsxs("div",{children:[a.jsxs(t,{children:[a.jsx(t.Tab,{...e,label:"Входящие",active:Number(u)===0,onClick:()=>r(0)}),a.jsx(t.Tab,{...e,label:"Мои папки",active:Number(u)===1,onClick:()=>r(1)}),a.jsx(t.Tab,{...e,label:"Спам",active:Number(u)===2,hasBadge:!0,onClick:()=>r(2),badgeChildren:10,badgeColor:y.brand,children:a.jsx(t.Tooltip,{render:a.jsx(n,{variant:"Caption-Medium",children:"Сюда вы можете добавить текст подсказу для компонента"}),children:a.jsx(t.Icon,{name:"IconInfoOutlined16",containerSize:16,htmlColor:"var(--steel-50)"})})}),a.jsx(t.Tab,{...e,label:"Черновики",active:Number(u)===3,onClick:()=>r(3)})]}),Number(u)==0&&a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:"Входящие"}),Number(u)==1&&a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:"Мои папки"}),Number(u)==2&&a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:"Спам"}),Number(u)==3&&a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:"Черновики"})]})};c.storyName="Дефолтные табы";const h=[{value:0,label:"Входящие"},{value:1,label:"Мои папки"},{value:2,label:"Спам",tooltip:"Сюда вы можете добавить текст подсказу для компонента"},{value:3,label:"Черновики"},{value:4,label:"Отправленные"},{value:5,label:"Избранное"},{value:6,label:"Отмеченное"},{value:7,label:"Коллекция"}],b=e=>{const[u,r]=s.useState(0);return a.jsxs("div",{className:C["scrollable-wrapper"],children:[a.jsx(t,{children:h.map(i=>s.createElement(t.Tab,{...e,key:i.label,label:i.label,active:i.value===Number(u),onClick:()=>r(i.value)},i.tooltip?a.jsx(t.Tooltip,{render:a.jsx(n,{variant:"Caption-Medium",children:i.tooltip}),children:a.jsx(t.Icon,{name:"IconInfoOutlined16",containerSize:16,htmlColor:"var(--steel-50)"})}):void 0))}),h.map(i=>Number(u)===i.value&&a.jsx("div",{style:{marginTop:"10px"},children:a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:i.label},i.label)}))]})};b.storyName="Табы с автоматическим скроллом при переполнении";const T=()=>{const[e,u]=s.useState(0);return a.jsxs("div",{children:[a.jsx("div",{style:{padding:"8px"},children:a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:["Входящие","Мои папки","Спам","Черновики"][e]})}),a.jsxs(t,{indicatorPosition:"top",children:[a.jsx(t.Tab,{label:"Входящие",active:e===0,onClick:()=>u(0)}),a.jsx(t.Tab,{label:"Мои папки",active:e===1,onClick:()=>u(1)}),a.jsx(t.Tab,{label:"Спам",active:e===2,onClick:()=>u(2)}),a.jsx(t.Tab,{label:"Черновики",active:e===3,onClick:()=>u(3)})]})]})};T.storyName="Табы с индикатором сверху";const p=()=>{const[e,u]=s.useState(0);return a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[a.jsxs(t,{orientation:x.vertical,tabPosition:g.left,children:[a.jsx(t.Tab,{label:"Входящие",active:e===0,onClick:()=>u(0)}),a.jsx(t.Tab,{label:"Мои папки",active:e===1,onClick:()=>u(1)}),a.jsx(t.Tab,{label:"Спам",active:e===2,onClick:()=>u(2),hasBadge:!0,badgeChildren:"91",badgeColor:y.brand}),a.jsx(t.Tab,{label:"Черновики",active:e===3,onClick:()=>u(3)})]}),a.jsx("div",{style:{padding:"8px",width:200},children:a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:["Входящие","Мои папки","Спам","Черновики"][e]})})]})};p.storyName="Вертикальные табы слева от контента";const v=()=>{const[e,u]=s.useState(0);return a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[a.jsx("div",{style:{padding:"8px",width:200},children:a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:["Входящие","Мои папки","Черновики"][e]})}),a.jsxs(t,{orientation:x.vertical,tabPosition:g.right,children:[a.jsx(t.Tab,{label:"Входящие",active:e===0,onClick:()=>u(0)}),a.jsx(t.Tab,{label:"Мои папки",active:e===1,onClick:()=>u(1)}),a.jsx(t.Tab,{label:"Черновики",active:e===2,onClick:()=>u(2)})]})]})};v.storyName="Вертикальные табы справа от контента";const d=()=>{const[e,u]=s.useState(0),r=["Входящие сообщения и уведомления","Мои папки и документы","Спам и нежелательная почта","Черновики"];return a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[a.jsx(t,{orientation:x.vertical,tabPosition:g.left,children:r.map((i,o)=>a.jsx(t.Tab,{label:i,active:e===o,onClick:()=>u(o)},i))}),a.jsx("div",{style:{padding:"8px",width:280},children:a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:r[e]})})]})};d.storyName="Вертикальные табы с переносом длинного текста";const m=()=>{const[e,u]=s.useState(0),r=["Входящие сообщения и уведомления","Мои папки и документы","Спам и нежелательная почта","Черновики"];return a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[a.jsx(t,{orientation:x.vertical,tabPosition:g.left,maxTabWidth:180,children:r.map((i,o)=>a.jsx(t.Tab,{label:i,active:e===o,onClick:()=>u(o)},i))}),a.jsx("div",{style:{padding:"8px",width:280},children:a.jsx(n,{variant:"Heading4",color:"var(--steel-90)",children:r[e]})})]})};m.storyName="Вертикальные табы (ellipsis с maxTabWidth)";const oa=["TabDefault","TabsDefault","TabsScrollable","TabsTopIndicator","TabsVerticalLeft","TabsVerticalRight","TabsVerticalWrap","TabsVerticalEllipsis"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: ITabProps): JSX.Element => {
  const [activeTab, setActiveTab] = useState(0);
  return <div>
      <Tabs>
        <Tabs.Tab {...args} label="Входящие" active={0 === Number(activeTab)} onClick={() => setActiveTab(0)} />
        <Tabs.Tab {...args} label="Черновики" active={1 === Number(activeTab)} onClick={() => setActiveTab(1)} />
      </Tabs>
      {Number(activeTab) == 0 && <Typography variant="Heading4" color="var(--steel-90)">
          Входящие
        </Typography>}
      {Number(activeTab) == 1 && <Typography variant="Heading4" color="var(--steel-90)">
          Черновики
        </Typography>}
    </div>;
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: ITabProps): JSX.Element => {
  const [activeTab, setActiveTab] = useState(0);
  return <div>
      <Tabs>
        <Tabs.Tab {...args} label="Входящие" active={0 === Number(activeTab)} onClick={() => setActiveTab(0)} />
        <Tabs.Tab {...args} label="Мои папки" active={1 === Number(activeTab)} onClick={() => setActiveTab(1)} />
        <Tabs.Tab {...args} label="Спам" active={2 === Number(activeTab)} hasBadge={true} onClick={() => setActiveTab(2)} badgeChildren={10} badgeColor={EBadgeColors.brand}>
          <Tabs.Tooltip render={<Typography variant="Caption-Medium">Сюда вы можете добавить текст подсказу для компонента</Typography>}>
            <Tabs.Icon name="IconInfoOutlined16" containerSize={16} htmlColor="var(--steel-50)" />
          </Tabs.Tooltip>
        </Tabs.Tab>
        <Tabs.Tab {...args} label="Черновики" active={3 === Number(activeTab)} onClick={() => setActiveTab(3)} />
      </Tabs>

      {Number(activeTab) == 0 && <Typography variant="Heading4" color="var(--steel-90)">
          Входящие
        </Typography>}
      {Number(activeTab) == 1 && <Typography variant="Heading4" color="var(--steel-90)">
          Мои папки
        </Typography>}
      {Number(activeTab) == 2 && <Typography variant="Heading4" color="var(--steel-90)">
          Спам
        </Typography>}
      {Number(activeTab) == 3 && <Typography variant="Heading4" color="var(--steel-90)">
          Черновики
        </Typography>}
    </div>;
}`,...c.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: ITabProps) => {
  const [activeTab, setActiveTab] = useState(0);
  return <div className={style['scrollable-wrapper']}>
      <Tabs>
        {tabItems.map(item => <Tabs.Tab {...args} key={item.label} label={item.label} active={item.value === Number(activeTab)} onClick={() => setActiveTab(item.value)}>
            {item.tooltip ? <Tabs.Tooltip render={<Typography variant="Caption-Medium">{item.tooltip}</Typography>}>
                <Tabs.Icon name="IconInfoOutlined16" containerSize={16} htmlColor="var(--steel-50)" />
              </Tabs.Tooltip> : undefined}
          </Tabs.Tab>)}
      </Tabs>

      {tabItems.map(item => Number(activeTab) === item.value && <div style={{
      marginTop: '10px'
    }}>
              <Typography variant="Heading4" color="var(--steel-90)" key={item.label}>
                {item.label}
              </Typography>
            </div>)}
    </div>;
}`,...b.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
  const [activeTab, setActiveTab] = useState(0);
  return <div>
      <div style={{
      padding: '8px'
    }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {['Входящие', 'Мои папки', 'Спам', 'Черновики'][activeTab]}
        </Typography>
      </div>
      <Tabs indicatorPosition="top">
        <Tabs.Tab label="Входящие" active={activeTab === 0} onClick={() => setActiveTab(0)} />
        <Tabs.Tab label="Мои папки" active={activeTab === 1} onClick={() => setActiveTab(1)} />
        <Tabs.Tab label="Спам" active={activeTab === 2} onClick={() => setActiveTab(2)} />
        <Tabs.Tab label="Черновики" active={activeTab === 3} onClick={() => setActiveTab(3)} />
      </Tabs>
    </div>;
}`,...T.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const [activeTab, setActiveTab] = useState(0);
  return <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px'
  }}>
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.left}>
        <Tabs.Tab label="Входящие" active={activeTab === 0} onClick={() => setActiveTab(0)} />
        <Tabs.Tab label="Мои папки" active={activeTab === 1} onClick={() => setActiveTab(1)} />
        <Tabs.Tab label="Спам" active={activeTab === 2} onClick={() => setActiveTab(2)} hasBadge badgeChildren="91" badgeColor={EBadgeColors.brand} />
        <Tabs.Tab label="Черновики" active={activeTab === 3} onClick={() => setActiveTab(3)} />
      </Tabs>
      <div style={{
      padding: '8px',
      width: 200
    }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {['Входящие', 'Мои папки', 'Спам', 'Черновики'][activeTab]}
        </Typography>
      </div>
    </div>;
}`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const [activeTab, setActiveTab] = useState(0);
  return <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px'
  }}>
      <div style={{
      padding: '8px',
      width: 200
    }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {['Входящие', 'Мои папки', 'Черновики'][activeTab]}
        </Typography>
      </div>
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.right}>
        <Tabs.Tab label="Входящие" active={activeTab === 0} onClick={() => setActiveTab(0)} />
        <Tabs.Tab label="Мои папки" active={activeTab === 1} onClick={() => setActiveTab(1)} />
        <Tabs.Tab label="Черновики" active={activeTab === 2} onClick={() => setActiveTab(2)} />
      </Tabs>
    </div>;
}`,...v.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const [activeTab, setActiveTab] = useState(0);
  const items = ['Входящие сообщения и уведомления', 'Мои папки и документы', 'Спам и нежелательная почта', 'Черновики'];
  return <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px'
  }}>
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.left}>
        {items.map((label, index) => <Tabs.Tab key={label} label={label} active={activeTab === index} onClick={() => setActiveTab(index)} />)}
      </Tabs>
      <div style={{
      padding: '8px',
      width: 280
    }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {items[activeTab]}
        </Typography>
      </div>
    </div>;
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const [activeTab, setActiveTab] = useState(0);
  const items = ['Входящие сообщения и уведомления', 'Мои папки и документы', 'Спам и нежелательная почта', 'Черновики'];
  return <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px'
  }}>
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.left} maxTabWidth={180}>
        {items.map((label, index) => <Tabs.Tab key={label} label={label} active={activeTab === index} onClick={() => setActiveTab(index)} />)}
      </Tabs>
      <div style={{
      padding: '8px',
      width: 280
    }}>
        <Typography variant="Heading4" color="var(--steel-90)">
          {items[activeTab]}
        </Typography>
      </div>
    </div>;
}`,...m.parameters?.docs?.source}}};export{l as TabDefault,c as TabsDefault,b as TabsScrollable,T as TabsTopIndicator,m as TabsVerticalEllipsis,p as TabsVerticalLeft,v as TabsVerticalRight,d as TabsVerticalWrap,oa as __namedExportsOrder,la as default};
