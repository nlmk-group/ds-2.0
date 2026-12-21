import{j as e,R as m,r as i}from"./iframe-BYykZ_dh.js";import{B as h}from"./index-B4qyLiO2.js";import{R as d,E as r}from"./index-BCERXnCN.js";import{T as v}from"./index-O0xc8eV4.js";import{g as C}from"./styles.module-G7Q0mNs_.js";import{a as E}from"./argsTypes-D9qLs55Z.js";import"./preload-helper-PPVm8Dsz.js";const b=a=>e.jsx("div",{className:C.wrapper,children:e.jsx(a,{})}),j={title:"Components/Radio/Stories",component:d,decorators:[b],argTypes:E},l=({checked:a,...u})=>{const t=m.useId(),[o,n]=i.useState(a?u.value:"");i.useEffect(()=>{n(a?u.value:"")},[a,u.value]);const c=p=>{n(p.target.value),u.onChange?.(p)},g=o==="option 2"?"Москва":u.label;return e.jsxs("fieldset",{style:{border:0,padding:0,margin:0,color:"var(--steel-90)"},children:[e.jsx("legend",{children:"Площадка отгрузки"}),e.jsxs(h,{flexDirection:"column",gap:"8px",children:[e.jsx(d,{name:t,...u,checked:o===u.value,onChange:c}),e.jsx(d,{name:u.name??t,checked:o==="option 2",onChange:c,value:"option 2",label:"Москва"}),e.jsxs(v,{variant:"Body1-Bold",color:"var(--steel-90)",children:["Площадка: ",o?g:"не выбрана"]})]})]})};l.storyName="Переключатель вариантов · Radio";l.args={value:"option 1",label:"Липецк",checked:!1};const s=()=>{const a=m.useId(),[u,t]=i.useState(r.brand),o=[{value:r.brand,label:"Ожидает проверки"},{value:r.success,label:"Соответствует требованиям"},{value:r.warning,label:"Нужна повторная проба"},{value:r.error,label:"Обнаружен дефект"}];return e.jsxs("fieldset",{style:{border:0,padding:0,margin:0,color:"var(--steel-90)"},children:[e.jsx("legend",{children:"Результат контроля партии"}),e.jsx(h,{flexDirection:"column",gap:12,children:o.map(({value:n,label:c})=>e.jsx(d,{name:a,color:n,value:n,label:c,checked:u===n,onChange:()=>t(n)},n))})]})};s.storyName="Статус проверки";s.parameters={controls:{disable:!0}};const S=["RadioDefault","RadioColors"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  checked: initialChecked,
  ...args
}: IRadioProps): JSX.Element => {
  const name = React.useId();
  const [checked, setChecked] = useState(initialChecked ? args.value : '');
  useEffect(() => {
    setChecked(initialChecked ? args.value : '');
  }, [initialChecked, args.value]);
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.value);
    args.onChange?.(event);
  };
  const selectedLabel = checked === 'option 2' ? 'Москва' : args.label;
  return <fieldset style={{
    border: 0,
    padding: 0,
    margin: 0,
    color: 'var(--steel-90)'
  }}>
      <legend>Площадка отгрузки</legend>
      <Box flexDirection="column" gap="8px">
        <Radio name={name} {...args} checked={checked === args.value} onChange={handleChange} />
        <Radio name={args.name ?? name} checked={checked === 'option 2'} onChange={handleChange} value="option 2" label="Москва" />
        <Typography variant="Body1-Bold" color="var(--steel-90)">
          Площадка: {checked ? selectedLabel : 'не выбрана'}
        </Typography>
      </Box>
    </fieldset>;
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const name = React.useId();
  const [selected, setSelected] = useState(ERadioColors.brand);
  const options = [{
    value: ERadioColors.brand,
    label: 'Ожидает проверки'
  }, {
    value: ERadioColors.success,
    label: 'Соответствует требованиям'
  }, {
    value: ERadioColors.warning,
    label: 'Нужна повторная проба'
  }, {
    value: ERadioColors.error,
    label: 'Обнаружен дефект'
  }];
  return <fieldset style={{
    border: 0,
    padding: 0,
    margin: 0,
    color: 'var(--steel-90)'
  }}>
      <legend>Результат контроля партии</legend>
      <Box flexDirection="column" gap={12}>
        {options.map(({
        value,
        label
      }) => <Radio key={value} name={name} color={value} value={value} label={label} checked={selected === value} onChange={() => setSelected(value)} />)}
      </Box>
    </fieldset>;
}`,...s.parameters?.docs?.source}}};export{s as RadioColors,l as RadioDefault,S as __namedExportsOrder,j as default};
