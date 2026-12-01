import{j as u}from"./iframe-CabGkCS_.js";import{A as t}from"./index-cg1KBR_J.js";import{B as a}from"./index-CuNEDkrf.js";import{B as y}from"./index-Cy26E_gj.js";import{m as B}from"./index-jU7FiUPH.js";import{T as g}from"./index-BAQWJ3Cp.js";import{g as C}from"./styles.module-G7Q0mNs_.js";import{a as E}from"./argsTypes-E0s2HAlY.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DlVSfyU9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CxsAFT6-.js";import"./index-D-man3ZE.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-Csnk4ab1.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";const f=o=>u.jsx(a,{justifyContent:"center",alignItems:"center",className:C.wrapper,children:u.jsx(o,{})}),n4={title:"Components/Alert/Stories",component:t,decorators:[f],parameters:{actions:{argTypesRegex:"^(close|onActionClick)$"}},argTypes:{...E}},i=({showChildren:o,showCloseButton:l=!0,showActionButton:c=!1,actionLabel:e,onActionClick:d,close:m,action:A,...p})=>{const h=c?u.jsx(y,{type:"button",variant:"primary",size:"s",onClick:d,children:e||"Действие"}):void 0,x=l?m:void 0;return u.jsx(t,{...p,close:x,action:h,children:o&&u.jsxs("ul",{style:{paddingLeft:"16px",paddingBottom:"4px",margin:"unset"},children:[u.jsx("li",{children:"Первый пункт списка"}),u.jsx("li",{children:"Второй пункт списка"}),u.jsx("li",{children:"Третий пункт списка"})]})})};i.storyName="Предупреждение · Alert";i.args={title:"Alert по умолчанию",showChildren:!1,showCloseButton:!0,showActionButton:!1,actionLabel:"Действие"};i.argTypes={showChildren:{description:"Показать дополнительный контент в виде списка",control:{type:"boolean"}},showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}},showActionButton:{description:"Показать кнопку действия",control:{type:"boolean"}},actionLabel:{description:"Текст кнопки действия",control:{type:"text"}},onActionClick:{description:"Функция для обработки нажатия на кнопку действия",action:"actionClick",control:{type:null}}};const n=({close:o,showCloseButton:l=!0,...c})=>{const e=l?o:void 0;return u.jsxs(a,{display:"flex",flexDirection:"column",gap:16,width:"100%",children:[u.jsx(t,{severity:"success",title:"Успешное действие",close:e,children:"Операция успешно выполнена"}),u.jsx(t,{severity:"error",title:"Ошибка",close:e,children:"Произошла ошибка при выполнении операции"}),u.jsx(t,{severity:"warning",title:"Предупреждение",close:e,children:"Внимание! Это важное предупреждение"}),u.jsx(t,{severity:"info",title:"Информация",close:e,children:"Дополнительная информация о процессе"})]})};n.storyName="Варианты Alert";n.parameters={controls:{exclude:["title","severity","className","action"]}};n.args={showCloseButton:!0};n.argTypes={showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}},close:{action:"close",control:{type:null}}};const r=({close:o,onActionClick:l,actionLabel:c,showCloseButton:e=!0,showActionButton:d=!0,...m})=>{const A=d?u.jsx(y,{type:"button",variant:"primary",size:"s",onClick:l,children:c||"Действие"}):void 0,p=e?o:void 0;return u.jsxs(a,{display:"flex",flexDirection:"column",gap:16,width:"100%",children:[u.jsx(t,{severity:"success",title:"С кнопкой действия",action:A,close:p,children:"Alert с дополнительным действием"}),u.jsx(t,{severity:"info",title:"Только кнопка закрытия",close:p}),u.jsx(t,{severity:"warning",title:"Без кнопок",children:"Alert без кнопок действий"})]})};r.storyName="Alert с действиями";r.parameters={controls:{exclude:["title","severity","className","action"]}};r.args={showCloseButton:!0,showActionButton:!0,actionLabel:"Действие"};r.argTypes={close:{action:"close",control:{type:null}},onActionClick:{action:"actionClick",control:{type:null}},actionLabel:{description:"Текст кнопки действия",control:{type:"text"}},showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}},showActionButton:{description:"Показать кнопку действия",control:{type:"boolean"}}};const s=({close:o,showCloseButton:l=!0,...c})=>{const e=l?o:void 0;return u.jsxs(a,{display:"flex",flexDirection:"column",gap:16,width:"100%",children:[u.jsx(t,{severity:"info",title:"Alert со списком",close:e,children:u.jsxs("ul",{style:{margin:0,paddingLeft:"16px",paddingBottom:"4px"},children:[u.jsx("li",{children:"Первый пункт"}),u.jsx("li",{children:"Второй пункт"}),u.jsx("li",{children:"Третий пункт"})]})}),u.jsx(t,{severity:"success",title:"Alert с кастомной разметкой",close:e,children:u.jsxs(a,{display:"flex",alignItems:"center",gap:8,children:[u.jsx(B,{name:"IconSuccessOutlined24"}),u.jsx(g,{variant:"Body2",children:"Кастомный контент"})]})})]})};s.storyName="Alert с кастомным контентом";s.parameters={controls:{exclude:["title","severity","className","action"]}};s.args={showCloseButton:!0};s.argTypes={close:{action:"close",control:{type:null}},showCloseButton:{description:"Показать кнопку закрытия",control:{type:"boolean"}}};const r4=["AlertDefault","AlertVariants","AlertWithActions","AlertWithCustomContent"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`({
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
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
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
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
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
}`,...s.parameters?.docs?.source}}};export{i as AlertDefault,n as AlertVariants,r as AlertWithActions,s as AlertWithCustomContent,r4 as __namedExportsOrder,n4 as default};
