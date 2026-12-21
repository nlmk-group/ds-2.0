import{j as e,r as c}from"./iframe-BYykZ_dh.js";import{B as v}from"./index-jd3Bo4kP.js";import{F as i,E as d}from"./index-D0BEsdKw.js";import{T as p,E as o}from"./index-O0xc8eV4.js";import{a as m}from"./argsTypes-DvbpSUMA.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C_40xzGa.js";import"./Button.module-WIfoePBn.js";import"./index-Dv27tii8.js";import"./24-YL9J8J_y.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./StaticIcon-BLmH574y.js";import"./IconFrame-DTRoOq1P.js";const x="FilterTip-module__wrapper___SHUJG",t={wrapper:x,"variants-container":"FilterTip-module__variants-container___oMkGU","variants-element":"FilterTip-module__variants-element___dHeHs"},{useArgs:T}=__STORYBOOK_MODULE_PREVIEW_API__,F=s=>e.jsx("div",{className:t.wrapper,children:e.jsx(s,{})}),C={title:"Components/FilterTip/Stories",component:i,decorators:[F],argTypes:m},r=()=>{const[s,u]=T(),l=()=>{u({...s,isActive:!s.isActive})};return e.jsx(i,{...s,onClick:l})};r.storyName="Метка фильтра · FilterTip";r.args={text:"ГК Партии"};const n=s=>{const[u,l]=c.useState(!1);return e.jsx("div",{children:u?e.jsx(v,{type:"button",onClick:()=>l(!1),children:"Вернуть FilterTip"}):e.jsx(i,{...s,onDelete:()=>l(!0)})})};n.storyName="FilterTip с удалением";n.args={text:"ГК Партии"};const a=()=>e.jsxs("div",{className:t["variants-container"],children:[e.jsxs("div",{className:t["variants-element"],children:[e.jsx("div",{style:{minWidth:"120px"}}),e.jsx(p,{variant:o.Heading4,children:"selected"}),e.jsx(p,{variant:o.Heading4,children:"unselected"})]}),e.jsxs("div",{className:t["variants-element"],children:[e.jsx("div",{children:"default - s"}),e.jsx("div",{children:e.jsx(i,{isActive:!0,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{text:"ГК Партии"})})]}),e.jsxs("div",{className:t["variants-element"],children:[e.jsx("div",{children:"disabled - s"}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,isActive:!0,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,text:"ГК Партии"})})]}),e.jsxs("div",{className:t["variants-element"],children:[e.jsx("div",{children:"default - m"}),e.jsx("div",{children:e.jsx(i,{isActive:!0,size:d.m,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{size:d.m,text:"ГК Партии"})})]}),e.jsxs("div",{className:t["variants-element"],children:[e.jsx("div",{children:"disabled - m"}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,size:d.m,isActive:!0,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,size:d.m,text:"ГК Партии"})})]})]});a.storyName="Все варианты FilterTip";const I=["FilterTipDefault","FilterTipDelete","FilterTipVariants"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  const [args, updateArgs] = useArgs<IFilterTipProps>();
  const onClick = () => {
    updateArgs({
      ...args,
      isActive: !args.isActive
    });
  };
  return <FilterTip {...args} onClick={onClick} />;
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: IFilterTipProps) => {
  const [isDeleted, setIsDeleted] = useState(false);
  return <div>
      {isDeleted ? <Button type="button" onClick={() => setIsDeleted(false)}>
          Вернуть FilterTip
        </Button> : <FilterTip {...args} onDelete={() => setIsDeleted(true)} />}
    </div>;
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  return <div className={styles['variants-container']}>
      <div className={styles['variants-element']}>
        <div style={{
        minWidth: '120px'
      }} />
        <Typography variant={ETypographyVariants.Heading4}>selected</Typography>
        <Typography variant={ETypographyVariants.Heading4}>unselected</Typography>
      </div>
      <div className={styles['variants-element']}>
        <div>default - s</div>
        <div>
          <FilterTip isActive text="ГК Партии" />
        </div>
        <div>
          <FilterTip text="ГК Партии" />
        </div>
      </div>
      <div className={styles['variants-element']}>
        <div>disabled - s</div>
        <div>
          <FilterTip isDisabled isActive text="ГК Партии" />
        </div>
        <div>
          <FilterTip isDisabled text="ГК Партии" />
        </div>
      </div>
      <div className={styles['variants-element']}>
        <div>default - m</div>
        <div>
          <FilterTip isActive size={EFilterTipSize.m} text="ГК Партии" />
        </div>
        <div>
          <FilterTip size={EFilterTipSize.m} text="ГК Партии" />
        </div>
      </div>
      <div className={styles['variants-element']}>
        <div>disabled - m</div>
        <div>
          <FilterTip isDisabled size={EFilterTipSize.m} isActive text="ГК Партии" />
        </div>
        <div>
          <FilterTip isDisabled size={EFilterTipSize.m} text="ГК Партии" />
        </div>
      </div>
    </div>;
}`,...a.parameters?.docs?.source}}};export{r as FilterTipDefault,n as FilterTipDelete,a as FilterTipVariants,I as __namedExportsOrder,C as default};
