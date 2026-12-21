import{j as e,R as p}from"./iframe-C6o54-al.js";import"./index-OXxp8_ry.js";import{B as i}from"./index-9JwVWYRz.js";import"./index-xOuBM5Az.js";import"./index-CnITh6yk.js";import{N as s}from"./index-B8iXwF_p.js";import{g as c}from"./styles.module-G7Q0mNs_.js";import{a as x}from"./argsTypes-Czz-eC22.js";import"./preload-helper-PPVm8Dsz.js";import"./index-hzsFB6kn.js";import"./index-CzrJcCSQ.js";import"./index-D-D7MA8s.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./16-rIcLYz23.js";import"./16-pfTIxdzK.js";const l=t=>e.jsx(i,{alignItems:"flex-start",justifyContent:"center",st:{minHeight:"300px",marginTop:"40px",borderRadius:"10px",padding:"24px"},className:c.wrapper,children:e.jsx(t,{})}),A={title:"Components/NotificationCard/Stories",component:s,decorators:[l],argTypes:x},d="Сервис «График отпусков». Добрый день, Иван Петрович. Мария Смирнова делегировала вам согласование графика отпусков на 2026 год по сотрудникам отдела маркетинга. Подробная информация доступна по ссылке. Обратите, пожалуйста, внимание на сроки согласования — до 30 апреля.",a=t=>{const[m,n]=p.useState(t.expanded??!1);return p.useEffect(()=>{n(t.expanded??!1)},[t.expanded]),e.jsx(i,{st:{maxWidth:772,width:"100%"},children:e.jsx(s,{title:t.title,body:t.body,timestamp:t.timestamp,unread:t.unread,showMoreLabel:t.showMoreLabel,hideLabel:t.hideLabel,expanded:m,onExpandedChange:n})})};a.storyName="Карточка уведомления · NotificationCard";a.args={title:"Планирование графика отпусков на следующий год",body:d,timestamp:"сегодня, 14:13",unread:!0,expanded:!1};const u=()=>e.jsx(i,{st:{maxWidth:772,width:"100%"},children:e.jsx(s,{title:"Заявка на отпуск одобрена",body:"Руководитель согласовал ваш отпуск с 12 по 25 мая.",timestamp:"сегодня, 14:13"})});u.storyName="Короткий текст";u.parameters={controls:{disable:!0}};const r=()=>e.jsx(i,{st:{maxWidth:772,width:"100%"},children:e.jsx(s,{title:"Новый корпоративный курс доступен для записи",body:d,timestamp:"сегодня, 14:13",unread:!0,defaultExpanded:!0})});r.storyName="NotificationCard развёрнутый контент";r.parameters={controls:{disable:!0}};const o=()=>e.jsx(i,{st:{maxWidth:772,width:"100%"},children:e.jsx(s,{title:"Справка 2-НДФЛ за 2025 год готова",body:d,timestamp:"вчера, 10:00"})});o.storyName="NotificationCard прочитанное уведомление";o.parameters={controls:{disable:!0}};const T=["DefaultNotificationCard","NotificationCardShort","NotificationCardExpanded","NotificationCardRead"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argTypes: INotificationCardProps) => {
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
}`,...o.parameters?.docs?.source}}};export{a as DefaultNotificationCard,r as NotificationCardExpanded,o as NotificationCardRead,u as NotificationCardShort,T as __namedExportsOrder,A as default};
