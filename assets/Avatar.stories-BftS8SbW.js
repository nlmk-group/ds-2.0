import{j as r,K as S,L as h}from"./icons-Bxu0fHTk.js";import{g as x}from"./utils-BWsSlcHq.js";import{A as d,E as u}from"./index-CamiQXQT.js";import{a as N}from"./argsTypes-SNwxL9DG.js";import"./iframe-CnslZqWi.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-DWNCB1kg.js";const f="Avatar-module__wrapper___dAhb3",j="Avatar-module__row___V928h",e={wrapper:f,row:j},w=a=>r.jsx("div",{style:{minHeight:80},children:r.jsx(a,{})}),T=x("/img/avatar_mock.png"),J={title:"Components/Avatar/Stories",component:d,decorators:[w],argTypes:N},p=({compact:a=!1,...g})=>{const A=Object.values(u).filter(l=>!a||l!==u.xxxl);return r.jsx(r.Fragment,{children:[{imageSrc:T},{userName:"Антон",userSurname:"Валуев"},{}].map((l,y)=>r.jsx("div",{className:e.row,children:A.map(v=>r.jsx(d,{...g,...l,size:v},v))},y))})},m=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(d,{...a})});m.storyName="Аватар · Avatar";const i=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(p,{...a})});i.storyName="Дефолтные аватары различных размеров";const s=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(p,{...a})});s.storyName="Аватар в режиме онлайн";s.args={online:!0};const t=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(p,{...a})});t.storyName="Аватар в режиме оффлайн";t.args={online:!1};const o=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(p,{compact:!0,...a})});o.storyName="Аватар c индикатором количества";o.args={numberIndicator:8};const n=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(p,{...a})});n.storyName="Аватар c дефолтным бейджем";n.args={badgeIconName:r.jsx(S,{htmlColor:"var(--unique-white)"})};const c=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(p,{...a})});c.storyName="Аватар cо специальным бейджем";c.args={badgeIconName:r.jsx(h,{htmlColor:"var(--unique-white)"}),badgeSpecialIcon:!0};const X=["AvatarDefault","DefaultAvatarsWithSizes","AvatarOnline","AvatarOffline","AvatarWithNumber","AvatarWithDefaultBadge","AvatarWithSpecialBadge"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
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
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...c.parameters?.docs?.source}}};export{m as AvatarDefault,t as AvatarOffline,s as AvatarOnline,n as AvatarWithDefaultBadge,o as AvatarWithNumber,c as AvatarWithSpecialBadge,i as DefaultAvatarsWithSizes,X as __namedExportsOrder,J as default};
