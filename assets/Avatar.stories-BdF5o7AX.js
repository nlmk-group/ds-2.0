import{j as r}from"./iframe-srdgy1f4.js";import{g as S}from"./utils-BWsSlcHq.js";import{A as d,E as u}from"./index-BZbQGeEc.js";import{a as h}from"./argsTypes-BCzPPlSi.js";import x from"./16-DPCjGuZh.js";import f from"./16-D-j3z_2X.js";import"./preload-helper-PPVm8Dsz.js";import"./32-CnHSaRJC.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-JOQdz9CF.js";import"./32-Dcwq2OWx.js";import"./StaticIcon-Bc-6y-XC.js";import"./IconFrame-DnMKpDzh.js";import"./index-BBDkI4pM.js";const N="Avatar-module__wrapper___dAhb3",j="Avatar-module__row___V928h",e={wrapper:N,row:j},w=a=>r.jsx("div",{style:{minHeight:80},children:r.jsx(a,{})}),T=S("/img/avatar_mock.png"),q={title:"Components/Avatar/Stories",component:d,decorators:[w],argTypes:h},c=({compact:a=!1,...g})=>{const A=Object.values(u).filter(l=>!a||l!==u.xxxl);return r.jsx(r.Fragment,{children:[{imageSrc:T},{userName:"Антон",userSurname:"Валуев"},{}].map((l,y)=>r.jsx("div",{className:e.row,children:A.map(v=>r.jsx(d,{...g,...l,size:v},v))},y))})},m=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(d,{...a})});m.storyName="Аватар · Avatar";const i=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(c,{...a})});i.storyName="Дефолтные аватары различных размеров";const s=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(c,{...a})});s.storyName="Аватар в режиме онлайн";s.args={online:!0};const t=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(c,{...a})});t.storyName="Аватар в режиме оффлайн";t.args={online:!1};const o=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(c,{compact:!0,...a})});o.storyName="Аватар c индикатором количества";o.args={numberIndicator:8};const n=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(c,{...a})});n.storyName="Аватар c дефолтным бейджем";n.args={badgeIconName:r.jsx(x,{htmlColor:"var(--unique-white)"})};const p=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(c,{...a})});p.storyName="Аватар cо специальным бейджем";p.args={badgeIconName:r.jsx(f,{htmlColor:"var(--unique-white)"}),badgeSpecialIcon:!0};const F=["AvatarDefault","DefaultAvatarsWithSizes","AvatarOnline","AvatarOffline","AvatarWithNumber","AvatarWithDefaultBadge","AvatarWithSpecialBadge"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Avatar {...argsTypes} />
    </div>;
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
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
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...p.parameters?.docs?.source}}};export{m as AvatarDefault,t as AvatarOffline,s as AvatarOnline,n as AvatarWithDefaultBadge,o as AvatarWithNumber,p as AvatarWithSpecialBadge,i as DefaultAvatarsWithSizes,F as __namedExportsOrder,q as default};
