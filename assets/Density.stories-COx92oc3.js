import{k as s,j as e,r as i}from"./iframe-C6o54-al.js";import{O as A}from"./index-OXxp8_ry.js";import{B as _}from"./index-D-D7MA8s.js";import{B as o}from"./index-hzsFB6kn.js";import{C}from"./index-DHlI1LRU.js";import"./index-xOuBM5Az.js";import{D as h}from"./DensityProvider-3lck0Im-.js";import{I as T}from"./index-BI1ENgKQ.js";import"./index-CnITh6yk.js";import{S as z}from"./index-BsLWk2iV.js";import{S as D}from"./index-CvFtRFF-.js";import{T as g}from"./index-D-c6JWY4.js";import{T as p}from"./index-CzrJcCSQ.js";const F="Density-module__page___MseHb",k="Density-module__compareGrid___aLTdg",L="Density-module__card___oaLdR",M="Density-module__cardBody___BbJZV",G="Density-module__cardHeader___QmR3j",O="Density-module__scaleBadge___Jwn9c",H="Density-module__fields___7gvCr",P="Density-module__field___vDL3p",$="Density-module__toggles___XONr8",W="Density-module__actions___GMhLe",w="Density-module__nestedBlock___2DVtC",I="Density-module__nestedActions___wntZq",J="Density-module__interactiveWrap___0yAzk",R="Density-module__subtitle___p-OLQ",t={page:F,compareGrid:k,card:L,cardBody:M,cardHeader:G,scaleBadge:O,fields:H,field:P,toggles:$,actions:W,nestedBlock:w,nestedActions:I,interactiveWrap:J,subtitle:R},X=[{value:"09g2s",label:"09Г2С"},{value:"st3sp",label:"Ст3сп"},{value:"08ps",label:"08пс"}],m={[s.default]:{title:"Обычный · default",scale:"40 / 32 / 28 px"},[s.touch]:{title:"Сенсорный · touch",scale:"48 / 44 / 40 px"},[s.auto]:{title:"Авто · auto",scale:"pointer: coarse"}},V={title:"Introduction/Density",component:h,parameters:{layout:"padded"},argTypes:{density:{description:"Режим плотности: обычный (default), сенсорный (touch) или автоматический по типу указателя (auto)",options:[s.default,s.touch,s.auto],control:{type:"inline-radio"},table:{defaultValue:{summary:s.default}}},children:{control:!1,table:{disable:!0}}}},v=({title:u,scale:n,density:c,headerAction:y})=>{const[B,x]=i.useState("2481-А"),[f,j]=i.useState("09g2s"),[b,N]=i.useState(!0),[E,S]=i.useState(!0);return e.jsxs("section",{className:t.card,children:[e.jsxs("div",{className:t.cardHeader,children:[e.jsx(p,{variant:"Subheading3-Medium",children:u}),y??(n&&e.jsx(_,{color:"grey",variant:"outline",size:"s",className:t.scaleBadge,children:n}))]}),e.jsx(h,{density:c,children:e.jsxs("div",{className:t.cardBody,children:[e.jsxs("div",{className:t.fields,children:[e.jsx("div",{className:t.field,children:e.jsx(T,{label:"Номер плавки",value:B,onChange:a=>x(a.target.value)})}),e.jsx("div",{className:t.field,children:e.jsx(z,{label:"Марка стали",value:f,onChange:j,withPortal:!0,children:X.map(a=>e.jsx(A,{value:a.value,label:a.label,children:a.label},a.value))})})]}),e.jsxs("div",{className:t.toggles,children:[e.jsx(C,{label:"Проверено ОТК",checked:b,onChange:a=>N(a.target.checked)}),e.jsx(D,{label:"Автоотправка",checked:E,onChange:()=>S(a=>!a)})]}),e.jsxs("div",{className:t.actions,children:[e.jsx(o,{type:"button",size:"m",children:"Подтвердить"}),e.jsx(o,{type:"button",size:"s",variant:"secondary",children:"Черновик"}),e.jsx(o,{type:"button",size:"xs",color:"grey",variant:"secondary",children:"Сбросить"})]})]})})]})},r=u=>{const[n,c]=i.useState(u.density??s.default);return i.useEffect(()=>{u.density&&c(u.density)},[u.density]),e.jsx("div",{className:`${t.page} ${t.interactiveWrap}`,children:e.jsx(v,{title:"Параметры плавки",density:n,headerAction:e.jsx(g,{size:"s",children:[s.default,s.touch].map(y=>e.jsx(g.Button,{active:n===y,onClick:()=>c(y),children:y},y))})})})};r.storyName="Плотность рабочего места";r.args={density:s.default};const d=()=>e.jsx("div",{className:t.page,children:e.jsxs("div",{className:t.compareGrid,children:[e.jsx(v,{title:m.default.title,scale:m.default.scale,density:s.default}),e.jsx(v,{title:m.touch.title,scale:m.touch.scale,density:s.touch})]})});d.storyName="Сравнение default и touch";d.parameters={controls:{disable:!0}};const l=()=>{const[u,n]=i.useState(!0);return e.jsx("div",{className:`${t.page} ${t.interactiveWrap}`,children:e.jsx(h,{density:s.touch,children:e.jsxs("section",{className:t.card,children:[e.jsxs("div",{className:t.cardHeader,children:[e.jsx(p,{variant:"Subheading3-Medium",children:"Пост управления линией"}),e.jsx(_,{color:"brand",variant:"outline",size:"s",className:t.scaleBadge,children:"touch · 48 px"})]}),e.jsx(p,{variant:"Body2",className:t.subtitle,children:"Основные действия терминала увеличены под сенсорный экран, а служебная секция ниже остаётся компактной."}),e.jsxs("div",{className:t.nestedActions,children:[e.jsx(o,{type:"button",size:"m",children:"Запустить линию"}),e.jsx(o,{type:"button",size:"m",variant:"secondary",children:"Пауза"})]}),e.jsx(h,{density:s.default,children:e.jsxs("div",{className:t.nestedBlock,children:[e.jsxs("div",{className:t.cardHeader,children:[e.jsx(p,{variant:"Body1-Bold",children:"Служебные настройки"}),e.jsx(_,{color:"grey",variant:"outline",size:"s",className:t.scaleBadge,children:"default · 40 px"})]}),e.jsx(D,{label:"Автосинхронизация журнала",checked:u,onChange:()=>n(c=>!c)}),e.jsxs("div",{className:t.nestedActions,children:[e.jsx(o,{type:"button",size:"m",children:"Применить"}),e.jsx(o,{type:"button",size:"m",variant:"secondary",children:"Сбросить"})]})]})})]})})})};l.storyName="Вложенное переопределение";l.parameters={controls:{disable:!0}};const Q=["DensityDefault","DensityTouch","DensityNested"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(props: IDensityProviderProps): JSX.Element => {
  const [density, setDensity] = useState<TDensity>(props.density ?? EDensity.default);
  useEffect(() => {
    if (props.density) {
      setDensity(props.density);
    }
  }, [props.density]);
  return <div className={\`\${styles.page} \${styles.interactiveWrap}\`}>
      <MeltFormCard title="Параметры плавки" density={density} headerAction={<ToggleButtonGroup size="s">
            {([EDensity.default, EDensity.touch] as TDensity[]).map(mode => <ToggleButtonGroup.Button key={mode} active={density === mode} onClick={() => setDensity(mode)}>
                {mode}
              </ToggleButtonGroup.Button>)}
          </ToggleButtonGroup>} />
    </div>;
}`,...r.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(): JSX.Element => <div className={styles.page}>
    <div className={styles.compareGrid}>
      <MeltFormCard title={MODE_LABELS.default.title} scale={MODE_LABELS.default.scale} density={EDensity.default} />
      <MeltFormCard title={MODE_LABELS.touch.title} scale={MODE_LABELS.touch.scale} density={EDensity.touch} />
    </div>
  </div>`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [autoSync, setAutoSync] = useState(true);
  return <div className={\`\${styles.page} \${styles.interactiveWrap}\`}>
      <DensityProvider density={EDensity.touch}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <Typography variant="Subheading3-Medium">Пост управления линией</Typography>
            <Badge color="brand" variant="outline" size="s" className={styles.scaleBadge}>
              touch · 48 px
            </Badge>
          </div>
          <Typography variant="Body2" className={styles.subtitle}>
            Основные действия терминала увеличены под сенсорный экран, а служебная секция ниже остаётся компактной.
          </Typography>
          <div className={styles.nestedActions}>
            <Button type="button" size="m">
              Запустить линию
            </Button>
            <Button type="button" size="m" variant="secondary">
              Пауза
            </Button>
          </div>

          <DensityProvider density={EDensity.default}>
            <div className={styles.nestedBlock}>
              <div className={styles.cardHeader}>
                <Typography variant="Body1-Bold">Служебные настройки</Typography>
                <Badge color="grey" variant="outline" size="s" className={styles.scaleBadge}>
                  default · 40 px
                </Badge>
              </div>
              <Switch label="Автосинхронизация журнала" checked={autoSync} onChange={() => setAutoSync(prev => !prev)} />
              <div className={styles.nestedActions}>
                <Button type="button" size="m">
                  Применить
                </Button>
                <Button type="button" size="m" variant="secondary">
                  Сбросить
                </Button>
              </div>
            </div>
          </DensityProvider>
        </section>
      </DensityProvider>
    </div>;
}`,...l.parameters?.docs?.source}}};const re=Object.freeze(Object.defineProperty({__proto__:null,DensityDefault:r,DensityNested:l,DensityTouch:d,__namedExportsOrder:Q,default:V},Symbol.toStringTag,{value:"Module"}));export{re as D,d as a,l as b,r as c};
