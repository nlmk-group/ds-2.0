import{j as e,r as m}from"./iframe-B8UwkBhu.js";import{B as c}from"./index-DTqC-YfO.js";import{F as i,E as d}from"./index-DP7FPAKQ.js";import{T as u,E as o}from"./index-DxLSnP6g.js";import{a as v}from"./argsTypes-D8Rc0IzV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dwmkdfur.js";import"./index-Bcsk_bT0.js";import"./index-C0cT703i.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-DNhQrXTR.js";import"./32-CLSCBuO-.js";import"./24-Cq-jBBKL.js";import"./24-CRxPfL9N.js";import"./24-Ldhk1lK3.js";import"./24-CJvwds1E.js";import"./24-_4iaTk8R.js";import"./24-DELM8bpe.js";import"./24-DYIPEwFS.js";import"./24-CnzNG_Ua.js";import"./24-7QrXg6_b.js";import"./24-_CNHeHyf.js";import"./16-BKBDHG10.js";import"./24-BJxulpq6.js";import"./24-C5pYQRLP.js";import"./24-r1GuUipa.js";import"./24-DzkyUHoy.js";import"./16-C_GSc2OV.js";import"./16-ipfdsITW.js";import"./16-C1wf1f35.js";import"./16-CfuSgdEk.js";import"./16-DmjCjq6H.js";import"./16-BPYvl1nG.js";const x="FilterTip-module__wrapper___SHUJG",s={wrapper:x,"variants-container":"FilterTip-module__variants-container___oMkGU","variants-element":"FilterTip-module__variants-element___dHeHs"},{useArgs:T}=__STORYBOOK_MODULE_PREVIEW_API__,F=t=>e.jsx("div",{className:s.wrapper,children:e.jsx(t,{})}),X={title:"Components/FilterTip/Stories",component:i,decorators:[F],argTypes:v},r=()=>{const[t,p]=T(),l=()=>{p({...t,isActive:!t.isActive})};return e.jsx(i,{...t,onClick:l})};r.storyName="Метка фильтра · FilterTip";r.args={text:"ГК Партии"};const n=t=>{const[p,l]=m.useState(!1);return e.jsx("div",{children:p?e.jsx(c,{type:"button",onClick:()=>l(!1),children:"Вернуть FilterTip"}):e.jsx(i,{...t,onDelete:()=>l(!0)})})};n.storyName="FilterTip с удалением";n.args={text:"ГК Партии"};const a=()=>e.jsxs("div",{className:s["variants-container"],children:[e.jsxs("div",{className:s["variants-element"],children:[e.jsx("div",{style:{minWidth:"120px"}}),e.jsx(u,{variant:o.Heading4,children:"selected"}),e.jsx(u,{variant:o.Heading4,children:"unselected"})]}),e.jsxs("div",{className:s["variants-element"],children:[e.jsx("div",{children:"default - s"}),e.jsx("div",{children:e.jsx(i,{isActive:!0,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{text:"ГК Партии"})})]}),e.jsxs("div",{className:s["variants-element"],children:[e.jsx("div",{children:"disabled - s"}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,isActive:!0,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,text:"ГК Партии"})})]}),e.jsxs("div",{className:s["variants-element"],children:[e.jsx("div",{children:"default - m"}),e.jsx("div",{children:e.jsx(i,{isActive:!0,size:d.m,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{size:d.m,text:"ГК Партии"})})]}),e.jsxs("div",{className:s["variants-element"],children:[e.jsx("div",{children:"disabled - m"}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,size:d.m,isActive:!0,text:"ГК Партии"})}),e.jsx("div",{children:e.jsx(i,{isDisabled:!0,size:d.m,text:"ГК Партии"})})]})]});a.storyName="Все варианты FilterTip";const Z=["FilterTipDefault","FilterTipDelete","FilterTipVariants"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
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
}`,...a.parameters?.docs?.source}}};export{r as FilterTipDefault,n as FilterTipDelete,a as FilterTipVariants,Z as __namedExportsOrder,X as default};
