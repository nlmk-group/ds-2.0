import{j as t}from"./icons-Bxu0fHTk.js";import{R as p}from"./iframe-CnslZqWi.js";import{B as i}from"./index-BdhlgwVE.js";import{N as s}from"./index-Ds-2XFdw.js";import{g as c}from"./styles.module-G7Q0mNs_.js";import{a as x}from"./argsTypes-Czz-eC22.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";const l=e=>t.jsx(i,{alignItems:"flex-start",justifyContent:"center",st:{minHeight:"300px",marginTop:"40px",borderRadius:"10px",padding:"24px"},className:c.wrapper,children:t.jsx(e,{})}),w={title:"Components/NotificationCard/Stories",component:s,decorators:[l],argTypes:x},d="Сервис «График отпусков». Добрый день, Иван Петрович. Мария Смирнова делегировала вам согласование графика отпусков на 2026 год по сотрудникам отдела маркетинга. Подробная информация доступна по ссылке. Обратите, пожалуйста, внимание на сроки согласования — до 30 апреля.",a=e=>{const[m,n]=p.useState(e.expanded??!1);return p.useEffect(()=>{n(e.expanded??!1)},[e.expanded]),t.jsx(i,{st:{maxWidth:772,width:"100%"},children:t.jsx(s,{title:e.title,body:e.body,timestamp:e.timestamp,unread:e.unread,showMoreLabel:e.showMoreLabel,hideLabel:e.hideLabel,expanded:m,onExpandedChange:n})})};a.storyName="Карточка уведомления · NotificationCard";a.args={title:"Планирование графика отпусков на следующий год",body:d,timestamp:"сегодня, 14:13",unread:!0,expanded:!1};const u=()=>t.jsx(i,{st:{maxWidth:772,width:"100%"},children:t.jsx(s,{title:"Заявка на отпуск одобрена",body:"Руководитель согласовал ваш отпуск с 12 по 25 мая.",timestamp:"сегодня, 14:13"})});u.storyName="Короткий текст";u.parameters={controls:{disable:!0}};const r=()=>t.jsx(i,{st:{maxWidth:772,width:"100%"},children:t.jsx(s,{title:"Новый корпоративный курс доступен для записи",body:d,timestamp:"сегодня, 14:13",unread:!0,defaultExpanded:!0})});r.storyName="NotificationCard развёрнутый контент";r.parameters={controls:{disable:!0}};const o=()=>t.jsx(i,{st:{maxWidth:772,width:"100%"},children:t.jsx(s,{title:"Справка 2-НДФЛ за 2025 год готова",body:d,timestamp:"вчера, 10:00"})});o.storyName="NotificationCard прочитанное уведомление";o.parameters={controls:{disable:!0}};const F=["DefaultNotificationCard","NotificationCardShort","NotificationCardExpanded","NotificationCardRead"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argTypes: INotificationCardProps) => {
  const [expanded, setExpanded] = React.useState<boolean>(argTypes.expanded ?? false);
  React.useEffect(() => {
    setExpanded(argTypes.expanded ?? false);
  }, [argTypes.expanded]);
  return <Box st={{
    maxWidth: 772,
    width: '100%'
  }}>
      <NotificationCard title={argTypes.title} body={argTypes.body} timestamp={argTypes.timestamp} unread={argTypes.unread} showMoreLabel={argTypes.showMoreLabel} hideLabel={argTypes.hideLabel} expanded={expanded} onExpandedChange={setExpanded} />
    </Box>;
}`,...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  return <Box st={{
    maxWidth: 772,
    width: '100%'
  }}>
      <NotificationCard title="Заявка на отпуск одобрена" body="Руководитель согласовал ваш отпуск с 12 по 25 мая." timestamp="сегодня, 14:13" />
    </Box>;
}`,...u.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  return <Box st={{
    maxWidth: 772,
    width: '100%'
  }}>
      <NotificationCard title="Новый корпоративный курс доступен для записи" body={longBody} timestamp="сегодня, 14:13" unread defaultExpanded />
    </Box>;
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
  return <Box st={{
    maxWidth: 772,
    width: '100%'
  }}>
      <NotificationCard title="Справка 2-НДФЛ за 2025 год готова" body={longBody} timestamp="вчера, 10:00" />
    </Box>;
}`,...o.parameters?.docs?.source}}};export{a as DefaultNotificationCard,r as NotificationCardExpanded,o as NotificationCardRead,u as NotificationCardShort,F as __namedExportsOrder,w as default};
