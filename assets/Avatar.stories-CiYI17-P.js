import{j as r}from"./iframe-B4O91zr2.js";import{g as S}from"./utils-BWsSlcHq.js";import{A as d,E as u}from"./index-wWGmIw00.js";import{a as h}from"./argsTypes-Dy3G5xV8.js";import{I as x}from"./16-DvglqSBi.js";import{p as f}from"./index-OSOoiXIJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CDazR1YD.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-Db6L6z2r.js";import"./32-D94jt1lC.js";import"./24-DUYPWYVF.js";import"./24-BXVE6HVR.js";import"./24-Dwi2z0Wd.js";import"./24-At_qEZPV.js";import"./24-HH1e4UBx.js";import"./24-BpEtLLL8.js";import"./24-C5F9Y4vL.js";import"./24-BkP3DK1p.js";import"./24-CfgKu4GZ.js";import"./24-BQjfBwdk.js";import"./16-B7JiEiZm.js";import"./24-BobznWj5.js";import"./24-DHAjWUtc.js";import"./24-vBsfzmuq.js";import"./24-BeFEq-pe.js";import"./16-CKfWeBtZ.js";import"./16-f9__Y45n.js";import"./16-DlF0hgAb.js";import"./16-CgHqJ2I2.js";import"./16-BapwAJFK.js";const N="Avatar-module__wrapper___dAhb3",j="Avatar-module__row___V928h",e={wrapper:N,row:j},w=a=>r.jsx("div",{style:{minHeight:80},children:r.jsx(a,{})}),I=S("/img/avatar_mock.png"),sr={title:"Components/Avatar/Stories",component:d,decorators:[w],argTypes:h},i=({compact:a=!1,...g})=>{const A=Object.values(u).filter(l=>!a||l!==u.xxxl);return r.jsx(r.Fragment,{children:[{imageSrc:I},{userName:"Антон",userSurname:"Валуев"},{}].map((l,y)=>r.jsx("div",{className:e.row,children:A.map(v=>r.jsx(d,{...g,...l,size:v},v))},y))})},n=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(d,{...a})});n.storyName="Аватар · Avatar";const c=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});c.storyName="Дефолтные аватары различных размеров";const s=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});s.storyName="Аватар в режиме онлайн";s.args={online:!0};const t=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});t.storyName="Аватар в режиме оффлайн";t.args={online:!1};const o=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{compact:!0,...a})});o.storyName="Аватар c индикатором количества";o.args={numberIndicator:8};const p=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});p.storyName="Аватар c дефолтным бейджем";p.args={badgeIconName:r.jsx(x,{htmlColor:"var(--unique-white)"})};const m=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});m.storyName="Аватар cо специальным бейджем";m.args={badgeIconName:r.jsx(f,{htmlColor:"var(--unique-white)"}),badgeSpecialIcon:!0};const tr=["AvatarDefault","DefaultAvatarsWithSizes","AvatarOnline","AvatarOffline","AvatarWithNumber","AvatarWithDefaultBadge","AvatarWithSpecialBadge"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Avatar {...argsTypes} />
    </div>;
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars compact {...argsTypes} />
    </div>;
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...m.parameters?.docs?.source}}};export{n as AvatarDefault,t as AvatarOffline,s as AvatarOnline,p as AvatarWithDefaultBadge,o as AvatarWithNumber,m as AvatarWithSpecialBadge,c as DefaultAvatarsWithSizes,tr as __namedExportsOrder,sr as default};
