import{j as e,R as I,w as v,S as z,x as F,p as b}from"./icons-Bxu0fHTk.js";import{r as a}from"./iframe-CnslZqWi.js";import{B as h,E as C}from"./index-nAHBpyLT.js";import{B as w}from"./index-C8Dxwlvb.js";import{S as r,E as S}from"./index-DEw1YPyv.js";import{T as c}from"./index-DWNCB1kg.js";import{g as _}from"./styles.module-G7Q0mNs_.js";import{a as M}from"./argsTypes-C_4OaGZ-.js";import"./index-Bm-2dDh0.js";import"./generateUUID-M57HTP56.js";const k="SlideToggle-module__wrapper___f11HY",N="SlideToggle-module__inspection___Th9-i",O="SlideToggle-module__inspectionTitle___DB3XM",y={wrapper:k,inspection:N,inspectionTitle:O},P=t=>e.jsx("div",{className:`${_.wrapper} ${y.wrapper}`,children:e.jsx(t,{})}),G={title:"Components/SlideToggle/Stories",component:r,decorators:[P],parameters:{layout:"padded"},argTypes:M},u="Осмотрите режущую кромку и защитный кожух. Запишите результат проверки в журнал смены.",d=t=>{const[o,s]=a.useState(!1);return e.jsx(r,{...t,isShow:o,onToggle:()=>s(!o),children:e.jsx(c,{variant:"Body2-Medium",children:u})})};d.storyName="Раскрывающаяся панель · SlideToggle";d.args={title:"Проверка оборудования перед запуском"};const p=t=>{const[o,s]=a.useState(!1),[l,m]=a.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,title:t.title,isShow:o,onToggle:()=>s(!o),size:S.default,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})}),e.jsx(r,{...t,title:t.title,isShow:l,onToggle:()=>m(!l),size:S.compact,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})]})};p.storyName="SlideToggle с разными размерами";p.args={title:"Заголовок"};const i=t=>{const[o,s]=a.useState(!1),[l,m]=a.useState(!1),[T,B]=a.useState(!1),[f,D]=a.useState(!1),x=n=>{console.log("click",n)},j=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(w,{type:"button",onClick:n=>{n.stopPropagation(),x(n),B(!T)},size:"s",style:{padding:"4px"},startIcon:T?e.jsx(I,{}):e.jsx(v,{}),color:"ghost",variant:"secondary"}),e.jsx(h,{size:"s",color:t.badgeColor,children:t.badgeChildren})]}),E=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(w,{type:"button",onClick:n=>{n.stopPropagation(),x(n),D(!f)},color:"ghost",variant:"secondary",size:"m",style:{padding:"4px"},startIcon:f?e.jsx(z,{}):e.jsx(F,{})}),e.jsx(h,{size:"l",color:t.badgeColor,children:t.badgeChildren})]});return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,title:t.title,isShow:o,onToggle:()=>s(!o),size:S.default,after:E,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})}),e.jsx(r,{...t,title:t.title,isShow:l,onToggle:()=>m(!l),size:S.compact,after:j,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})]})};i.storyName="SlideToggle с иконкой-кнопкой";i.args={title:"Заголовок",badgeChildren:"1",badgeColor:C.error};i.argTypes={badgeColor:{description:"Заливка Badge",options:Object.values(C),control:{type:"select"}},badgeChildren:{description:"Содержимое Badge",control:{type:"text"}}};const g=t=>{const[o,s]=a.useState(!0);return e.jsx(r,{...t,className:y.inspection,isShow:o,onToggle:()=>s(l=>!l),title:e.jsxs("span",{className:y.inspectionTitle,children:[e.jsx(b,{}),e.jsx(c,{variant:"Body1-Bold",children:t.title})]}),after:e.jsx(h,{color:"success",children:"Принята"}),children:e.jsx(c,{children:"Толщина листа 4 мм. Отклонений по результатам входного контроля нет."})})};g.storyName="Приёмка партии · заголовок со статусом";g.args={title:"Партия № 418"};const K=["SlideToggleDefault","SlideToggleSizes","SlideToggleWithButton","SlideToggleCustomized"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [show, setShow] = useState<boolean>(false);
  return <SlideToggle {...args} isShow={show} onToggle={() => setShow(!show)}>
      <Typography variant="Body2-Medium">{inspectionNote}</Typography>
    </SlideToggle>;
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [showDefault, setShowDefault] = useState<boolean>(false);
  const [showCompact, setShowCompact] = useState<boolean>(false);
  return <>
      <SlideToggle {...args} title={args.title} isShow={showDefault} onToggle={() => setShowDefault(!showDefault)} size={ESizeMapping.default}>
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>
      <SlideToggle {...args} title={args.title} isShow={showCompact} onToggle={() => setShowCompact(!showCompact)} size={ESizeMapping.compact}>
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>
    </>;
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: ISlideToggleWithButtonProps): JSX.Element => {
  const [showDefault, setShowDefault] = useState<boolean>(false);
  const [showCompact, setShowCompact] = useState<boolean>(false);
  const [isCompactStarFilled, setIsCompactStarFilled] = useState(false);
  const [isDefaultStarFilled, setIsDefaultStarFilled] = useState(false);
  const handleClick = (e: React.MouseEvent) => {
    console.log('click', e);
  };
  const actionBlockCompact = <div style={{
    display: 'flex',
    alignItems: 'center',
    marginLeft: '4px',
    gap: '4px'
  }}>
      <Button type="button" onClick={e => {
      e.stopPropagation();
      handleClick(e);
      setIsCompactStarFilled(!isCompactStarFilled);
    }} size="s" style={{
      padding: '4px'
    }} startIcon={isCompactStarFilled ? <IconStarFilled16 /> : <IconStarOutlined16 />} color="ghost" variant="secondary" />
      <Badge size="s" color={args.badgeColor}>
        {args.badgeChildren}
      </Badge>
    </div>;
  const actionBlockDefault = <div style={{
    display: 'flex',
    alignItems: 'center',
    marginLeft: '4px',
    gap: '4px'
  }}>
      <Button type="button" onClick={e => {
      e.stopPropagation();
      handleClick(e);
      setIsDefaultStarFilled(!isDefaultStarFilled);
    }} color="ghost" variant="secondary" size="m" style={{
      padding: '4px'
    }} startIcon={isDefaultStarFilled ? <IconStarFilled24 /> : <IconStarOutlined24 />} />
      <Badge size="l" color={args.badgeColor}>
        {args.badgeChildren}
      </Badge>
    </div>;
  return <>
      <SlideToggle {...args} title={args.title} isShow={showDefault} onToggle={() => setShowDefault(!showDefault)} size={ESizeMapping.default} after={actionBlockDefault}>
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>

      <SlideToggle {...args} title={args.title} isShow={showCompact} onToggle={() => setShowCompact(!showCompact)} size={ESizeMapping.compact} after={actionBlockCompact}>
        <Typography variant="Body2-Medium" color="primary">
          {inspectionNote}
        </Typography>
      </SlideToggle>
    </>;
}`,...i.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [expanded, setExpanded] = useState(true);
  return <SlideToggle {...args} className={style.inspection} isShow={expanded} onToggle={() => setExpanded(open => !open)} title={<span className={style.inspectionTitle}>
          <IconArticleOutlined24 />
          <Typography variant="Body1-Bold">{args.title}</Typography>
        </span>} after={<Badge color="success">Принята</Badge>}>
      <Typography>Толщина листа 4 мм. Отклонений по результатам входного контроля нет.</Typography>
    </SlideToggle>;
}`,...g.parameters?.docs?.source}}};export{g as SlideToggleCustomized,d as SlideToggleDefault,p as SlideToggleSizes,i as SlideToggleWithButton,K as __namedExportsOrder,G as default};
