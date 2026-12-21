import{j as n,r as i}from"./iframe-BYykZ_dh.js";import{c as N}from"./colorsMapping-C6bFIk14.js";import{s as E}from"./index-DpjaEmUG.js";import{B as O}from"./index-B4qyLiO2.js";import{m as B}from"./index-D_PZCy_T.js";import{O as p}from"./index-t_DGjUd6.js";import{S as o}from"./index-C58n-mhP.js";import{T as u}from"./index-O0xc8eV4.js";import{a as M}from"./argsTypes-DUmyYbyI.js";import"./preload-helper-PPVm8Dsz.js";import"./16-CqrGK9Wu.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./StaticIcon-BLmH574y.js";import"./IconFrame-DTRoOq1P.js";import"./index-D35IBEYZ.js";import"./index-Dv27tii8.js";import"./getIcon-D2WqDtWv.js";import"./24-CZIGCjT3.js";import"./index-jd3Bo4kP.js";import"./index-C_40xzGa.js";import"./Button.module-WIfoePBn.js";import"./index-CSwkdjjC.js";import"./usePresentation-DX55xszD.js";import"./24-Qf9WEe-N.js";import"./useDialogFocus-BEQ60Mni.js";import"./floating-ui.react-Dslb7_EZ.js";import"./useSwipeToClose-D_esSlVc.js";import"./useFloatingReferenceSync-CCr0yOLA.js";import"./16-BTe_hQa-.js";import"./index-cmLlE_xX.js";import"./types-TdnjS80C.js";import"./index-DfXZVRU1.js";import"./index-BS2eHLP_.js";import"./generateUUID-M57HTP56.js";const _="SimpleSelect-module__wrapper___d4RGZ",f="SimpleSelect-module__example___fapLB",R="SimpleSelect-module__customOption___fN8BE",m={wrapper:_,example:f,customOption:R},{action:D}=__STORYBOOK_MODULE_ACTIONS__,P=e=>n.jsx("div",{className:m.wrapper,children:n.jsx(e,{})}),d=[{value:"steel",label:"High-Strength Low-Alloy Steel"},{value:"aluminum",label:"Aluminum"},{value:"copper",label:"Copper",disabled:!0},{value:"nickel",label:"Nickel"},{value:"zinc",label:"Zinc"},{value:"lead",label:"Lead"},{value:"tin",label:"Tin"}],ye={title:"Components/SimpleSelect/Stories",component:o,argTypes:M,decorators:[P],parameters:{actions:{argTypesRegex:"^on.*"}}},w=e=>{const[s,t]=i.useState(e.value||""),a=()=>{t(""),e.onReset&&e.onReset()};return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:l=>{t(l),e.onChange&&e.onChange(l)},onReset:e.reset?a:void 0,reset:e.reset,children:d.map(({value:l,label:r,disabled:c})=>n.jsx(p,{value:l,label:r,disabled:c,children:n.jsx(u,{variant:"Body1-Medium",children:r})},l))})})};w.args={label:"Select по умолчанию"};w.storyName="Одиночный выбор · SimpleSelect";const v=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,disabled:r,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};v.args={label:"Select с поиском",searchable:!0};v.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};v.storyName="Select с поиском";const S=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};S.args={label:"Disabled",disabled:!0};S.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};S.storyName="Заблокированный Select";const g=e=>{const[s,t]=i.useState(e.value||"apple");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a),D("onSelectionChange")(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};g.args={label:"Обработчик при выборе"};g.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};g.storyName="Select с коллбэком при выборе";const h=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};h.args={label:"Размер s",size:E.s};h.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};h.storyName="Select компактный";const y=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};y.args={label:"Скролл",scrollingItems:2};y.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};y.storyName="Select с настройкой скролла";const b=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};b.args={label:"Цвет success",color:N.success};b.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};b.storyName="Select в состоянии success";const C=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};C.args={label:"Цвет warning",color:N.warning};C.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};C.storyName="Select в состоянии warning";const x=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})})};x.args={label:"Цвет error",color:N.error};x.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};x.storyName="Select в состоянии error";const V=e=>{const[s,t]=i.useState(e.value||"");return n.jsx("div",{className:m.example,children:n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)}})})};V.args={label:"Пустой select"};V.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};V.storyName="Select пустой";const j=e=>{const[s,t]=i.useState(e.value||"");return n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,disabled:r,className:m.customOption,children:n.jsxs(O,{alignItems:"center",justifyContent:"space-between",width:"100%",children:[n.jsx(B,{}),n.jsxs(O,{flexDirection:"column",alignItems:"center",gap:"4px",children:[n.jsx(u,{variant:"Body1-Medium",children:l}),n.jsxs(u,{variant:"Caption",color:"success",children:["Дополнительное описание ",l]})]}),n.jsx(B,{})]})},a))})};j.args={label:"Select со стилизованными OptionItems"};j.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};j.storyName="Select со стилизованными OptionItems";const I=e=>{const[s,t]=i.useState("10"),a=[10,20,30,50,100],l=c=>c?`${Number(c)} записей на странице`:"",r=()=>{t(""),e.onReset&&e.onReset()};return n.jsx(o,{...e,value:s,displayValue:l(s),onChange:c=>{t(c.toString()),e.onChange&&e.onChange(c)},onReset:r,reset:!0,label:"Количество записей",children:a.map(c=>n.jsx(p,{value:c.toString(),label:c.toString(),children:n.jsxs(u,{variant:"Body1-Medium",children:[c," записей"]})},c))})};I.args={label:"Select с кастомным displayValue"};I.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};I.storyName="Select с кастомным displayValue";const T=e=>{const[s,t]=i.useState(e.value||"");return n.jsx(o,{...e,value:s,onChange:a=>{t(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:l,disabled:r})=>n.jsx(p,{value:a,label:l,disabled:r,children:n.jsx(u,{variant:"Body1-Medium",children:l})},a))})};T.args={label:"Материал",searchable:!0,presentation:"sheet"};T.storyName="SimpleSelect в виде шторки";const be=["SelectDefault","SelectWithSearch","SelectDisabled","SelectWithSelectionCallback","SelectCompact","SelectScrollingItems","SelectSuccess","SelectWarning","SelectError","SelectEmpty","SelectWithCustomOptions","SelectWithDisplayValue","SimpleSelectSheet"];w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  const handleReset = () => {
    setValue('');
    if (args.onReset) {
      args.onReset();
    }
  };
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }} onReset={args.reset ? handleReset : undefined} reset={args.reset}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label} disabled={disabled}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label} disabled={disabled}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...S.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || 'apple');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
      action('onSelectionChange')(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...b.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...C.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {options.map(({
        value,
        label,
        disabled
      }) => <OptionItem key={value} value={value} label={label}>
            <Typography variant="Body1-Medium">{label}</Typography>
          </OptionItem>)}
      </SimpleSelect>
    </div>;
}`,...x.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div className={styles.example}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {/* No options */}
      </SimpleSelect>
    </div>;
}`,...V.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <SimpleSelect {...args} value={value} onChange={newValue => {
    setValue(newValue);
    args.onChange && args.onChange(newValue);
  }}>
      {options.map(({
      value,
      label,
      disabled
    }) => <OptionItem key={value} value={value} label={label} disabled={disabled} className={styles.customOption}>
          <Box alignItems="center" justifyContent="space-between" width="100%">
            <IconSelectionContains24 />
            <Box flexDirection="column" alignItems="center" gap="4px">
              <Typography variant="Body1-Medium">{label}</Typography>
              <Typography variant="Caption" color="success">
                Дополнительное описание {label}
              </Typography>
            </Box>
            <IconSelectionContains24 />
          </Box>
        </OptionItem>)}
    </SimpleSelect>;
}`,...j.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [paginationValue, setPaginationValue] = useState('10');
  const pageSizes = [10, 20, 30, 50, 100];
  const generateDisplayValue = (val: string) => {
    if (!val) return '';
    const num = Number(val);
    return \`\${num} записей на странице\`;
  };
  const handleReset = () => {
    setPaginationValue('');
    args.onReset && args.onReset();
  };
  return <SimpleSelect {...args} value={paginationValue} displayValue={generateDisplayValue(paginationValue)} onChange={newValue => {
    setPaginationValue(newValue.toString());
    args.onChange && args.onChange(newValue);
  }} onReset={handleReset} reset label="Количество записей">
      {pageSizes.map(pageSize => <OptionItem key={pageSize} value={pageSize.toString()} label={pageSize.toString()}>
          <Typography variant="Body1-Medium">{pageSize} записей</Typography>
        </OptionItem>)}
    </SimpleSelect>;
}`,...I.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <SimpleSelect {...args} value={value} onChange={newValue => {
    setValue(newValue);
    args.onChange && args.onChange(newValue);
  }}>
      {options.map(({
      value: optionValue,
      label,
      disabled
    }) => <OptionItem key={optionValue} value={optionValue} label={label} disabled={disabled}>
          <Typography variant="Body1-Medium">{label}</Typography>
        </OptionItem>)}
    </SimpleSelect>;
}`,...T.parameters?.docs?.source}}};export{h as SelectCompact,w as SelectDefault,S as SelectDisabled,V as SelectEmpty,x as SelectError,y as SelectScrollingItems,b as SelectSuccess,C as SelectWarning,j as SelectWithCustomOptions,I as SelectWithDisplayValue,v as SelectWithSearch,g as SelectWithSelectionCallback,T as SimpleSelectSheet,be as __namedExportsOrder,ye as default};
