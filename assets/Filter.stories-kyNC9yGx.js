import{j as e,d as y,h,f,C as F}from"./icons-BBmS8kV3.js";import{r as d}from"./iframe-BKmc9y2H.js";import{F as i}from"./index-Tk8n9P-r.js";import{T as m}from"./index-BKAk75dW.js";import{a as O}from"./argsTypes-BVqokjoX.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-3Be1n6zf.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-BOaJBi47.js";import"./floating-ui.react-o45Qoj-G.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./generateUUID-M57HTP56.js";const T="Filter-module__wrapper___jVB-k",g="Filter-module__variants___wy8vH",n={wrapper:T,variants:g,"variant-row":"Filter-module__variant-row___CC7CM"},w=t=>e.jsx("div",{className:n.wrapper,children:e.jsx(t,{})}),v=[{value:"contains",label:"Содержит",icon:e.jsx(y,{})},{value:"equals",label:"Равно",icon:e.jsx(h,{})},{value:"startsWith",label:"Начинается с",icon:e.jsx(f,{})}],u=[{value:"oneOf",label:"Один из",icon:e.jsx(F,{})}],o=[{value:"cancelled",label:"Аннулировано"},{value:"inProgress",label:"В работе"},{value:"addition",label:"Дополнение"},{value:"new",label:"Новое"},{value:"processed",label:"Обработано"}],D={title:"Components/Filter/Stories",component:i,decorators:[w],argTypes:O,parameters:{actions:{argTypesRegex:"^on.*"}}},c={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}},r=t=>e.jsx(i,{...t,filterTypeOptions:v,filterValueOptions:o});r.storyName="Фильтр · Filter";r.args={defaultValue:"",defaultFilterType:"contains",mode:"autocomplete",placeholder:"Поиск",withPortal:!0};const l=()=>{const[t,p]=d.useState([]);return e.jsx(i,{withPortal:!0,mode:"multiselect",filterTypeOptions:u,filterValueOptions:o,selectedValues:t,onSelectedValuesChange:p,placeholder:"Фильтр"})};l.storyName="Filter с мультивыбором";l.parameters=c;const s=()=>e.jsx(i,{withPortal:!0,mode:"multiselect",filterTypeOptions:u,filterValueOptions:o,defaultSelectedValues:["new","inProgress"],placeholder:"Фильтр"});s.storyName="Filter с предвыбранными значениями";s.parameters=c;const a=()=>{const[t,p]=d.useState(["new"]);return e.jsxs("div",{className:n.variants,children:[e.jsxs("div",{className:n["variant-row"],children:[e.jsx(m,{variant:"Caption-Medium",color:"var(--steel-70)",children:"Autocomplete"}),e.jsx(i,{withPortal:!0,filterTypeOptions:v,filterValueOptions:o,defaultFilterType:"contains",placeholder:"Поиск"})]}),e.jsxs("div",{className:n["variant-row"],children:[e.jsx(m,{variant:"Caption-Medium",color:"var(--steel-70)",children:"Multiselect"}),e.jsx(i,{withPortal:!0,mode:"multiselect",filterTypeOptions:u,filterValueOptions:o,selectedValues:t,onSelectedValuesChange:p,placeholder:"Фильтр"})]})]})};a.storyName="Все варианты Filter";a.parameters=c;const R=["FilterDefault","FilterMultiselect","FilterMultiselectUncontrolled","FilterVariants"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: IFilterProps): JSX.Element => {
  return <Filter {...args} filterTypeOptions={filterTypeOptions} filterValueOptions={filterValueOptions} />;
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [selected, setSelected] = useState<string[]>([]);
  return <Filter withPortal mode="multiselect" filterTypeOptions={multiFilterTypeOptions} filterValueOptions={filterValueOptions} selectedValues={selected} onSelectedValuesChange={setSelected} placeholder="Фильтр" />;
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <Filter withPortal mode="multiselect" filterTypeOptions={multiFilterTypeOptions} filterValueOptions={filterValueOptions} defaultSelectedValues={['new', 'inProgress']} placeholder="Фильтр" />;
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [multi, setMulti] = useState<string[]>(['new']);
  return <div className={styles.variants}>
      <div className={styles['variant-row']}>
        <Typography variant="Caption-Medium" color="var(--steel-70)">
          Autocomplete
        </Typography>
        <Filter withPortal filterTypeOptions={filterTypeOptions} filterValueOptions={filterValueOptions} defaultFilterType="contains" placeholder="Поиск" />
      </div>

      <div className={styles['variant-row']}>
        <Typography variant="Caption-Medium" color="var(--steel-70)">
          Multiselect
        </Typography>
        <Filter withPortal mode="multiselect" filterTypeOptions={multiFilterTypeOptions} filterValueOptions={filterValueOptions} selectedValues={multi} onSelectedValuesChange={setMulti} placeholder="Фильтр" />
      </div>
    </div>;
}`,...a.parameters?.docs?.source}}};export{r as FilterDefault,l as FilterMultiselect,s as FilterMultiselectUncontrolled,a as FilterVariants,R as __namedExportsOrder,D as default};
