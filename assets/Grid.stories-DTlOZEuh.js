import{j as a,r as c}from"./iframe-C6o54-al.js";import{G as s}from"./index-Gi5yvwcl.js";import"./index-OXxp8_ry.js";import"./index-xOuBM5Az.js";import"./index-CnITh6yk.js";import{T as m}from"./index-D-c6JWY4.js";import{T as e}from"./index-CzrJcCSQ.js";import{a as y}from"./argsTypes-DTfnYKdw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-9JwVWYRz.js";import"./index-hzsFB6kn.js";import"./index-D-D7MA8s.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-DrG0R28r.js";import"./index-Cp5TBqiM.js";import"./index-DsTgJoxj.js";import"./generateUUID-M57HTP56.js";import"./24-1mJB4XUE.js";import"./sizesMapping-D8QavrGc.js";const h="GridStories-module__example___Qf1EO",g="GridStories-module__metric___cMkB5",v="GridStories-module__panel___uzddO",x="GridStories-module__station___O-J7d",G="GridStories-module__toolbar___JuA5c",_="GridStories-module__wrapping___u13qq",B="GridStories-module__shifts___XGI2v",j="GridStories-module__shift___KwkCU",n={example:h,metric:g,panel:v,station:x,toolbar:G,wrapping:_,shifts:B,shift:j},U={title:"Components/Grid/Stories",component:s,decorators:[r=>a.jsx("div",{className:n.example,children:a.jsx(r,{})})],argTypes:y},T=[{name:"План смены",value:"1 200",unit:"т"},{name:"Выпущено",value:"960",unit:"т"},{name:"Выполнение",value:"80",unit:"%"}],t=r=>a.jsx(s,{...r,children:T.map(u=>a.jsx(s,{size:{xs:12,sm:4},children:a.jsxs("div",{className:n.metric,children:[a.jsx(e,{variant:"Body2-Medium",children:u.name}),a.jsxs("div",{children:[a.jsx(e,{variant:"Heading2",children:u.value})," ",a.jsx(e,{variant:"Body1",children:u.unit})]})]})},u.name))});t.args={container:!0,gap:8};t.storyName="Равные колонки · Сводка смены";const o=()=>a.jsxs(s,{container:!0,gap:8,children:[a.jsx(s,{size:{xs:12,md:8},children:a.jsxs("div",{className:n.panel,children:[a.jsx(e,{variant:"Subheading2-Medium",children:"Партия № 248"}),a.jsx(e,{children:"Горячекатаный лист, сталь 09Г2С"}),a.jsx(e,{variant:"Body2",children:"24 т · склад готовой продукции"})]})}),a.jsx(s,{size:{xs:12,md:4},children:a.jsxs("div",{className:n.panel,children:[a.jsx(e,{variant:"Body2",children:"Погрузка"}),a.jsx(e,{variant:"Subheading2-Medium",children:"14:00–14:30"}),a.jsx(e,{variant:"Body2",children:"Путь № 2"})]})})]});o.storyName="Две трети и треть · Отгрузка";const b=["Резка","Прокатка","Отделка","Контроль качества","Упаковка","Отгрузка"],f={1:12,2:6,3:4},d=()=>{const[r,u]=c.useState(2);return a.jsxs("div",{className:n.wrapping,children:[a.jsxs("div",{className:n.toolbar,role:"group","aria-label":"Колонок в строке",children:[a.jsx(e,{variant:"Body2-Medium",children:"Колонок в строке"}),a.jsx(m,{size:"s",children:[1,2,3].map(i=>a.jsx(m.Button,{active:i===r,"aria-pressed":i===r,onClick:()=>u(i),children:a.jsx(m.Button.Label,{children:i})},i))})]}),a.jsx(s,{container:!0,gap:8,children:b.map(i=>a.jsx(s,{size:f[r],children:a.jsx("div",{className:n.station,children:a.jsx(e,{variant:"Body2-Medium",children:i})})},i))})]})};d.storyName="Перенос колонок · Производственные участки";const p=()=>a.jsx(s.Column,{gap:0,className:n.shifts,children:[{label:"Дневная смена",hours:"08:00–20:00",team:"Бригада № 1"},{label:"Ночная смена",hours:"20:00–08:00",team:"Бригада № 2"}].map(r=>a.jsxs(s.Row,{gap:12,justifyContent:"space-between",alignItems:"center",className:n.shift,children:[a.jsxs(s.Column,{gap:2,children:[a.jsx(e,{variant:"Body1-Medium",children:r.label}),a.jsx(e,{variant:"Body2",children:r.hours})]}),a.jsx(e,{variant:"Body2-Medium",children:r.team})]},r.label))});p.storyName="Строки и вложенные колонки · Расписание";const l={controls:{disable:!0}};o.parameters=l;d.parameters=l;p.parameters=l;const X=["GridDefault","SettingOneColumnWidth","ColumnWrapping","GridOrientation"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: IGrid) => <Grid {...args}>
    {metrics.map(metric => <Grid key={metric.name} size={{
    xs: 12,
    sm: 4
  }}>
        <div className={styles.metric}>
          <Typography variant="Body2-Medium">{metric.name}</Typography>
          <div>
            <Typography variant="Heading2">{metric.value}</Typography>{' '}
            <Typography variant="Body1">{metric.unit}</Typography>
          </div>
        </div>
      </Grid>)}
  </Grid>`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => <Grid container gap={8}>
    <Grid size={{
    xs: 12,
    md: 8
  }}>
      <div className={styles.panel}>
        <Typography variant="Subheading2-Medium">Партия № 248</Typography>
        <Typography>Горячекатаный лист, сталь 09Г2С</Typography>
        <Typography variant="Body2">24 т · склад готовой продукции</Typography>
      </div>
    </Grid>
    <Grid size={{
    xs: 12,
    md: 4
  }}>
      <div className={styles.panel}>
        <Typography variant="Body2">Погрузка</Typography>
        <Typography variant="Subheading2-Medium">14:00–14:30</Typography>
        <Typography variant="Body2">Путь № 2</Typography>
      </div>
    </Grid>
  </Grid>`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
  const [columns, setColumns] = useState(2);
  return <div className={styles.wrapping}>
      <div className={styles.toolbar} role="group" aria-label="Колонок в строке">
        <Typography variant="Body2-Medium">Колонок в строке</Typography>
        <ToggleButtonGroup size="s">
          {[1, 2, 3].map(count => <ToggleButtonGroup.Button key={count} active={count === columns} aria-pressed={count === columns} onClick={() => setColumns(count)}>
              <ToggleButtonGroup.Button.Label>{count}</ToggleButtonGroup.Button.Label>
            </ToggleButtonGroup.Button>)}
        </ToggleButtonGroup>
      </div>
      <Grid container gap={8}>
        {stationNames.map(name => <Grid key={name} size={spans[columns]}>
            <div className={styles.station}>
              <Typography variant="Body2-Medium">{name}</Typography>
            </div>
          </Grid>)}
      </Grid>
    </div>;
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => <Grid.Column gap={0} className={styles.shifts}>
    {[{
    label: 'Дневная смена',
    hours: '08:00–20:00',
    team: 'Бригада № 1'
  }, {
    label: 'Ночная смена',
    hours: '20:00–08:00',
    team: 'Бригада № 2'
  }].map(shift => <Grid.Row key={shift.label} gap={12} justifyContent="space-between" alignItems="center" className={styles.shift}>
        <Grid.Column gap={2}>
          <Typography variant="Body1-Medium">{shift.label}</Typography>
          <Typography variant="Body2">{shift.hours}</Typography>
        </Grid.Column>
        <Typography variant="Body2-Medium">{shift.team}</Typography>
      </Grid.Row>)}
  </Grid.Column>`,...p.parameters?.docs?.source}}};export{d as ColumnWrapping,t as GridDefault,p as GridOrientation,o as SettingOneColumnWidth,X as __namedExportsOrder,U as default};
