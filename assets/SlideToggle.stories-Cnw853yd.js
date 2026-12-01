import{j as e,r as a}from"./iframe-DD-KNQMR.js";import{B as h,E as C}from"./index-DNqTmbVA.js";import{B as w}from"./index-oSx86ezw.js";import{S as r,E as m}from"./index-ClNsMnS9.js";import{T as c}from"./index-wEUvWrkx.js";import{g as E}from"./styles.module-G7Q0mNs_.js";import{a as v}from"./argsTypes-BK1Kt9Sc.js";import{I as z}from"./16-I08maqqe.js";import{I as F}from"./16-DNGPTThJ.js";import{I as b}from"./24-Bxu2W-bf.js";import{I as _}from"./24-BEaeMXYW.js";import{I as M}from"./24-RtnFhfDJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BbL7bnoe.js";import"./24-ClDG6Fed.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./16-B6pNebOo.js";import"./generateUUID-M57HTP56.js";const k="SlideToggle-module__wrapper___f11HY",N="SlideToggle-module__inspection___Th9-i",O="SlideToggle-module__inspectionTitle___DB3XM",y={wrapper:k,inspection:N,inspectionTitle:O},P=o=>e.jsx("div",{className:`${E.wrapper} ${y.wrapper}`,children:e.jsx(o,{})}),te={title:"Components/SlideToggle/Stories",component:r,decorators:[P],parameters:{layout:"padded"},argTypes:v},u="Осмотрите режущую кромку и защитный кожух. Запишите результат проверки в журнал смены.",p=o=>{const[t,s]=a.useState(!1);return e.jsx(r,{...o,isShow:t,onToggle:()=>s(!t),children:e.jsx(c,{variant:"Body2-Medium",children:u})})};p.storyName="Раскрывающаяся панель · SlideToggle";p.args={title:"Проверка оборудования перед запуском"};const d=o=>{const[t,s]=a.useState(!1),[l,S]=a.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{...o,title:o.title,isShow:t,onToggle:()=>s(!t),size:m.default,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})}),e.jsx(r,{...o,title:o.title,isShow:l,onToggle:()=>S(!l),size:m.compact,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})]})};d.storyName="SlideToggle с разными размерами";d.args={title:"Заголовок"};const i=o=>{const[t,s]=a.useState(!1),[l,S]=a.useState(!1),[f,B]=a.useState(!1),[T,D]=a.useState(!1),x=n=>{console.log("click",n)},j=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(w,{type:"button",onClick:n=>{n.stopPropagation(),x(n),B(!f)},size:"s",style:{padding:"4px"},startIcon:f?e.jsx(z,{}):e.jsx(F,{}),color:"ghost",variant:"secondary"}),e.jsx(h,{size:"s",color:o.badgeColor,children:o.badgeChildren})]}),I=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(w,{type:"button",onClick:n=>{n.stopPropagation(),x(n),D(!T)},color:"ghost",variant:"secondary",size:"m",style:{padding:"4px"},startIcon:T?e.jsx(b,{}):e.jsx(_,{})}),e.jsx(h,{size:"l",color:o.badgeColor,children:o.badgeChildren})]});return e.jsxs(e.Fragment,{children:[e.jsx(r,{...o,title:o.title,isShow:t,onToggle:()=>s(!t),size:m.default,after:I,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})}),e.jsx(r,{...o,title:o.title,isShow:l,onToggle:()=>S(!l),size:m.compact,after:j,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})]})};i.storyName="SlideToggle с иконкой-кнопкой";i.args={title:"Заголовок",badgeChildren:"1",badgeColor:C.error};i.argTypes={badgeColor:{description:"Заливка Badge",options:Object.values(C),control:{type:"select"}},badgeChildren:{description:"Содержимое Badge",control:{type:"text"}}};const g=o=>{const[t,s]=a.useState(!0);return e.jsx(r,{...o,className:y.inspection,isShow:t,onToggle:()=>s(l=>!l),title:e.jsxs("span",{className:y.inspectionTitle,children:[e.jsx(M,{}),e.jsx(c,{variant:"Body1-Bold",children:o.title})]}),after:e.jsx(h,{color:"success",children:"Принята"}),children:e.jsx(c,{children:"Толщина листа 4 мм. Отклонений по результатам входного контроля нет."})})};g.storyName="Приёмка партии · заголовок со статусом";g.args={title:"Партия № 418"};const ae=["SlideToggleDefault","SlideToggleSizes","SlideToggleWithButton","SlideToggleCustomized"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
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
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: ISlideToggleWithButtonProps): JSX.Element => {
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
}`,...g.parameters?.docs?.source}}};export{g as SlideToggleCustomized,p as SlideToggleDefault,d as SlideToggleSizes,i as SlideToggleWithButton,ae as __namedExportsOrder,te as default};
