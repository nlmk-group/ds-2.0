import{j as e,r as f}from"./iframe-Ck4Gbl0L.js";import{g as w}from"./utils-CekpPntP.js";import{A as g,E as S}from"./index-CAcz0tmM.js";import{i as h,j}from"./index-CLasVnjv.js";import{a as N}from"./argsTypes-BRaHlLox.js";import"./preload-helper-PPVm8Dsz.js";import"./16-DshuwTlR.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-BSR_qJXu.js";import"./16-Bb4LK7s4.js";import"./32-BcvmObhx.js";import"./32-CIP6trUz.js";import"./StaticIcon-B7YP3__2.js";import"./IconFrame-CHyyB3dG.js";import"./index-B_kLj5F2.js";import"./getIcon-lKcvsspS.js";const E="Avatar-module__wrapper___dAhb3",I="Avatar-module__row___V928h",a={wrapper:E,row:I},O=r=>e.jsx("div",{style:{minHeight:80},children:e.jsx(r,{})}),y=w("/img/avatar_mock.png"),q={title:"Components/Avatar/Stories",component:g,decorators:[O],parameters:{actions:{disable:!0}},argTypes:N},m=({compact:r=!1,...s})=>{const A=Object.values(S).filter(t=>!r||t!==S.xxxl);return e.jsx(e.Fragment,{children:[{imageSrc:y},{userName:"Антон",userSurname:"Валуев"},{}].map((t,u)=>e.jsx("div",{className:a.row,children:A.map(x=>e.jsx(g,{...s,...t,size:x},x))},u))})},l=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(g,{...r})});l.storyName="Аватар · Avatar";const v=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(m,{...r})});v.storyName="Размеры Avatar";const d=()=>{const r=f.useRef(null),[s,A]=f.useState();return f.useEffect(()=>()=>{s&&URL.revokeObjectURL(s)},[s]),e.jsxs("div",{className:a.wrapper,children:[e.jsx(g,{size:S.xxxl,imageSrc:s??y,onEdit:()=>r.current?.click()}),e.jsx("input",{hidden:!0,type:"file",accept:"image/*",ref:r,onChange:t=>{const u=t.target.files?.[0];u&&A(URL.createObjectURL(u)),t.target.value=""}})]})};d.storyName="Смена фотографии профиля";const n=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(m,{...r})});n.storyName="Avatar с индикатором «В сети»";n.args={online:!0};const o=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(m,{...r})});o.storyName="Avatar с индикатором «Не в сети»";o.args={online:!1};const i=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(m,{compact:!0,...r})});i.storyName="Avatar со счётчиком";i.args={numberIndicator:8};const c=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(m,{...r})});c.storyName="Avatar с отметкой подтверждения";c.args={badgeIconName:e.jsx(h,{htmlColor:"var(--unique-white)"})};const p=r=>e.jsx("div",{className:a.wrapper,children:e.jsx(m,{...r})});p.storyName="Avatar с отметкой дня рождения";p.args={badgeIconName:e.jsx(j,{htmlColor:"var(--unique-white)"}),badgeSpecialIcon:!0};const F=["AvatarDefault","DefaultAvatarsWithSizes","AvatarEditable","AvatarOnline","AvatarOffline","AvatarWithNumber","AvatarWithDefaultBadge","AvatarWithSpecialBadge"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Avatar {...argsTypes} />
    </div>;
}`,...l.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...v.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>();
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);
  return <div className={styles.wrapper}>
      <Avatar size={EAvatarSize.xxxl} imageSrc={preview ?? AvatarImageMock} onEdit={() => input.current?.click()} />
      <input hidden type="file" accept="image/*" ref={input} onChange={event => {
      const file = event.target.files?.[0];
      if (file) setPreview(URL.createObjectURL(file));
      event.target.value = '';
    }} />
    </div>;
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars compact {...argsTypes} />
    </div>;
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argsTypes: IAvatarProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfAvatars {...argsTypes} />
    </div>;
}`,...p.parameters?.docs?.source}}};export{l as AvatarDefault,d as AvatarEditable,o as AvatarOffline,n as AvatarOnline,c as AvatarWithDefaultBadge,i as AvatarWithNumber,p as AvatarWithSpecialBadge,v as DefaultAvatarsWithSizes,F as __namedExportsOrder,q as default};
