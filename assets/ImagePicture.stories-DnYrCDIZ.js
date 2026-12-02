import{j as e,r as p}from"./iframe-CeDxPWe4.js";import{b as o,I as n,a as u}from"./index-BinFXEOE.js";import{a as g}from"./argsTypes-DsGR7uB9.js";import"./preload-helper-PPVm8Dsz.js";import"./32-C5I1YA6P.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-uYVu1ox4.js";import"./StaticIcon-6FaHnc_N.js";import"./IconFrame-CQrd3spZ.js";const l="ImagePicture-module__wrapper___AtK9E",d="ImagePicture-module__row___7eHkP",s={wrapper:l,row:d},I="img/image_picture_mock.jpg",P=r=>e.jsx("div",{style:{minHeight:80},children:e.jsx(r,{})}),h={title:"Components/ImagePicture/Stories",component:o,decorators:[P],argTypes:g},i=r=>e.jsx("div",{children:Object.values(n).map(m=>e.jsx("div",{className:s.row,children:Object.values(u).map(c=>p.createElement(o,{...r,key:c,aspectRatio:c,radius:m}))},m))}),t=r=>e.jsx("div",{className:s.wrapper,children:e.jsx(i,{...r})});t.storyName="Изображение · ImagePicture";t.args={src:I,alt:"Mock image"};const a=r=>e.jsx("div",{className:s.wrapper,children:e.jsx(i,{...r})});a.storyName="ImagePicture без изображения";a.args={src:"",alt:""};const N=["ImagePictureDefault","ImagePictureEmpty"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(argTypes: IImagePicture): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfImagePictures {...argTypes} />
    </div>;
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argTypes: IImagePicture): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfImagePictures {...argTypes} />
    </div>;
}`,...a.parameters?.docs?.source}}};export{t as ImagePictureDefault,a as ImagePictureEmpty,N as __namedExportsOrder,h as default};
