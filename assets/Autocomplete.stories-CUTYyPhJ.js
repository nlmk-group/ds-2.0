import{j as u,r as t}from"./iframe-B4O91zr2.js";import{A as r}from"./index-0GBtD3Ks.js";import{B as x}from"./index-DT1MK_7e.js";import{T as h}from"./index-CDazR1YD.js";import{g as v}from"./styles.module-G7Q0mNs_.js";import{a as y}from"./argsTypes-BFr6lVn-.js";import"./preload-helper-PPVm8Dsz.js";import"./colorsMapping-C6bFIk14.js";import"./index-OSOoiXIJ.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-Db6L6z2r.js";import"./32-D94jt1lC.js";import"./24-DUYPWYVF.js";import"./24-BXVE6HVR.js";import"./24-Dwi2z0Wd.js";import"./24-At_qEZPV.js";import"./24-HH1e4UBx.js";import"./24-BpEtLLL8.js";import"./24-C5F9Y4vL.js";import"./24-BkP3DK1p.js";import"./24-CfgKu4GZ.js";import"./24-BQjfBwdk.js";import"./16-B7JiEiZm.js";import"./24-BobznWj5.js";import"./24-DHAjWUtc.js";import"./24-vBsfzmuq.js";import"./24-BeFEq-pe.js";import"./16-CKfWeBtZ.js";import"./16-f9__Y45n.js";import"./16-DvglqSBi.js";import"./16-DlF0hgAb.js";import"./16-CgHqJ2I2.js";import"./16-BapwAJFK.js";import"./index-C48z0OF0.js";import"./index-DEEMPWAj.js";import"./index-BOM_YDKN.js";import"./useFloatingReferenceSync-CX2M6TTQ.js";import"./index-CGEPKUFo.js";import"./types-TdnjS80C.js";import"./index-DFe19ajf.js";import"./floating-ui.react-8Stg3hCF.js";import"./index-DywcMK3q.js";import"./index-Dp7Zd5GY.js";import"./index-U6kB9wWh.js";import"./generateUUID-M57HTP56.js";const m=[{id:1,value:"blast_furnace",label:"Доменная печь"},{id:2,value:"converter",label:"Конвертер"},{id:3,value:"rolling_mill",label:"Прокатный стан"},{id:4,value:"sinter_plant",label:"Агломерационная фабрика"},{id:5,value:"coke_plant",label:"Коксовая батарея"},{id:6,value:"steel_ladle",label:"Сталеразливочный ковш"},{id:7,value:"continuous_casting",label:"Машина непрерывного литья"},{id:8,value:"electric_furnace",label:"Электродуговая печь"},{id:9,value:"oxygen_plant",label:"Кислородная станция"},{id:10,value:"heat_treatment",label:"Термическая обработка"}],E=t.createContext({}),D=({children:e})=>u.jsx(E.Provider,{value:{},children:e}),L=e=>u.jsx("div",{className:v.wrapper,style:{padding:"50px"},children:e()}),he={title:"Components/Autocomplete/Stories",component:r,argTypes:y,decorators:[e=>u.jsx(D,{children:u.jsx(e,{})}),L],parameters:{actions:{argTypesRegex:"^on.*"}}},c=e=>{const[o,a]=t.useState(e.items??m),[s,l]=t.useState(void 0);return t.useEffect(()=>{a(e.items??m)},[e.items]),u.jsx(r,{...e,items:o,nameGetter:n=>n.label||"",onCreateItem:void 0,selected:s,onChange:l})};c.storyName="Автодополнение · Autocomplete";const p=()=>{const[e]=t.useState(m),[o,a]=t.useState(void 0);return u.jsx(r,{items:e,nameGetter:s=>s.label||"",onChange:a,selected:o,totalText:"Найдено:",label:"Autocomplete с кастомным текстом 'Total'"})};p.storyName='Autocomplete с кастомным текстом "Total"';const d=()=>{const[e,o]=t.useState([]),[a,s]=t.useState(void 0),[l,n]=t.useState(!1),b=t.useCallback(i=>{n(!0),setTimeout(()=>{const I=m.filter(f=>f.label?.toLowerCase().includes(i.toLowerCase()));o(I),n(!1)},1e3)},[]);return u.jsx(r,{items:e,nameGetter:i=>i.label||"",onChange:s,selected:a,isLoading:l,onLoadOptions:b,label:"Autocomplete с асинхронной загрузкой данных",placeholder:"Начните вводить для поиска..."})};d.storyName="Autocomplete с асинхронной загрузкой";const C=()=>{const[e,o]=t.useState(m),[a,s]=t.useState(void 0),l=t.useCallback(n=>{const b={id:e.length+1,value:n.toLowerCase().replace(/\s+/g,"_"),label:n};o(i=>[...i,b]),s(b)},[e]);return u.jsx(r,{items:e,nameGetter:n=>n.label||"",onChange:s,selected:a,onCreateItem:l,createItemText:n=>`Создать новый элемент: ${n}`,label:"Autocomplete с возможностью создания элементов",placeholder:"Введите название или создайте новый элемент"})};C.storyName="Autocomplete с созданием новых элементов";const S=()=>{const[e]=t.useState(m),[o,a]=t.useState(void 0),s=t.useCallback(l=>u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[u.jsxs(h,{variant:"Body-Medium",color:"var(--spectrum-red-50)",children:["ID: ",l.id]}),u.jsx(h,{color:"var(--steel-90)",children:l.label}),u.jsxs(h,{variant:"Caption-Medium",color:"var(--steel-70)",children:["(",l.value,")"]})]}),[]);return u.jsx(r,{items:e,nameGetter:l=>l.label||"",onChange:a,selected:o,renderLabel:s,label:"Autocomplete с кастомным рендерингом опций",showTooltip:!0})};S.storyName="Autocomplete с кастомным рендерингом опций";const A=()=>{const[e]=t.useState(m),[o,a]=t.useState(void 0);return u.jsx(r,{items:e,nameGetter:s=>s.label||"",onChange:a,selected:o,withPortal:!0,portalContainerId:"root",label:"Autocomplete с рендерингом через портал"})};A.storyName="Autocomplete с рендерингом через портал";const g=()=>{const[e]=t.useState(m);return u.jsxs(x,{display:"flex",flexDirection:"column",gap:"20px",children:[u.jsx(r,{items:e,nameGetter:o=>o.label||"",onChange:()=>{},size:"xs",label:"Размер XS"}),u.jsx(r,{items:e,nameGetter:o=>o.label||"",onChange:()=>{},size:"s",label:"Размер S"}),u.jsx(r,{items:e,nameGetter:o=>o.label||"",onChange:()=>{},size:"m",label:"Размер M (по умолчанию)"})]})};g.storyName="Autocomplete с разными размерами";const Ie=["AutocompleteDefault","AutocompleteWithCustomTotalText","AutocompleteWithAsyncLoading","AutocompleteWithCreateItem","AutocompleteWithCustomRendering","AutocompleteWithPortal","AutocompleteWithSizes"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: IAutocompleteProps): JSX.Element => {
  const [items, setItems] = useState<IAutocompleteValue[]>(args.items ?? defaultOptions);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  useEffect(() => {
    setItems(args.items ?? defaultOptions);
  }, [args.items]);
  return <Autocomplete {...args} items={items} nameGetter={item => item.label || ''} onCreateItem={undefined} selected={selected} onChange={setSelected} />;
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [items] = useState<IAutocompleteValue[]>(defaultOptions);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  return <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={setSelected} selected={selected} totalText="Найдено:" label="Autocomplete с кастомным текстом 'Total'" />;
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [items, setItems] = useState<IAutocompleteValue[]>([]);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const handleLoadOptions = useCallback((query: string) => {
    setIsLoading(true);
    setTimeout(() => {
      const filteredItems = defaultOptions.filter(item => item.label?.toLowerCase().includes(query.toLowerCase()));
      setItems(filteredItems);
      setIsLoading(false);
    }, 1000);
  }, []);
  return <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={setSelected} selected={selected} isLoading={isLoading} onLoadOptions={handleLoadOptions} label="Autocomplete с асинхронной загрузкой данных" placeholder="Начните вводить для поиска..." />;
}`,...d.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [items, setItems] = useState<IAutocompleteValue[]>(defaultOptions);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  const handleCreateItem = useCallback((value: string) => {
    const newItem: IAutocompleteValue = {
      id: items.length + 1,
      value: value.toLowerCase().replace(/\\s+/g, '_'),
      label: value
    };
    setItems(prevItems => [...prevItems, newItem]);
    setSelected(newItem);
  }, [items]);
  return <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={setSelected} selected={selected} onCreateItem={handleCreateItem} createItemText={value => \`Создать новый элемент: \${value}\`} label="Autocomplete с возможностью создания элементов" placeholder="Введите название или создайте новый элемент" />;
}`,...C.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [items] = useState<IAutocompleteValue[]>(defaultOptions);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  const renderCustomLabel = useCallback((item: IAutocompleteValue) => {
    return <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
        <Typography variant="Body-Medium" color="var(--spectrum-red-50)">
          ID: {item.id}
        </Typography>
        <Typography color="var(--steel-90)">{item.label}</Typography>
        <Typography variant="Caption-Medium" color="var(--steel-70)">
          ({item.value})
        </Typography>
      </div>;
  }, []);
  return <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={setSelected} selected={selected} renderLabel={renderCustomLabel} label="Autocomplete с кастомным рендерингом опций" showTooltip={true} />;
}`,...S.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [items] = useState<IAutocompleteValue[]>(defaultOptions);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  return <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={setSelected} selected={selected} withPortal={true} portalContainerId="root" label="Autocomplete с рендерингом через портал" />;
}`,...A.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [items] = useState<IAutocompleteValue[]>(defaultOptions);
  return <Box display="flex" flexDirection="column" gap="20px">
      <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={() => {}} size="xs" label="Размер XS" />

      <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={() => {}} size="s" label="Размер S" />

      <Autocomplete items={items} nameGetter={item => item.label || ''} onChange={() => {}} size="m" label="Размер M (по умолчанию)" />
    </Box>;
}`,...g.parameters?.docs?.source}}};export{c as AutocompleteDefault,d as AutocompleteWithAsyncLoading,C as AutocompleteWithCreateItem,S as AutocompleteWithCustomRendering,p as AutocompleteWithCustomTotalText,A as AutocompleteWithPortal,g as AutocompleteWithSizes,Ie as __namedExportsOrder,he as default};
