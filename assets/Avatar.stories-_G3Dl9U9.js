import{j as r}from"./iframe-DD-KNQMR.js";import{g as S}from"./utils-BWsSlcHq.js";import{A as d,E as u}from"./index-D47UamL1.js";import{a as h}from"./argsTypes-6HcR4Z4v.js";import{I as x}from"./16-nvOSAHY7.js";import{p as f}from"./index-IbxHml48.js";import"./preload-helper-PPVm8Dsz.js";import"./index-wEUvWrkx.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-2094vHXJ.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";const N="Avatar-module__wrapper___dAhb3",j="Avatar-module__row___V928h",e={wrapper:N,row:j},w=a=>r.jsx("div",{style:{minHeight:80},children:r.jsx(a,{})}),I=S("/img/avatar_mock.png"),tr={title:"Components/Avatar/Stories",component:d,decorators:[w],argTypes:h},i=({compact:a=!1,...g})=>{const A=Object.values(u).filter(l=>!a||l!==u.xxxl);return r.jsx(r.Fragment,{children:[{imageSrc:I},{userName:"Антон",userSurname:"Валуев"},{}].map((l,y)=>r.jsx("div",{className:e.row,children:A.map(v=>r.jsx(d,{...g,...l,size:v},v))},y))})},n=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(d,{...a})});n.storyName="Аватар · Avatar";const c=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});c.storyName="Дефолтные аватары различных размеров";const s=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});s.storyName="Аватар в режиме онлайн";s.args={online:!0};const t=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});t.storyName="Аватар в режиме оффлайн";t.args={online:!1};const o=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{compact:!0,...a})});o.storyName="Аватар c индикатором количества";o.args={numberIndicator:8};const p=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});p.storyName="Аватар c дефолтным бейджем";p.args={badgeIconName:r.jsx(x,{htmlColor:"var(--unique-white)"})};const m=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});m.storyName="Аватар cо специальным бейджем";m.args={badgeIconName:r.jsx(f,{htmlColor:"var(--unique-white)"}),badgeSpecialIcon:!0};const or=["AvatarDefault","DefaultAvatarsWithSizes","AvatarOnline","AvatarOffline","AvatarWithNumber","AvatarWithDefaultBadge","AvatarWithSpecialBadge"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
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
}`,...m.parameters?.docs?.source}}};export{n as AvatarDefault,t as AvatarOffline,s as AvatarOnline,p as AvatarWithDefaultBadge,o as AvatarWithNumber,m as AvatarWithSpecialBadge,c as DefaultAvatarsWithSizes,or as __namedExportsOrder,tr as default};
