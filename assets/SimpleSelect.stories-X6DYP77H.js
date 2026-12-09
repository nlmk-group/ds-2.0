import{j as n,d as T}from"./icons-Bxu0fHTk.js";import{r as p}from"./iframe-CnslZqWi.js";import{c as w}from"./colorsMapping-C6bFIk14.js";import{s as E}from"./index-CevFCcTG.js";import{B as O}from"./index-BdhlgwVE.js";import{O as c}from"./index-DwlQwyYL.js";import{S as o}from"./index-uwkY0AHO.js";import{T as i}from"./index-DWNCB1kg.js";import{a as M}from"./argsTypes-DhXIztCw.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-zjGfe83f.js";import"./index-nAHBpyLT.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-CnPuLgkO.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./floating-ui.react-Ef3bVfjL.js";import"./generateUUID-M57HTP56.js";const f="SimpleSelect-module__wrapper___d4RGZ",R="SimpleSelect-module__customOption___fN8BE",B={wrapper:f,customOption:R},{action:N}=__STORYBOOK_MODULE_ACTIONS__,_=e=>n.jsx("div",{className:B.wrapper,children:n.jsx(e,{})}),d=[{value:"steel",label:"High-Strength Low-Alloy Steel"},{value:"aluminum",label:"Aluminum"},{value:"copper",label:"Copper",disabled:!0},{value:"nickel",label:"Nickel"},{value:"zinc",label:"Zinc"},{value:"lead",label:"Lead"},{value:"tin",label:"Tin"}],se={title:"Components/SimpleSelect/Stories",component:o,argTypes:M,decorators:[_],parameters:{actions:{argTypesRegex:"^on.*"}}},I=e=>{const[s,l]=p.useState(e.value||""),a=()=>{l(""),e.onReset&&e.onReset()};return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:t=>{l(t),e.onChange&&e.onChange(t)},onReset:e.reset?a:void 0,reset:e.reset,children:d.map(({value:t,label:r,disabled:u})=>n.jsx(c,{value:t,label:r,disabled:u,children:n.jsx(i,{variant:"Body1-Medium",children:r})},t))})})};I.args={label:"Select по умолчанию"};I.storyName="Одиночный выбор · SimpleSelect";const m=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,disabled:r,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};m.args={label:"Select с поиском",searchable:!0};m.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};m.storyName="Select с поиском";const g=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};g.args={label:"Disabled",disabled:!0};g.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};g.storyName="Заблокированный Select";const v=e=>{const[s,l]=p.useState(e.value||"apple");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a),N("onSelectionChange")(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};v.args={label:"Обработчик при выборе"};v.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};v.storyName="Select с коллбэком при выборе";const S=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};S.args={label:"Размер s",size:E.s};S.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};S.storyName="Select компактный";const h=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};h.args={label:"Скролл",scrollingItems:2};h.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};h.storyName="Select с настройкой скролла";const y=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};y.args={label:"Цвет success",color:w.success};y.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};y.storyName="Select в состоянии success";const b=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};b.args={label:"Цвет warning",color:w.warning};b.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};b.storyName="Select в состоянии warning";const C=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,children:n.jsx(i,{variant:"Body1-Medium",children:t})},a))})})};C.args={label:"Цвет error",color:w.error};C.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};C.storyName="Select в состоянии error";const x=e=>{const[s,l]=p.useState(e.value||"");return n.jsx("div",{style:{padding:"50px"},children:n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)}})})};x.args={label:"Пустой select"};x.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};x.storyName="Select пустой";const V=e=>{const[s,l]=p.useState(e.value||"");return n.jsx(o,{...e,value:s,onChange:a=>{l(a),e.onChange&&e.onChange(a)},children:d.map(({value:a,label:t,disabled:r})=>n.jsx(c,{value:a,label:t,disabled:r,className:B.customOption,children:n.jsxs(O,{alignItems:"center",justifyContent:"space-between",width:"100%",children:[n.jsx(T,{}),n.jsxs(O,{flexDirection:"column",alignItems:"center",gap:"4px",children:[n.jsx(i,{variant:"Body1-Medium",children:t}),n.jsxs(i,{variant:"Caption",color:"success",children:["Дополнительное описание ",t]})]}),n.jsx(T,{})]})},a))})};V.args={label:"Select со стилизованными OptionItems"};V.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};V.storyName="Select со стилизованными OptionItems";const j=e=>{const[s,l]=p.useState("10"),a=[10,20,30,50,100],t=u=>u?`${Number(u)} записей на странице`:"",r=()=>{l(""),e.onReset&&e.onReset()};return n.jsx(o,{...e,value:s,displayValue:t(s),onChange:u=>{l(u.toString()),e.onChange&&e.onChange(u)},onReset:r,reset:!0,label:"Количество записей",children:a.map(u=>n.jsx(c,{value:u.toString(),label:u.toString(),children:n.jsxs(i,{variant:"Body1-Medium",children:[u," записей"]})},u))})};j.args={label:"Select с кастомным displayValue"};j.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};j.storyName="Select с кастомным displayValue";const re=["SelectDefault","SelectWithSearch","SelectDisabled","SelectWithSelectionCallback","SelectCompact","SelectScrollingItems","SelectSuccess","SelectWarning","SelectError","SelectEmpty","SelectWithCustomOptions","SelectWithDisplayValue"];I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  const handleReset = () => {
    setValue('');
    if (args.onReset) {
      args.onReset();
    }
  };
  return <div style={{
    padding: '50px'
  }}>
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
}`,...I.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div style={{
    padding: '50px'
  }}>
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
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div style={{
    padding: '50px'
  }}>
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
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || 'apple');
  return <div style={{
    padding: '50px'
  }}>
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
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div style={{
    padding: '50px'
  }}>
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
}`,...S.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  return <div style={{
    padding: '50px'
  }}>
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
  return <div style={{
    padding: '50px'
  }}>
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
  return <div style={{
    padding: '50px'
  }}>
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
  return <div style={{
    padding: '50px'
  }}>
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
  return <div style={{
    padding: '50px'
  }}>
      <SimpleSelect {...args} value={value} onChange={newValue => {
      setValue(newValue);
      args.onChange && args.onChange(newValue);
    }}>
        {/* No options */}
      </SimpleSelect>
    </div>;
}`,...x.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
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
}`,...V.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: ISelectProps): JSX.Element => {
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
}`,...j.parameters?.docs?.source}}};export{S as SelectCompact,I as SelectDefault,g as SelectDisabled,x as SelectEmpty,C as SelectError,h as SelectScrollingItems,y as SelectSuccess,b as SelectWarning,V as SelectWithCustomOptions,j as SelectWithDisplayValue,m as SelectWithSearch,v as SelectWithSelectionCallback,re as __namedExportsOrder,se as default};
