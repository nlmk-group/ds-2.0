import{j as u,r as t}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import{A as r}from"./index-CW0yWtZm.js";import{B as x}from"./index-t2bI77_m.js";import"./index-B_jgpl5Z.js";import"./index-BycpSs2U.js";import{T as h}from"./index-B_kLj5F2.js";import{g as v}from"./styles.module-G7Q0mNs_.js";import{a as y}from"./argsTypes-BFr6lVn-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-HRl3pzl6.js";import"./index-AbuWGOmL.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./colorsMapping-C6bFIk14.js";import"./24-akf9yawQ.js";import"./StaticIcon-B7YP3__2.js";import"./IconFrame-CHyyB3dG.js";import"./index-DzkNiD90.js";import"./16-CU3_1Je5.js";import"./index-DYZ0SIN3.js";import"./useFloatingReferenceSync-BCFNHH69.js";import"./16-B9HCKPVy.js";import"./floating-ui.react-fKuxwpPd.js";import"./index-B_SA9IgH.js";import"./index-Dq0Ir8Fv.js";import"./generateUUID-M57HTP56.js";const m=[{id:1,value:"blast_furnace",label:"Доменная печь"},{id:2,value:"converter",label:"Конвертер"},{id:3,value:"rolling_mill",label:"Прокатный стан"},{id:4,value:"sinter_plant",label:"Агломерационная фабрика"},{id:5,value:"coke_plant",label:"Коксовая батарея"},{id:6,value:"steel_ladle",label:"Сталеразливочный ковш"},{id:7,value:"continuous_casting",label:"Машина непрерывного литья"},{id:8,value:"electric_furnace",label:"Электродуговая печь"},{id:9,value:"oxygen_plant",label:"Кислородная станция"},{id:10,value:"heat_treatment",label:"Термическая обработка"}],E=t.createContext({}),D=({children:e})=>u.jsx(E.Provider,{value:{},children:e}),L=e=>u.jsx("div",{className:v.wrapper,style:{padding:"50px"},children:e()}),ue={title:"Components/Autocomplete/Stories",component:r,argTypes:y,decorators:[e=>u.jsx(D,{children:u.jsx(e,{})}),L],parameters:{actions:{argTypesRegex:"^on.*"}}},i=e=>{const[o,a]=t.useState(e.items??m),[s,l]=t.useState(void 0);return t.useEffect(()=>{a(e.items??m)},[e.items]),u.jsx(r,{...e,items:o,nameGetter:n=>n.label||"",onCreateItem:void 0,selected:s,onChange:l})};i.storyName="Автодополнение · Autocomplete";const p=()=>{const[e]=t.useState(m),[o,a]=t.useState(void 0);return u.jsx(r,{items:e,nameGetter:s=>s.label||"",onChange:a,selected:o,totalText:"Найдено:",label:"Autocomplete с кастомным текстом 'Total'"})};p.storyName='Autocomplete с кастомным текстом "Total"';const d=()=>{const[e,o]=t.useState([]),[a,s]=t.useState(void 0),[l,n]=t.useState(!1),b=t.useCallback(c=>{n(!0),setTimeout(()=>{const I=m.filter(f=>f.label?.toLowerCase().includes(c.toLowerCase()));o(I),n(!1)},1e3)},[]);return u.jsx(r,{items:e,nameGetter:c=>c.label||"",onChange:s,selected:a,isLoading:l,onLoadOptions:b,label:"Autocomplete с асинхронной загрузкой данных",placeholder:"Начните вводить для поиска..."})};d.storyName="Autocomplete с асинхронной загрузкой";const C=()=>{const[e,o]=t.useState(m),[a,s]=t.useState(void 0),l=t.useCallback(n=>{const b={id:e.length+1,value:n.toLowerCase().replace(/\s+/g,"_"),label:n};o(c=>[...c,b]),s(b)},[e]);return u.jsx(r,{items:e,nameGetter:n=>n.label||"",onChange:s,selected:a,onCreateItem:l,createItemText:n=>`Создать новый элемент: ${n}`,label:"Autocomplete с возможностью создания элементов",placeholder:"Введите название или создайте новый элемент"})};C.storyName="Autocomplete с созданием новых элементов";const S=()=>{const[e]=t.useState(m),[o,a]=t.useState(void 0),s=t.useCallback(l=>u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[u.jsxs(h,{variant:"Body-Medium",color:"var(--spectrum-red-50)",children:["ID: ",l.id]}),u.jsx(h,{color:"var(--steel-90)",children:l.label}),u.jsxs(h,{variant:"Caption-Medium",color:"var(--steel-70)",children:["(",l.value,")"]})]}),[]);return u.jsx(r,{items:e,nameGetter:l=>l.label||"",onChange:a,selected:o,renderLabel:s,label:"Autocomplete с кастомным рендерингом опций",showTooltip:!0})};S.storyName="Autocomplete с кастомным рендерингом опций";const A=()=>{const[e]=t.useState(m),[o,a]=t.useState(void 0);return u.jsx(r,{items:e,nameGetter:s=>s.label||"",onChange:a,selected:o,withPortal:!0,portalContainerId:"root",label:"Autocomplete с рендерингом через портал"})};A.storyName="Autocomplete с рендерингом через портал";const g=()=>{const[e]=t.useState(m);return u.jsxs(x,{display:"flex",flexDirection:"column",gap:"20px",children:[u.jsx(r,{items:e,nameGetter:o=>o.label||"",onChange:()=>{},size:"xs",label:"Размер XS"}),u.jsx(r,{items:e,nameGetter:o=>o.label||"",onChange:()=>{},size:"s",label:"Размер S"}),u.jsx(r,{items:e,nameGetter:o=>o.label||"",onChange:()=>{},size:"m",label:"Размер M (по умолчанию)"})]})};g.storyName="Autocomplete с разными размерами";const oe=["AutocompleteDefault","AutocompleteWithCustomTotalText","AutocompleteWithAsyncLoading","AutocompleteWithCreateItem","AutocompleteWithCustomRendering","AutocompleteWithPortal","AutocompleteWithSizes"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: IAutocompleteProps): JSX.Element => {
  const [items, setItems] = useState<IAutocompleteValue[]>(args.items ?? defaultOptions);
  const [selected, setSelected] = useState<IAutocompleteValue | undefined>(undefined);
  useEffect(() => {
    setItems(args.items ?? defaultOptions);
  }, [args.items]);
  return <Autocomplete {...args} items={items} nameGetter={item => item.label || ''} onCreateItem={undefined} selected={selected} onChange={setSelected} />;
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(): JSX.Element => {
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
}`,...g.parameters?.docs?.source}}};export{i as AutocompleteDefault,d as AutocompleteWithAsyncLoading,C as AutocompleteWithCreateItem,S as AutocompleteWithCustomRendering,p as AutocompleteWithCustomTotalText,A as AutocompleteWithPortal,g as AutocompleteWithSizes,oe as __namedExportsOrder,ue as default};
