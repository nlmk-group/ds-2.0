import{j as u}from"./iframe-srdgy1f4.js";import{A as t}from"./index-DuwRC40m.js";import{B as a}from"./index-ToBzy1XI.js";import{B as y}from"./index-DSqR837F.js";import{I as B}from"./index-DXm2d8Jf.js";import{T as g}from"./index-BBDkI4pM.js";import{g as C}from"./styles.module-G7Q0mNs_.js";import{a as E}from"./argsTypes-BfSua17g.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DPnP5FGm.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-B3MdazZO.js";import"./24-BMtXoNjv.js";import"./24-Dq5_fSz4.js";import"./StaticIcon-Bc-6y-XC.js";import"./IconFrame-DnMKpDzh.js";import"./index-BtAoaWU-.js";import"./index-DOFLFDR5.js";const f=o=>u.jsx(a,{justifyContent:"center",alignItems:"center",className:C.wrapper,children:u.jsx(o,{})}),_={title:"Components/Alert/Stories",component:t,decorators:[f],parameters:{actions:{argTypesRegex:"^(close|onActionClick)$"}},argTypes:{...E}},i=({showChildren:o,showCloseButton:l=!0,showActionButton:c=!1,actionLabel:e,onActionClick:d,close:A,action:m,...p})=>{const h=c?u.jsx(y,{type:"button",variant:"primary",size:"s",onClick:d,children:e||"Действие"}):void 0,x=l?A:void 0;return u.jsx(t,{...p,close:x,action:h,children:o&&u.jsxs("ul",{style:{paddingLeft:"16px",paddingBottom:"4px",margin:"unset"},children:[u.jsx("li",{children:"Первый пункт списка"}),u.jsx("li",{children:"Второй пункт списка"}),u.jsx("li",{children:"Третий пункт списка"})]})})};i.storyName="Предупреждение · Alert";i.args={title:"Alert по умолчанию",showChildren:!1,showCloseButton:!0,showActionButton:!1,actionLabel:"Действие"};i.argTypes={showChildren:{description:"Показать дополнительный контент в виде списка",control:{type:"boolean"}},showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}},showActionButton:{description:"Показать кнопку действия",control:{type:"boolean"}},actionLabel:{description:"Текст кнопки действия",control:{type:"text"}},onActionClick:{description:"Функция для обработки нажатия на кнопку действия",action:"actionClick",control:{type:null}}};const n=({close:o,showCloseButton:l=!0,...c})=>{const e=l?o:void 0;return u.jsxs(a,{display:"flex",flexDirection:"column",gap:16,width:"100%",children:[u.jsx(t,{severity:"success",title:"Успешное действие",close:e,children:"Операция успешно выполнена"}),u.jsx(t,{severity:"error",title:"Ошибка",close:e,children:"Произошла ошибка при выполнении операции"}),u.jsx(t,{severity:"warning",title:"Предупреждение",close:e,children:"Внимание! Это важное предупреждение"}),u.jsx(t,{severity:"info",title:"Информация",close:e,children:"Дополнительная информация о процессе"})]})};n.storyName="Варианты Alert";n.parameters={controls:{exclude:["title","severity","className","action"]}};n.args={showCloseButton:!0};n.argTypes={showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}},close:{action:"close",control:{type:null}}};const s=({close:o,onActionClick:l,actionLabel:c,showCloseButton:e=!0,showActionButton:d=!0,...A})=>{const m=d?u.jsx(y,{type:"button",variant:"primary",size:"s",onClick:l,children:c||"Действие"}):void 0,p=e?o:void 0;return u.jsxs(a,{display:"flex",flexDirection:"column",gap:16,width:"100%",children:[u.jsx(t,{severity:"success",title:"С кнопкой действия",action:m,close:p,children:"Alert с дополнительным действием"}),u.jsx(t,{severity:"info",title:"Только кнопка закрытия",close:p}),u.jsx(t,{severity:"warning",title:"Без кнопок",children:"Alert без кнопок действий"})]})};s.storyName="Alert с действиями";s.parameters={controls:{exclude:["title","severity","className","action"]}};s.args={showCloseButton:!0,showActionButton:!0,actionLabel:"Действие"};s.argTypes={close:{action:"close",control:{type:null}},onActionClick:{action:"actionClick",control:{type:null}},actionLabel:{description:"Текст кнопки действия",control:{type:"text"}},showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}},showActionButton:{description:"Показать кнопку действия",control:{type:"boolean"}}};const r=({close:o,showCloseButton:l=!0,...c})=>{const e=l?o:void 0;return u.jsxs(a,{display:"flex",flexDirection:"column",gap:16,width:"100%",children:[u.jsx(t,{severity:"info",title:"Alert со списком",close:e,children:u.jsxs("ul",{style:{margin:0,paddingLeft:"16px",paddingBottom:"4px"},children:[u.jsx("li",{children:"Первый пункт"}),u.jsx("li",{children:"Второй пункт"}),u.jsx("li",{children:"Третий пункт"})]})}),u.jsx(t,{severity:"success",title:"Alert с кастомной разметкой",close:e,children:u.jsxs(a,{display:"flex",alignItems:"center",gap:8,children:[u.jsx(B,{name:"IconSuccessOutlined24"}),u.jsx(g,{variant:"Body2",children:"Кастомный контент"})]})})]})};r.storyName="Alert с кастомным контентом";r.parameters={controls:{exclude:["title","severity","className","action"]}};r.args={showCloseButton:!0};r.argTypes={close:{action:"close",control:{type:null}},showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}}};const V=["AlertDefault","AlertVariants","AlertWithActions","AlertWithCustomContent"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`({
  showChildren,
  showCloseButton = true,
  showActionButton = false,
  actionLabel,
  onActionClick,
  close,
  action,
  ...argTypes
}: IAlertStoryProps): ReactNode => {
  const actionElement = showActionButton ? <Button type="button" variant="primary" size="s" onClick={onActionClick}>
      {actionLabel || 'Действие'}
    </Button> : undefined;
  const closeHandler = showCloseButton ? close : undefined;
  return <Alert {...argTypes} close={closeHandler} action={actionElement}>
      {showChildren && <ul style={{
      paddingLeft: '16px',
      paddingBottom: '4px',
      margin: 'unset'
    }}>
          <li>Первый пункт списка</li>
          <li>Второй пункт списка</li>
          <li>Третий пункт списка</li>
        </ul>}
    </Alert>;
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  close,
  showCloseButton = true,
  ...argTypes
}: IAlertProps & {
  showCloseButton?: boolean;
}): ReactNode => {
  const closeHandler = showCloseButton ? close : undefined;
  return <Box display="flex" flexDirection="column" gap={16} width="100%">
      <Alert severity="success" title="Успешное действие" close={closeHandler}>
        Операция успешно выполнена
      </Alert>

      <Alert severity="error" title="Ошибка" close={closeHandler}>
        Произошла ошибка при выполнении операции
      </Alert>

      <Alert severity="warning" title="Предупреждение" close={closeHandler}>
        Внимание! Это важное предупреждение
      </Alert>

      <Alert severity="info" title="Информация" close={closeHandler}>
        Дополнительная информация о процессе
      </Alert>
    </Box>;
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
  close,
  onActionClick,
  actionLabel,
  showCloseButton = true,
  showActionButton = true,
  ...argTypes
}: IAlertProps & {
  onActionClick?: () => void;
  actionLabel?: string;
  showCloseButton?: boolean;
  showActionButton?: boolean;
}): ReactNode => {
  const actionElement = showActionButton ? <Button type="button" variant="primary" size="s" onClick={onActionClick}>
      {actionLabel || 'Действие'}
    </Button> : undefined;
  const closeHandler = showCloseButton ? close : undefined;
  return <Box display="flex" flexDirection="column" gap={16} width="100%">
      <Alert severity="success" title="С кнопкой действия" action={actionElement} close={closeHandler}>
        Alert с дополнительным действием
      </Alert>

      <Alert severity="info" title="Только кнопка закрытия" close={closeHandler} />

      <Alert severity="warning" title="Без кнопок">
        Alert без кнопок действий
      </Alert>
    </Box>;
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  close,
  showCloseButton = true,
  ...argTypes
}: IAlertProps & {
  showCloseButton?: boolean;
}): ReactNode => {
  const closeHandler = showCloseButton ? close : undefined;
  return <Box display="flex" flexDirection="column" gap={16} width="100%">
      <Alert severity="info" title="Alert со списком" close={closeHandler}>
        <ul style={{
        margin: 0,
        paddingLeft: '16px',
        paddingBottom: '4px'
      }}>
          <li>Первый пункт</li>
          <li>Второй пункт</li>
          <li>Третий пункт</li>
        </ul>
      </Alert>

      <Alert severity="success" title="Alert с кастомной разметкой" close={closeHandler}>
        <Box display="flex" alignItems="center" gap={8}>
          <Icon name="IconSuccessOutlined24" />
          <Typography variant="Body2">Кастомный контент</Typography>
        </Box>
      </Alert>
    </Box>;
}`,...r.parameters?.docs?.source}}};export{i as AlertDefault,n as AlertVariants,s as AlertWithActions,r as AlertWithCustomContent,V as __namedExportsOrder,_ as default};
