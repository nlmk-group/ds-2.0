import{j as e,c as m}from"./iframe-C6o54-al.js";import{c as x}from"./colorsMapping-C6bFIk14.js";import"./index-OXxp8_ry.js";import"./index-xOuBM5Az.js";import{r as v,s as f}from"./index-C5Cg0Mtw.js";import"./index-CnITh6yk.js";import{P as i,E as I}from"./index-CF-xAI9A.js";import{T as p}from"./index-CzrJcCSQ.js";import{g as u}from"./styles.module-G7Q0mNs_.js";import{a as y}from"./argsTypes-Dqi2z5Dk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-hzsFB6kn.js";import"./index-D-D7MA8s.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./getIcon-DMNz7NhM.js";const h="PseudoInput-module__row___kUgYh",g="PseudoInput-module__item___BxIhY",P="PseudoInput-module__description___M-6aB",b="PseudoInput-module__suffix___bwqXC",N="PseudoInput-module__custom___YI5RW",o={row:h,item:g,description:P,suffix:b,custom:N},d="Label",c="PseudoInput",_=s=>e.jsx("div",{className:m(u.wrapper,u["flex-height"]),children:e.jsx(s,{})}),D={title:"Components/PseudoInput/Stories",component:i,argTypes:y,decorators:[_]},r=s=>e.jsx(i,{...s,children:c});r.args={label:d};r.storyName="Псевдополе ввода · PseudoInput";const t=()=>{const s=Object.values(I);return e.jsx("div",{className:o.row,children:s.map(a=>e.jsxs("div",{className:o.item,children:[e.jsxs(p,{variant:"Body2",color:"var(--steel-70)",className:o.description,children:['size="',a,'"']}),e.jsx(i,{label:d,size:a,children:c})]},a))})};t.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};t.storyName="PseudoInput разных размеров";const n=()=>{const s=Object.values(x);return e.jsx("div",{className:o.row,children:s.map(a=>e.jsxs("div",{className:o.item,children:[e.jsxs(p,{variant:"Body2",color:"var(--steel-70)",className:o.description,children:['labelColor="',a,'"']}),e.jsx(i,{label:d,labelColor:a,children:c})]},a))})};n.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};n.storyName="PseudoInputStates в разных состояниях";const l=()=>{const s=e.jsxs("div",{className:o.suffix,children:["kg",e.jsx("div",{style:{display:"flex",alignSelf:"center"},children:e.jsx(v,{})}),e.jsxs("div",{style:{display:"flex",height:"22px",alignItems:"flex-end"},children:[e.jsx("div",{style:{display:"flex",paddingTop:"2px"},children:e.jsx(f,{htmlColor:"var(--spectrum-green-60)"})}),e.jsx(p,{variant:"Body2Mono-Medium",children:"2"})]})]});return e.jsx(i,{label:d,badgeChildren:1234,suffix:s,className:o.custom,children:c})};l.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};l.storyName="PseudoInput с суффиксом и компонентом Badge";const R=["PseudoInputDefault","PseudoInputSizes","PseudoInputColors","PseudoInputWithSuffixAndBadge"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"(argTypes: IPseudoInputProps): JSX.Element => <PseudoInput {...argTypes}>{value}</PseudoInput>",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const sizes = Object.values(EPseudoInputSizes);
  return <div className={classNames.row}>
      {sizes.map(size => <div key={size} className={classNames.item}>
          <Typography variant="Body2" color="var(--steel-70)" className={classNames.description}>
            size="{size}"
          </Typography>
          <PseudoInput label={labelText} size={size}>
            {value}
          </PseudoInput>
        </div>)}
    </div>;
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const colors = Object.values(customInputColors);
  return <div className={classNames.row}>
      {colors.map(color => <div key={color} className={classNames.item}>
          <Typography variant="Body2" color="var(--steel-70)" className={classNames.description}>
            labelColor="{color}"
          </Typography>
          <PseudoInput label={labelText} labelColor={color}>
            {value}
          </PseudoInput>
        </div>)}
    </div>;
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const suffix = <div className={classNames.suffix}>
      kg
      <div style={{
      display: 'flex',
      alignSelf: 'center'
    }}>
        <IconInfoOutlined16 />
      </div>
      <div style={{
      display: 'flex',
      height: '22px',
      alignItems: 'flex-end'
    }}>
        <div style={{
        display: 'flex',
        paddingTop: '2px'
      }}>
          <IconStackExpandedTriangleUp16 htmlColor="var(--spectrum-green-60)" />
        </div>
        <Typography variant="Body2Mono-Medium">2</Typography>
      </div>
    </div>;
  return <PseudoInput label={labelText} badgeChildren={1234} suffix={suffix} className={classNames.custom}>
      {value}
    </PseudoInput>;
}`,...l.parameters?.docs?.source}}};export{n as PseudoInputColors,r as PseudoInputDefault,t as PseudoInputSizes,l as PseudoInputWithSuffixAndBadge,R as __namedExportsOrder,D as default};
