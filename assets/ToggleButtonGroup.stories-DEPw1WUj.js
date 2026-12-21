import{j as u,r as d}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import"./index-B_jgpl5Z.js";import{x as h,y as T}from"./index-CLasVnjv.js";import"./index-BycpSs2U.js";import{T as o}from"./index-DxnTh_8p.js";import{T as m}from"./index-B_kLj5F2.js";import{a as x}from"./argsTypes-f9MbkLSM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-HRl3pzl6.js";import"./index-AbuWGOmL.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./getIcon-lKcvsspS.js";import"./index-B8M7GG67.js";import"./index-B_SA9IgH.js";import"./index-Dq0Ir8Fv.js";import"./generateUUID-M57HTP56.js";import"./24-DB30eFyM.js";import"./sizesMapping-D8QavrGc.js";const _="ToggleButtonGroup-module__wrapper___JUjVm",G="ToggleButtonGroup-module__group___vfgAS",v="ToggleButtonGroup-module__sizes___8CdZH",y="ToggleButtonGroup-module__sizeRow___zZMIq",j="ToggleButtonGroup-module__iconLabel___BU-Bb",b="ToggleButtonGroup-module__list___L4hVA",f="ToggleButtonGroup-module__cards___4pZUI",s={wrapper:_,group:G,sizes:v,sizeRow:y,iconLabel:j,list:b,cards:f},K={title:"Components/ToggleButtonGroup/Stories",component:o,decorators:[t=>u.jsx("div",{className:s.wrapper,children:u.jsx(t,{})})],argTypes:x},E=["День","Неделя","Месяц"];function B(t){const[i,e]=d.useState("Неделя");return u.jsx(o,{...t,children:E.map(r=>u.jsx(o.Button,{active:i===r,onClick:()=>e(r),children:u.jsx(o.Button.Label,{children:r})},r))})}const c=t=>u.jsxs("div",{role:"group","aria-label":"Период отчёта",className:s.group,children:[u.jsx(m,{variant:"Body2-Medium",children:"Период отчёта"}),u.jsx(B,{...t})]});c.storyName="Выбор периода отчёта";const n=()=>u.jsx("div",{className:s.sizes,children:["m","s"].map(t=>u.jsxs("div",{role:"group","aria-label":t==="m"?"Стандартный размер":"Компактный размер",className:s.sizeRow,children:[u.jsx(m,{variant:"Body2",children:t==="m"?"Стандартный · M":"Компактный · S"}),u.jsx(B,{size:t})]},t))});n.storyName="Стандартный и компактный размеры";const p=[{title:"Сверить маркировку",done:!1},{title:"Отобрать пробы",done:!1},{title:"Подписать паспорт партии",done:!0}],a=()=>{const[t,i]=d.useState(!1);return u.jsxs("div",{className:s.group,children:[u.jsx("div",{role:"group","aria-label":"Вид заданий",children:u.jsx(o,{children:[{label:"Список",icon:u.jsx(h,{}),cards:!1,hint:"По одному заданию в строке"},{label:"Карточки",icon:u.jsx(T,{}),cards:!0,hint:"Задания в соседних колонках"}].map(e=>u.jsx(o.Button,{active:t===e.cards,onClick:()=>i(e.cards),children:u.jsx(o.Button.Tooltip,{render:e.hint,children:u.jsxs("span",{className:s.iconLabel,children:[u.jsx(o.Button.Icon,{children:e.icon}),u.jsx(o.Button.Label,{children:e.label})]})})},e.label))})}),u.jsx("ul",{className:t?s.cards:s.list,children:p.map(e=>u.jsx("li",{children:e.title},e.title))})]})};a.storyName="Иконки и подсказки · Вид заданий";const l=()=>{const[t,i]=d.useState(!1);return u.jsxs("div",{className:s.group,children:[u.jsx("div",{role:"group","aria-label":"Статус заданий",children:u.jsx(o,{children:[!1,!0].map(e=>u.jsxs(o.Button,{active:t===e,onClick:()=>i(e),children:[u.jsx(o.Button.Label,{children:e?"Готово":"В работе"}),u.jsx(o.Button.Badge,{children:p.filter(r=>r.done===e).length})]},String(e)))})}),u.jsx("ul",{className:s.list,children:p.filter(e=>e.done===t).map(e=>u.jsx("li",{children:e.title},e.title))})]})};l.storyName="Счётчики · Задания по статусу";const g={controls:{disable:!0}};n.parameters=g;a.parameters=g;l.parameters=g;const Q=["DefaultBtnGroup","BtnGroupSizes","BtnGroupIcon","BtnGroupIconBadge"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: IToggleButtonGroupProps) => <div role="group" aria-label="Период отчёта" className={styles.group}>
    <Typography variant="Body2-Medium">Период отчёта</Typography>
    <PeriodSelector {...args} />
  </div>`,...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => <div className={styles.sizes}>
    {(['m', 's'] as const).map(size => <div key={size} role="group" aria-label={size === 'm' ? 'Стандартный размер' : 'Компактный размер'} className={styles.sizeRow}>
        <Typography variant="Body2">{size === 'm' ? 'Стандартный · M' : 'Компактный · S'}</Typography>
        <PeriodSelector size={size} />
      </div>)}
  </div>`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  const [cards, setCards] = useState(false);
  return <div className={styles.group}>
      <div role="group" aria-label="Вид заданий">
        <ToggleButtonGroup>
          {[{
          label: 'Список',
          icon: <IconListAltOutlined24 />,
          cards: false,
          hint: 'По одному заданию в строке'
        }, {
          label: 'Карточки',
          icon: <IconTableChart24 />,
          cards: true,
          hint: 'Задания в соседних колонках'
        }].map(view => <ToggleButtonGroup.Button key={view.label} active={cards === view.cards} onClick={() => setCards(view.cards)}>
              <ToggleButtonGroup.Button.Tooltip render={view.hint}>
                <span className={styles.iconLabel}>
                  <ToggleButtonGroup.Button.Icon>{view.icon}</ToggleButtonGroup.Button.Icon>
                  <ToggleButtonGroup.Button.Label>{view.label}</ToggleButtonGroup.Button.Label>
                </span>
              </ToggleButtonGroup.Button.Tooltip>
            </ToggleButtonGroup.Button>)}
        </ToggleButtonGroup>
      </div>
      <ul className={cards ? styles.cards : styles.list}>
        {tasks.map(task => <li key={task.title}>{task.title}</li>)}
      </ul>
    </div>;
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const [done, setDone] = useState(false);
  return <div className={styles.group}>
      <div role="group" aria-label="Статус заданий">
        <ToggleButtonGroup>
          {[false, true].map(value => <ToggleButtonGroup.Button key={String(value)} active={done === value} onClick={() => setDone(value)}>
              <ToggleButtonGroup.Button.Label>{value ? 'Готово' : 'В работе'}</ToggleButtonGroup.Button.Label>
              <ToggleButtonGroup.Button.Badge>
                {tasks.filter(task => task.done === value).length}
              </ToggleButtonGroup.Button.Badge>
            </ToggleButtonGroup.Button>)}
        </ToggleButtonGroup>
      </div>
      <ul className={styles.list}>
        {tasks.filter(task => task.done === done).map(task => <li key={task.title}>{task.title}</li>)}
      </ul>
    </div>;
}`,...l.parameters?.docs?.source}}};export{a as BtnGroupIcon,l as BtnGroupIconBadge,n as BtnGroupSizes,c as DefaultBtnGroup,Q as __namedExportsOrder,K as default};
