import{j as n,r as u}from"./iframe-BYykZ_dh.js";import{c as k}from"./colorsMapping-C6bFIk14.js";import{s as R}from"./index-DpjaEmUG.js";import{B as f}from"./index-B4qyLiO2.js";import{C as N}from"./index-DIdCXCGA.js";import{m as W}from"./index-D_PZCy_T.js";import{M as o}from"./index-DRoojLVv.js";import{O as i}from"./index-t_DGjUd6.js";import{T as A}from"./index-O0xc8eV4.js";import{a as _}from"./argsTypes-DvCxmWoK.js";import"./preload-helper-PPVm8Dsz.js";import"./16-CqrGK9Wu.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./StaticIcon-BLmH574y.js";import"./IconFrame-DTRoOq1P.js";import"./index-D35IBEYZ.js";import"./index-Dv27tii8.js";import"./16-BTS0aNVV.js";import"./16-SxOONT20.js";import"./getIcon-D2WqDtWv.js";import"./usePresentation-DX55xszD.js";import"./index-jd3Bo4kP.js";import"./index-C_40xzGa.js";import"./Button.module-WIfoePBn.js";import"./24-Qf9WEe-N.js";import"./useDialogFocus-BEQ60Mni.js";import"./floating-ui.react-Dslb7_EZ.js";import"./useSwipeToClose-D_esSlVc.js";import"./useFloatingReferenceSync-CCr0yOLA.js";import"./16-BTe_hQa-.js";import"./index-cmLlE_xX.js";import"./types-TdnjS80C.js";import"./index-DfXZVRU1.js";import"./index-BS2eHLP_.js";import"./generateUUID-M57HTP56.js";import"./24-CZIGCjT3.js";import"./index-CSwkdjjC.js";const J="MultiSelect-module__wrapper___Yjvxi",P="MultiSelect-module__customOption___27eL7",E={wrapper:J,customOption:P},{action:X}=__STORYBOOK_MODULE_ACTIONS__,B=a=>n.jsx("div",{className:E.wrapper,children:n.jsx(a,{})}),c=[{value:"steel",label:"High-Strength Low-Alloy Steel"},{value:"aluminum",label:"Aluminum"},{value:"copper",label:"Copper",disabled:!0},{value:"nickel",label:"Nickel"},{value:"zinc",label:"Zinc"},{value:"lead",label:"Lead"},{value:"tin",label:"Tin"}],p=({option:a,isSelected:t=!1})=>n.jsxs(f,{alignItems:"center",gap:"8px",children:[n.jsx(N,{checked:t,disabled:a.disabled,onChange:()=>{},style:{pointerEvents:"none"}}),n.jsx(A,{variant:"Body1-Medium",children:a.label})]}),Ie={title:"Components/MultiSelect/Stories",component:o,argTypes:_,decorators:[B],parameters:{actions:{argTypesRegex:"^on.*"}}},j=a=>{const[t,l]=u.useState(a.value||[]),s=r=>{l(r),a.onChange&&a.onChange(r)},e=()=>{l([]),a.onReset&&a.onReset()};return n.jsx(o,{...a,value:t,onChange:s,onReset:a.reset?e:void 0,reset:a.reset,children:c.map(r=>n.jsx(i,{value:r.value,label:r.label,disabled:r.disabled,children:n.jsx(p,{option:r})},r.value))})};j.args={label:"MultiSelect по умолчанию"};j.storyName="Множественный выбор · MultiSelect";const d=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};d.args={label:"MultiSelect с поиском",searchable:!0};d.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};d.storyName="MultiSelect с поиском";const h=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,children:n.jsx(p,{option:e})},e.value))})};h.args={label:"Disabled",disabled:!0};h.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};h.storyName="Заблокированный MultiSelect";const m=a=>{const[t,l]=u.useState(a.value||["aluminum"]),s=e=>{l(e),a.onChange&&a.onChange(e),X("onSelectionChange")(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};m.args={label:"Обработчик при выборе"};m.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};m.storyName="MultiSelect с коллбэком при выборе";const g=a=>{const[t,l]=u.useState(a.value||["steel","aluminum","nickel","zinc"]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};g.args={label:"MultiSelect с тегами"};g.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};g.storyName="MultiSelect с тегами";const b=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};b.args={label:"Размер s",size:R.s};b.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};b.storyName="MultiSelect компактный";const v=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};v.args={label:"Скролл",scrollingItems:2};v.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};v.storyName="MultiSelect с настройкой скролла";const S=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};S.args={label:"Цвет success",color:k.success};S.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};S.storyName="MultiSelect в состоянии success";const C=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};C.args={label:"Цвет warning",color:k.warning};C.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};C.storyName="MultiSelect в состоянии warning";const M=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};M.args={label:"Цвет error",color:k.error};M.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};M.storyName="MultiSelect в состоянии error";const x=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s})};x.args={label:"Пустой MultiSelect"};x.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};x.storyName="MultiSelect пустой";const y=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(({value:e,label:r,disabled:T})=>n.jsx(i,{value:e,label:r,disabled:T,className:E.customOption,children:n.jsxs(f,{alignItems:"center",justifyContent:"space-between",width:"100%",children:[n.jsx(W,{}),n.jsxs(f,{flexDirection:"column",alignItems:"center",gap:"4px",children:[n.jsx(A,{variant:"Body1-Medium",children:r}),n.jsxs(A,{variant:"Caption",color:"success",children:["Дополнительное описание ",r]})]}),n.jsx(W,{})]})},e))})};y.args={label:"MultiSelect со стилизованными OptionItems"};y.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};y.storyName="MultiSelect со стилизованными OptionItems";const V=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};V.args={label:'MultiSelect с кнопкой "Выбрать все"',showSelectAll:!0};V.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};V.storyName="MultiSelect с выбором всех";const I=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};I.args={label:"MultiSelect с очисткой поиска при выборе",searchable:!0,clearSearchOnSelect:!0};I.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};I.storyName="MultiSelect с очисткой поиска";const O=a=>{const[t,l]=u.useState(a.value||["steel","aluminum"]),s=r=>{l(r),a.onChange&&a.onChange(r)},e=()=>{l([]),a.onReset&&a.onReset()};return n.jsx(o,{...a,value:t,onChange:s,onReset:e,reset:!0,children:c.map(r=>n.jsx(i,{value:r.value,label:r.label,disabled:r.disabled,children:n.jsx(p,{option:r})},r.value))})};O.args={label:"MultiSelect с кнопкой сброса"};O.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};O.storyName="MultiSelect с кнопкой сброса";const w=a=>{const[t,l]=u.useState(a.value||[]),s=e=>{l(e),a.onChange&&a.onChange(e)};return n.jsx(o,{...a,value:t,onChange:s,children:c.map(e=>n.jsx(i,{value:e.value,label:e.label,disabled:e.disabled,children:n.jsx(p,{option:e})},e.value))})};w.args={label:"Материалы",searchable:!0,showSelectAll:!0,presentation:"sheet"};w.storyName="MultiSelect в виде шторки";const Oe=["MultiSelectDefault","MultiSelectWithSearch","MultiSelectDisabled","MultiSelectSelectionCallback","MultiSelectWithTags","MultiSelectCompact","MultiSelectScrollingItems","MultiSelectSuccess","MultiSelectWarning","MultiSelectError","MultiSelectEmpty","MultiSelectWithCustomOptions","MultiSelectWithSelectAll","MultiSelectWithClearSearch","MultiSelectWithReset","MultiSelectSheet"];j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue([]);
    if (args.onReset) {
      args.onReset();
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange} onReset={args.reset ? handleReset : undefined} reset={args.reset}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...j.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...d.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || ['aluminum']);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
    action('onSelectionChange')(newValue);
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || ['steel', 'aluminum', 'nickel', 'zinc']);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...b.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...S.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...C.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...M.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {/* No options */}
    </MultiSelect>;
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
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
    </MultiSelect>;
}`,...y.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...V.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...I.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || ['steel', 'aluminum']);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  const handleReset = () => {
    setValue([]);
    if (args.onReset) {
      args.onReset();
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange} onReset={handleReset} reset>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...O.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(args: IMultiSelectProps): JSX.Element => {
  const [value, setValue] = useState<Array<string | number>>(args.value || []);
  const handleChange = (newValue: Array<string | number>) => {
    setValue(newValue);
    if (args.onChange) {
      args.onChange(newValue);
    }
  };
  return <MultiSelect {...args} value={value} onChange={handleChange}>
      {options.map(option => <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <OptionWithCheckbox option={option} />
        </OptionItem>)}
    </MultiSelect>;
}`,...w.parameters?.docs?.source}}};export{b as MultiSelectCompact,j as MultiSelectDefault,h as MultiSelectDisabled,x as MultiSelectEmpty,M as MultiSelectError,v as MultiSelectScrollingItems,m as MultiSelectSelectionCallback,w as MultiSelectSheet,S as MultiSelectSuccess,C as MultiSelectWarning,I as MultiSelectWithClearSearch,y as MultiSelectWithCustomOptions,O as MultiSelectWithReset,d as MultiSelectWithSearch,V as MultiSelectWithSelectAll,g as MultiSelectWithTags,Oe as __namedExportsOrder,Ie as default};
