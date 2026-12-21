import{j as e,r as a}from"./iframe-C6o54-al.js";import{B as T,E as C}from"./index-D-D7MA8s.js";import"./index-OXxp8_ry.js";import{B as w}from"./index-hzsFB6kn.js";import"./index-xOuBM5Az.js";import{t as I,c as b,u as v,d as F,v as z}from"./index-C5Cg0Mtw.js";import"./index-CnITh6yk.js";import{S as r,E as m}from"./index-DNZ221qQ.js";import{T as c}from"./index-CzrJcCSQ.js";import{g as _}from"./styles.module-G7Q0mNs_.js";import{a as M}from"./argsTypes-Bng9ooFX.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./getIcon-DMNz7NhM.js";import"./16-rIcLYz23.js";import"./generateUUID-M57HTP56.js";const k="SlideToggle-module__wrapper___f11HY",N="SlideToggle-module__inspection___Th9-i",O="SlideToggle-module__inspectionTitle___DB3XM",f={wrapper:k,inspection:N,inspectionTitle:O},P=t=>e.jsx("div",{className:`${_.wrapper} ${f.wrapper}`,children:e.jsx(t,{})}),oe={title:"Components/SlideToggle/Stories",component:r,decorators:[P],parameters:{layout:"padded"},argTypes:M},g="Осмотрите режущую кромку и защитный кожух. Запишите результат проверки в журнал смены.",p=t=>{const[o,s]=a.useState(!1);return e.jsx(r,{...t,isShow:o,onToggle:()=>s(!o),children:e.jsx(c,{variant:"Body2-Medium",children:g})})};p.storyName="Раскрывающаяся панель · SlideToggle";p.args={title:"Проверка оборудования перед запуском"};const d=t=>{const[o,s]=a.useState(!1),[l,S]=a.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,title:t.title,isShow:o,onToggle:()=>s(!o),size:m.default,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:g})}),e.jsx(r,{...t,title:t.title,isShow:l,onToggle:()=>S(!l),size:m.compact,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:g})})]})};d.storyName="SlideToggle с разными размерами";d.args={title:"Заголовок"};const n=t=>{const[o,s]=a.useState(!1),[l,S]=a.useState(!1),[h,B]=a.useState(!1),[y,D]=a.useState(!1),x=i=>{console.log("click",i)},j=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(w,{type:"button",onClick:i=>{i.stopPropagation(),x(i),B(!h)},size:"s",style:{padding:"4px"},"aria-label":"Избранное","aria-pressed":h,startIcon:h?e.jsx(I,{}):e.jsx(b,{}),color:"ghost",variant:"secondary"}),e.jsx(T,{size:"s",color:t.badgeColor,children:t.badgeChildren})]}),E=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(w,{type:"button",onClick:i=>{i.stopPropagation(),x(i),D(!y)},color:"ghost",variant:"secondary",size:"m",style:{padding:"4px"},"aria-label":"Избранное","aria-pressed":y,startIcon:y?e.jsx(v,{}):e.jsx(F,{})}),e.jsx(T,{size:"l",color:t.badgeColor,children:t.badgeChildren})]});return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,title:t.title,isShow:o,onToggle:()=>s(!o),size:m.default,after:E,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:g})}),e.jsx(r,{...t,title:t.title,isShow:l,onToggle:()=>S(!l),size:m.compact,after:j,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:g})})]})};n.storyName="SlideToggle с иконкой-кнопкой";n.args={title:"Заголовок",badgeChildren:"1",badgeColor:C.error};n.argTypes={badgeColor:{description:"Заливка Badge",options:Object.values(C),control:{type:"select"}},badgeChildren:{description:"Содержимое Badge",control:{type:"text"}}};const u=t=>{const[o,s]=a.useState(!0);return e.jsx(r,{...t,className:f.inspection,isShow:o,onToggle:()=>s(l=>!l),title:e.jsxs("span",{className:f.inspectionTitle,children:[e.jsx(z,{}),e.jsx(c,{variant:"Body1-Bold",children:t.title})]}),after:e.jsx(T,{color:"success",children:"Принята"}),children:e.jsx(c,{children:"Толщина листа 4 мм. Отклонений по результатам входного контроля нет."})})};u.storyName="Приёмка партии · заголовок со статусом";u.args={title:"Партия № 418"};const ae=["SlideToggleDefault","SlideToggleSizes","SlideToggleWithButton","SlideToggleCustomized"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [show, setShow] = useState<boolean>(false);
  return <SlideToggle {...args} isShow={show} onToggle={() => setShow(!show)}>
      <Typography variant="Body2-Medium">{inspectionNote}</Typography>
    </SlideToggle>;
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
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
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: ISlideToggleWithButtonProps): JSX.Element => {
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
    }} aria-label="Избранное" aria-pressed={isCompactStarFilled} startIcon={isCompactStarFilled ? <IconStarFilled16 /> : <IconStarOutlined16 />} color="ghost" variant="secondary" />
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
    }} aria-label="Избранное" aria-pressed={isDefaultStarFilled} startIcon={isDefaultStarFilled ? <IconStarFilled24 /> : <IconStarOutlined24 />} />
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
}`,...n.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [expanded, setExpanded] = useState(true);
  return <SlideToggle {...args} className={style.inspection} isShow={expanded} onToggle={() => setExpanded(open => !open)} title={<span className={style.inspectionTitle}>
          <IconArticleOutlined24 />
          <Typography variant="Body1-Bold">{args.title}</Typography>
        </span>} after={<Badge color="success">Принята</Badge>}>
      <Typography>Толщина листа 4 мм. Отклонений по результатам входного контроля нет.</Typography>
    </SlideToggle>;
}`,...u.parameters?.docs?.source}}};export{u as SlideToggleCustomized,p as SlideToggleDefault,d as SlideToggleSizes,n as SlideToggleWithButton,ae as __namedExportsOrder,oe as default};
