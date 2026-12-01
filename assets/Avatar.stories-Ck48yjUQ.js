import{j as r}from"./iframe-CPNYF8eR.js";import{g as S}from"./utils-BWsSlcHq.js";import{A as d,E as u}from"./index-pgyyGwDV.js";import{a as h}from"./argsTypes-C5RE80ax.js";import{I as x}from"./16-DLjOFB-G.js";import{p as f}from"./index-B1vuFiZr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BJQM5OjX.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-ClQ4j-Xc.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-DaVgx-WW.js";import"./24-BBW2MCHg.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";const N="Avatar-module__wrapper___dAhb3",j="Avatar-module__row___V928h",e={wrapper:N,row:j},w=a=>r.jsx("div",{style:{minHeight:80},children:r.jsx(a,{})}),I=S("/img/avatar_mock.png"),sr={title:"Components/Avatar/Stories",component:d,decorators:[w],argTypes:h},i=({compact:a=!1,...g})=>{const A=Object.values(u).filter(l=>!a||l!==u.xxxl);return r.jsx(r.Fragment,{children:[{imageSrc:I},{userName:"Антон",userSurname:"Валуев"},{}].map((l,y)=>r.jsx("div",{className:e.row,children:A.map(v=>r.jsx(d,{...g,...l,size:v},v))},y))})},n=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(d,{...a})});n.storyName="Аватар · Avatar";const c=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});c.storyName="Дефолтные аватары различных размеров";const s=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});s.storyName="Аватар в режиме онлайн";s.args={online:!0};const t=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});t.storyName="Аватар в режиме оффлайн";t.args={online:!1};const o=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{compact:!0,...a})});o.storyName="Аватар c индикатором количества";o.args={numberIndicator:8};const p=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});p.storyName="Аватар c дефолтным бейджем";p.args={badgeIconName:r.jsx(x,{htmlColor:"var(--unique-white)"})};const m=a=>r.jsx("div",{className:e.wrapper,children:r.jsx(i,{...a})});m.storyName="Аватар cо специальным бейджем";m.args={badgeIconName:r.jsx(f,{htmlColor:"var(--unique-white)"}),badgeSpecialIcon:!0};const tr=["AvatarDefault","DefaultAvatarsWithSizes","AvatarOnline","AvatarOffline","AvatarWithNumber","AvatarWithDefaultBadge","AvatarWithSpecialBadge"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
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
