import{j as e,r as a}from"./iframe-B4O91zr2.js";import{B as w,E as B}from"./index-BOM_YDKN.js";import{B as p}from"./index-k28FMukM.js";import{I as v}from"./index-C48z0OF0.js";import{S as r,E as f}from"./index-B1PRMwjv.js";import{T as c}from"./index-CDazR1YD.js";import{g as D}from"./styles.module-G7Q0mNs_.js";import{a as z}from"./argsTypes-BxGVnF6x.js";import{r as M}from"./index-OSOoiXIJ.js";import{I as F}from"./16-CKfWeBtZ.js";import{I as E}from"./24-BpEtLLL8.js";import{I as N}from"./24-HH1e4UBx.js";import{I as y}from"./24-BeFEq-pe.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DFe19ajf.js";import"./colorsMapping-C6bFIk14.js";import"./index-DEEMPWAj.js";import"./24-DHAjWUtc.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./16-BapwAJFK.js";import"./generateUUID-M57HTP56.js";import"./32-Db6L6z2r.js";import"./32-D94jt1lC.js";import"./24-DUYPWYVF.js";import"./24-BXVE6HVR.js";import"./24-Dwi2z0Wd.js";import"./24-At_qEZPV.js";import"./24-C5F9Y4vL.js";import"./24-BkP3DK1p.js";import"./24-CfgKu4GZ.js";import"./24-BQjfBwdk.js";import"./16-B7JiEiZm.js";import"./24-BobznWj5.js";import"./24-vBsfzmuq.js";import"./16-f9__Y45n.js";import"./16-DvglqSBi.js";import"./16-DlF0hgAb.js";import"./16-CgHqJ2I2.js";const _="SlideToggle-module__wrapper___f11HY",O="SlideToggle-module__color___tVK0W",I={wrapper:_,color:O},P=t=>e.jsx("div",{className:`${D.wrapper} ${I.wrapper}`,children:e.jsx(t,{})}),we={title:"Components/SlideToggle/Stories",component:r,decorators:[P],parameters:{layout:"padded"},argTypes:z},u="Осмотрите режущую кромку и защитный кожух. Запишите результат проверки в журнал смены.",d=t=>{const[o,l]=a.useState(!1);return e.jsx(r,{...t,isShow:o,onToggle:()=>l(!o),children:e.jsx(c,{variant:"Body2-Medium",children:u})})};d.storyName="Раскрывающаяся панель · SlideToggle";d.args={title:"Проверка оборудования перед запуском"};const g=t=>{const[o,l]=a.useState(!1),[n,S]=a.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,title:t.title,isShow:o,onToggle:()=>l(!o),size:f.default,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})}),e.jsx(r,{...t,title:t.title,isShow:n,onToggle:()=>S(!n),size:f.compact,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})]})};g.storyName="SlideToggle с разными размерами";g.args={title:"Заголовок"};const s=t=>{const[o,l]=a.useState(!1),[n,S]=a.useState(!1),[h,x]=a.useState(!1),[T,j]=a.useState(!1),C=i=>{console.log("click",i)},k=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(p,{type:"button",onClick:i=>{i.stopPropagation(),C(i),x(!h)},size:"s",style:{padding:"4px"},startIcon:h?e.jsx(M,{}):e.jsx(F,{}),color:"ghost",variant:"secondary"}),e.jsx(w,{size:"s",color:t.badgeColor,children:t.badgeChildren})]}),b=e.jsxs("div",{style:{display:"flex",alignItems:"center",marginLeft:"4px",gap:"4px"},children:[e.jsx(p,{type:"button",onClick:i=>{i.stopPropagation(),C(i),j(!T)},color:"ghost",variant:"secondary",size:"m",style:{padding:"4px"},startIcon:T?e.jsx(E,{}):e.jsx(N,{})}),e.jsx(w,{size:"l",color:t.badgeColor,children:t.badgeChildren})]});return e.jsxs(e.Fragment,{children:[e.jsx(r,{...t,title:t.title,isShow:o,onToggle:()=>l(!o),size:f.default,after:b,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})}),e.jsx(r,{...t,title:t.title,isShow:n,onToggle:()=>S(!n),size:f.compact,after:k,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})]})};s.storyName="SlideToggle с иконкой-кнопкой";s.args={title:"Заголовок",badgeChildren:"1",badgeColor:B.error};s.argTypes={badgeColor:{description:"Заливка Badge",options:Object.values(B),control:{type:"select"}},badgeChildren:{description:"Содержимое Badge",control:{type:"text"}}};const m=t=>{const[o,l]=a.useState(!1),n=x=>{x.stopPropagation(),console.log("click")},S=e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px",marginLeft:"16px"},children:[e.jsx(p,{type:"button",onClick:n,iconButton:e.jsx(y,{})}),e.jsx(c,{variant:"Body2-Medium",children:t.title})]}),h=e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px",marginLeft:"16px"},children:[e.jsx(v,{label:"input в action block"}),e.jsx(p,{type:"button",onClick:n,iconButton:e.jsx(y,{})}),e.jsx(p,{type:"button",onClick:n,iconButton:e.jsx(y,{})}),e.jsx(p,{type:"button",onClick:n,iconButton:e.jsx(y,{})})]});return e.jsx(r,{...t,isShow:o,onToggle:()=>l(!o),title:S,after:h,children:e.jsx(c,{variant:"Body2-Medium",color:"primary",children:u})})};m.storyName="SlideToggle кастомный";m.args={className:I.color,title:"Это кастомный title компонента SlideToggle"};const Be=["SlideToggleDefault","SlideToggleSizes","SlideToggleWithButton","SlideToggleCustomized"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [show, setShow] = useState<boolean>(false);
  return <SlideToggle {...args} isShow={show} onToggle={() => setShow(!show)}>
      <Typography variant="Body2-Medium">{inspectionNote}</Typography>
    </SlideToggle>;
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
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
}`,...g.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(args: ISlideToggleWithButtonProps): JSX.Element => {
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
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: ISlideToggleBaseProps): JSX.Element => {
  const [show, setShow] = useState<boolean>(false);
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('click');
  };
  const title = <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginLeft: '16px'
  }}>
      <Button type="button" onClick={handleClick} iconButton={<IconArticleOutlined24 />} />
      <Typography variant="Body2-Medium">{args.title}</Typography>
    </div>;
  const actionBlock = <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginLeft: '16px'
  }}>
      <Input label="input в action block" />
      <Button type="button" onClick={handleClick} iconButton={<IconArticleOutlined24 />} />
      <Button type="button" onClick={handleClick} iconButton={<IconArticleOutlined24 />} />
      <Button type="button" onClick={handleClick} iconButton={<IconArticleOutlined24 />} />
    </div>;
  return <SlideToggle {...args} isShow={show} onToggle={() => setShow(!show)} title={title} after={actionBlock}>
      <Typography variant="Body2-Medium" color="primary">
        {inspectionNote}
      </Typography>
    </SlideToggle>;
}`,...m.parameters?.docs?.source}}};export{m as SlideToggleCustomized,d as SlideToggleDefault,g as SlideToggleSizes,s as SlideToggleWithButton,Be as __namedExportsOrder,we as default};
