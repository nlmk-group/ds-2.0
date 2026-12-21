import{j as o}from"./iframe-BYykZ_dh.js";import{E as v,a as r,b as C}from"./index-jd3Bo4kP.js";import{B as h}from"./index-B4qyLiO2.js";import{D as s,a as t}from"./index-BipDYoer.js";import{c as b,d as y,e as j,f as S,g as z,h as f,a as k}from"./index-D_PZCy_T.js";import{g as B}from"./styles.module-G7Q0mNs_.js";import{a as O}from"./argsTypes-BXFs9BFw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C_40xzGa.js";import"./index-O0xc8eV4.js";import"./Button.module-WIfoePBn.js";import"./index-Dv27tii8.js";import"./index-CSwkdjjC.js";import"./16-BzxloRG7.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-CZIGCjT3.js";import"./useFloatingReferenceSync-CCr0yOLA.js";import"./index-cmLlE_xX.js";import"./types-TdnjS80C.js";import"./index-DfXZVRU1.js";import"./index-BS2eHLP_.js";import"./floating-ui.react-Dslb7_EZ.js";import"./getIcon-D2WqDtWv.js";const M=e=>o.jsx(h,{alignItems:"flex-start",justifyContent:"center",st:{minHeight:"300px",marginTop:"40px",borderRadius:"10px",overflow:"visible"},className:B.wrapper,children:o.jsx(e,{})}),an={title:"Components/Dropdown/Stories",component:s,decorators:[M],argTypes:O},w=[{value:"Сталь"},{value:"Железо"},{value:"Чугун",disabled:!0},{value:"Медь"},{value:"Цинк"},{value:"Титан"},{value:"Хром"}],D=[{value:"Ag"},{value:"N"},{value:"Cu",disabled:!0},{value:"Au"},{value:"Fe"},{value:"Ti"},{value:"C"}],T=[{value:"Металлургический комбинат"},{value:"Железо"},{value:"Чугун",disabled:!0},{value:"Медь"},{value:"Цинк"},{value:"Титан"},{value:"Хром"}],I={[r.m]:o.jsx(y,{htmlColor:"var(--brand-sapphire-60)"}),[r.s]:o.jsx(y,{htmlColor:"var(--brand-sapphire-60)"}),[r.xs]:o.jsx(b,{htmlColor:"var(--brand-sapphire-60)"})},W={[r.m]:o.jsx(S,{htmlColor:"var(--spectrum-red-60)"}),[r.s]:o.jsx(S,{htmlColor:"var(--spectrum-red-60)"}),[r.xs]:o.jsx(j,{htmlColor:"var(--spectrum-red-60)"})},A={[r.m]:o.jsx(f,{htmlColor:"var(--brand-sapphire-60)"}),[r.s]:o.jsx(f,{htmlColor:"var(--brand-sapphire-60)"}),[r.xs]:o.jsx(z,{htmlColor:"var(--brand-sapphire-60)"})},l=e=>o.jsx(s,{...e,children:w.map(({value:n,disabled:a})=>{const i=n.includes(" ")?"top":"center";return o.jsx(t,{value:n,disabled:a,onClick:()=>{console.log(n)},children:o.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[o.jsx("div",{style:{position:"relative",top:"2px"},children:I[e.size]}),n]},n)},n)})});l.args={buttonChildren:"Dropdown Button",size:r.m,menuStyle:{minWidth:"200px"}};l.storyName="Выпадающее меню Dropdown";const p=e=>o.jsx(s,{...e,children:w.map(({value:n,disabled:a})=>{const i=n.includes(" ")?"top":"center";return o.jsx(t,{value:n,disabled:a,onClick:()=>{console.log(n)},children:o.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[o.jsx("div",{style:{position:"relative",top:"2px"},children:I[e.size]}),n]},n)},n)})});p.args={buttonChildren:"Dropdown Button",size:r.m,menuStyle:{minWidth:"200px"},withPortal:!0};p.storyName="Dropdown с порталом";const d=e=>o.jsx(s,{...e,children:T.map(({value:n,disabled:a})=>{const i=n.includes(" ")?"top":"center";return o.jsx(t,{value:n,disabled:a,onClick:()=>{console.log(n)},children:o.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[o.jsx("div",{style:{position:"relative",top:"4px"},children:W[e.size]}),o.jsx("div",{style:{flexGrow:1,width:"150px"},children:n}),o.jsx("div",{style:{position:"relative",top:"2px",marginLeft:"auto"},children:A[e.size]})]},n)},n)})});d.storyName="Dropdown с кастомизированными элементами списка";d.args={buttonChildren:"Dropdown Button",size:r.m,menuStyle:{minWidth:"200px"}};const c=e=>o.jsx(s,{...e,children:D.map(({value:n,disabled:a})=>{const i=n.includes(" ")?"top":"center";return o.jsx(t,{value:n,disabled:a,onClick:()=>{console.log(n)},children:o.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[o.jsx("div",{style:{position:"relative",top:"2px"},children:I[e.size]}),n]},n)},n)})});c.args={buttonChildren:"Ед.",size:r.m,menuStyle:{minWidth:"100px"}};c.storyName="Dropdown с короткими значениями";const u=e=>o.jsx(s,{...e,children:w.map(({value:n,disabled:a})=>o.jsx(t,{value:n,disabled:a,onClick:()=>console.log(n),children:n},n))});u.args={buttonChildren:"Фильтр",size:r.m,variant:v.primary,color:C.brand,startIcon:o.jsx(y,{}),startBadge:"3",menuStyle:{minWidth:"150px"},buttonStyle:{fontWeight:"bold"}};u.storyName="Dropdown с Button возможностями";const m=e=>o.jsx(s,{...e,children:w.map(({value:n,disabled:a})=>o.jsx(t,{value:n,disabled:a,onClick:()=>console.log(n),children:n},n))});m.args={iconButton:o.jsx(k,{}),size:r.m,variant:v.secondary,menuStyle:{minWidth:"150px"}};m.storyName="Dropdown с кастомной иконкой";const x=e=>o.jsxs(h,{display:"flex",gap:"16px",flexWrap:"wrap",children:[o.jsx(s,{...e,variant:v.primary,buttonChildren:"Primary",children:D.map(({value:n,disabled:a})=>o.jsx(t,{value:n,disabled:a,children:n},n))}),o.jsx(s,{...e,variant:v.secondary,buttonChildren:"Secondary",children:D.map(({value:n,disabled:a})=>o.jsx(t,{value:n,disabled:a,children:n},n))})]});x.args={size:r.m,menuStyle:{minWidth:"120px"}};x.storyName="Dropdown варианты";const sn=["DefaultDropdown","PortalDropdown","DropdownWithCustomElements","SmallDropdown","DropdownWithButtonFeatures","DropdownWithCustomIcon","DropdownVariantsShowcase"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptions.map(({
      value,
      disabled
    }) => {
      const hasSpace = value.includes(' ');
      const finalAlign = hasSpace ? 'top' : 'center';
      return <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => {
        console.log(value);
      }}>
            <Box key={value} display="flex" alignItems={finalAlign} gap="8px">
              <div style={{
            position: 'relative',
            top: '2px'
          }}>
                {sizeToIconStar[args.size as keyof typeof sizeToIconStar]}
              </div>
              {value}
            </Box>
          </DropdownMenuItem>;
    })}
    </Dropdown>;
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptions.map(({
      value,
      disabled
    }) => {
      const hasSpace = value.includes(' ');
      const finalAlign = hasSpace ? 'top' : 'center';
      return <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => {
        console.log(value);
      }}>
            <Box key={value} display="flex" alignItems={finalAlign} gap="8px">
              <div style={{
            position: 'relative',
            top: '2px'
          }}>
                {sizeToIconStar[args.size as keyof typeof sizeToIconStar]}
              </div>
              {value}
            </Box>
          </DropdownMenuItem>;
    })}
    </Dropdown>;
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptionsForCustom.map(({
      value,
      disabled
    }) => {
      const hasSpace = value.includes(' ');
      const finalAlign = hasSpace ? 'top' : 'center';
      return <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => {
        console.log(value);
      }}>
            <Box key={value} display="flex" alignItems={finalAlign} gap="8px">
              <div style={{
            position: 'relative',
            top: '4px'
          }}>
                {sizeToIconCancel[args.size as keyof typeof sizeToIconCancel]}
              </div>
              <div style={{
            flexGrow: 1,
            width: '150px'
          }}>
                {value}
              </div>
              <div style={{
            position: 'relative',
            top: '2px',
            marginLeft: 'auto'
          }}>
                {sizeToIconChevronRight[args.size as keyof typeof sizeToIconChevronRight]}
              </div>
            </Box>
          </DropdownMenuItem>;
    })}
    </Dropdown>;
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptionsSmall.map(({
      value,
      disabled
    }) => {
      const hasSpace = value.includes(' ');
      const finalAlign = hasSpace ? 'top' : 'center';
      return <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => {
        console.log(value);
      }}>
            <Box key={value} display="flex" alignItems={finalAlign} gap="8px">
              <div style={{
            position: 'relative',
            top: '2px'
          }}>
                {sizeToIconStar[args.size as keyof typeof sizeToIconStar]}
              </div>
              {value}
            </Box>
          </DropdownMenuItem>;
    })}
    </Dropdown>;
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptions.map(({
      value,
      disabled
    }) => <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => console.log(value)}>
          {value}
        </DropdownMenuItem>)}
    </Dropdown>;
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptions.map(({
      value,
      disabled
    }) => <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => console.log(value)}>
          {value}
        </DropdownMenuItem>)}
    </Dropdown>;
}`,...m.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Box display="flex" gap="16px" flexWrap="wrap">
      <Dropdown {...args} variant={EButtonVariant.primary} buttonChildren="Primary">
        {dropdownOptionsSmall.map(({
        value,
        disabled
      }) => <DropdownMenuItem key={value} value={value} disabled={disabled}>
            {value}
          </DropdownMenuItem>)}
      </Dropdown>

      <Dropdown {...args} variant={EButtonVariant.secondary} buttonChildren="Secondary">
        {dropdownOptionsSmall.map(({
        value,
        disabled
      }) => <DropdownMenuItem key={value} value={value} disabled={disabled}>
            {value}
          </DropdownMenuItem>)}
      </Dropdown>
    </Box>;
}`,...x.parameters?.docs?.source}}};export{l as DefaultDropdown,x as DropdownVariantsShowcase,u as DropdownWithButtonFeatures,d as DropdownWithCustomElements,m as DropdownWithCustomIcon,p as PortalDropdown,c as SmallDropdown,sn as __namedExportsOrder,an as default};
