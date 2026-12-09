import{j as e}from"./icons-Bxu0fHTk.js";import{r as p}from"./iframe-CnslZqWi.js";import{b as o,I as n,a as u}from"./index-m_ngY8aJ.js";import{a as g}from"./argsTypes-CNqihCeg.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";const l="ImagePicture-module__wrapper___AtK9E",d="ImagePicture-module__row___7eHkP",t={wrapper:l,row:d},I="img/image_picture_mock.jpg",P=r=>e.jsx("div",{style:{minHeight:80},children:e.jsx(r,{})}),f={title:"Components/ImagePicture/Stories",component:o,decorators:[P],argTypes:g},i=r=>e.jsx("div",{children:Object.values(n).map(m=>e.jsx("div",{className:t.row,children:Object.values(u).map(c=>p.createElement(o,{...r,key:c,aspectRatio:c,radius:m}))},m))}),a=r=>e.jsx("div",{className:t.wrapper,children:e.jsx(i,{...r})});a.storyName="Изображение · ImagePicture";a.args={src:I,alt:"Mock image"};const s=r=>e.jsx("div",{className:t.wrapper,children:e.jsx(i,{...r})});s.storyName="ImagePicture без изображения";s.args={src:"",alt:""};const E=["ImagePictureDefault","ImagePictureEmpty"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argTypes: IImagePicture): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfImagePictures {...argTypes} />
    </div>;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argTypes: IImagePicture): JSX.Element => {
  return <div className={styles.wrapper}>
      <SetOfImagePictures {...argTypes} />
    </div>;
}`,...s.parameters?.docs?.source}}};export{a as ImagePictureDefault,s as ImagePictureEmpty,E as __namedExportsOrder,f as default};
