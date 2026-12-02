import{j as n}from"./iframe-CMF5WH3_.js";import{E as v,a as r,b as C}from"./index-Dop33Xcm.js";import{B as h}from"./index-BLYXn6l0.js";import{D as s,a as t}from"./index-Bu1Tt1mS.js";import{g as b}from"./styles.module-G7Q0mNs_.js";import{a as j}from"./argsTypes-BfxIB6h0.js";import z from"./16-BCW3HOMP.js";import y from"./24-Bk92VYWV.js";import k from"./16-DSdXACq4.js";import I from"./24-DTYqlf_l.js";import B from"./16-Ckj_5ftP.js";import S from"./24-CG4oBn_E.js";import O from"./24-BSmyqGLW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-_dnMhL5v.js";import"./index-CSB2-KLR.js";import"./index-BRPXCT15.js";import"./index-BLhfNEdJ.js";import"./16-CIVwhY_G.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-vvPvhnhl.js";import"./useFloatingReferenceSync-B7IdDd09.js";import"./index-ozaTGsn1.js";import"./types-TdnjS80C.js";import"./index-Bivd9g-e.js";import"./index-w6pknVab.js";import"./floating-ui.react-CapDUtT3.js";const M=e=>n.jsx(h,{alignItems:"flex-start",justifyContent:"center",st:{minHeight:"300px",marginTop:"40px",borderRadius:"10px",overflow:"visible"},className:b.wrapper,children:n.jsx(e,{})}),lo={title:"Components/Dropdown/Stories",component:s,decorators:[M],argTypes:j},w=[{value:"Сталь"},{value:"Железо"},{value:"Чугун",disabled:!0},{value:"Медь"},{value:"Цинк"},{value:"Титан"},{value:"Хром"}],D=[{value:"Ag"},{value:"N"},{value:"Cu",disabled:!0},{value:"Au"},{value:"Fe"},{value:"Ti"},{value:"C"}],T=[{value:"Металлургический комбинат"},{value:"Железо"},{value:"Чугун",disabled:!0},{value:"Медь"},{value:"Цинк"},{value:"Титан"},{value:"Хром"}],f={[r.m]:n.jsx(y,{htmlColor:"var(--brand-sapphire-60)"}),[r.s]:n.jsx(y,{htmlColor:"var(--brand-sapphire-60)"}),[r.xs]:n.jsx(z,{htmlColor:"var(--brand-sapphire-60)"})},W={[r.m]:n.jsx(I,{htmlColor:"var(--spectrum-red-60)"}),[r.s]:n.jsx(I,{htmlColor:"var(--spectrum-red-60)"}),[r.xs]:n.jsx(k,{htmlColor:"var(--spectrum-red-60)"})},A={[r.m]:n.jsx(S,{htmlColor:"var(--brand-sapphire-60)"}),[r.s]:n.jsx(S,{htmlColor:"var(--brand-sapphire-60)"}),[r.xs]:n.jsx(B,{htmlColor:"var(--brand-sapphire-60)"})},l=e=>n.jsx(s,{...e,children:w.map(({value:o,disabled:a})=>{const i=o.includes(" ")?"top":"center";return n.jsx(t,{value:o,disabled:a,onClick:()=>{console.log(o)},children:n.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[n.jsx("div",{style:{position:"relative",top:"2px"},children:f[e.size]}),o]},o)},o)})});l.args={buttonChildren:"Dropdown Button",size:r.m,menuStyle:{minWidth:"200px"}};l.storyName="Выпадающее меню · Dropdown";const p=e=>n.jsx(s,{...e,children:w.map(({value:o,disabled:a})=>{const i=o.includes(" ")?"top":"center";return n.jsx(t,{value:o,disabled:a,onClick:()=>{console.log(o)},children:n.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[n.jsx("div",{style:{position:"relative",top:"2px"},children:f[e.size]}),o]},o)},o)})});p.args={buttonChildren:"Dropdown Button",size:r.m,menuStyle:{minWidth:"200px"},withPortal:!0};p.storyName="Dropdown с порталом";const d=e=>n.jsx(s,{...e,children:T.map(({value:o,disabled:a})=>{const i=o.includes(" ")?"top":"center";return n.jsx(t,{value:o,disabled:a,onClick:()=>{console.log(o)},children:n.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[n.jsx("div",{style:{position:"relative",top:"4px"},children:W[e.size]}),n.jsx("div",{style:{flexGrow:1,width:"150px"},children:o}),n.jsx("div",{style:{position:"relative",top:"2px",marginLeft:"auto"},children:A[e.size]})]},o)},o)})});d.storyName="Dropdown с кастомизированными элементами списка";d.args={buttonChildren:"Dropdown Button",size:r.m,menuStyle:{minWidth:"200px"}};const c=e=>n.jsx(s,{...e,children:D.map(({value:o,disabled:a})=>{const i=o.includes(" ")?"top":"center";return n.jsx(t,{value:o,disabled:a,onClick:()=>{console.log(o)},children:n.jsxs(h,{display:"flex",alignItems:i,gap:"8px",children:[n.jsx("div",{style:{position:"relative",top:"2px"},children:f[e.size]}),o]},o)},o)})});c.args={buttonChildren:"Ед.",size:r.m,menuStyle:{minWidth:"100px"}};c.storyName="Dropdown с короткими значениями";const m=e=>n.jsx(s,{...e,children:w.map(({value:o,disabled:a})=>n.jsx(t,{value:o,disabled:a,onClick:()=>console.log(o),children:o},o))});m.args={buttonChildren:"Фильтр",size:r.m,variant:v.primary,color:C.brand,startIcon:n.jsx(y,{}),startBadge:"3",menuStyle:{minWidth:"150px"},buttonStyle:{fontWeight:"bold"}};m.storyName="Dropdown с Button возможностями";const u=e=>n.jsx(s,{...e,children:w.map(({value:o,disabled:a})=>n.jsx(t,{value:o,disabled:a,onClick:()=>console.log(o),children:o},o))});u.args={iconButton:n.jsx(O,{}),size:r.m,variant:v.secondary,menuStyle:{minWidth:"150px"}};u.storyName="Dropdown с кастомной иконкой";const x=e=>n.jsxs(h,{display:"flex",gap:"16px",flexWrap:"wrap",children:[n.jsx(s,{...e,variant:v.primary,buttonChildren:"Primary",children:D.map(({value:o,disabled:a})=>n.jsx(t,{value:o,disabled:a,children:o},o))}),n.jsx(s,{...e,variant:v.secondary,buttonChildren:"Secondary",children:D.map(({value:o,disabled:a})=>n.jsx(t,{value:o,disabled:a,children:o},o))})]});x.args={size:r.m,menuStyle:{minWidth:"120px"}};x.storyName="Dropdown варианты";const po=["DefaultDropdown","PortalDropdown","DropdownWithCustomElements","SmallDropdown","DropdownWithButtonFeatures","DropdownWithCustomIcon","DropdownVariantsShowcase"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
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
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptions.map(({
      value,
      disabled
    }) => <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => console.log(value)}>
          {value}
        </DropdownMenuItem>)}
    </Dropdown>;
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
  return <Dropdown {...args}>
      {dropdownOptions.map(({
      value,
      disabled
    }) => <DropdownMenuItem key={value} value={value} disabled={disabled} onClick={() => console.log(value)}>
          {value}
        </DropdownMenuItem>)}
    </Dropdown>;
}`,...u.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(args: IDropdownProps): ReactNode => {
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
}`,...x.parameters?.docs?.source}}};export{l as DefaultDropdown,x as DropdownVariantsShowcase,m as DropdownWithButtonFeatures,d as DropdownWithCustomElements,u as DropdownWithCustomIcon,p as PortalDropdown,c as SmallDropdown,po as __namedExportsOrder,lo as default};
