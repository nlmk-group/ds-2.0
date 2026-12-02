import{j as o,r as l}from"./iframe-CMF5WH3_.js";import{B as u}from"./index-Dop33Xcm.js";import{V as n}from"./index-g6CyLynL.js";import"./preload-helper-PPVm8Dsz.js";import"./index-_dnMhL5v.js";import"./index-CSB2-KLR.js";import"./index-BRPXCT15.js";import"./localeMapping-Cf4j9Ek8.js";import"./24-D2Ciaorh.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-BWJpz8H6.js";import"./24-9a2_dwoQ.js";import"./24-CsLTbcOy.js";const p="VideoWindow-module__wrapper___o9HMV",m="VideoWindow-module__main___P4Eqh",d={wrapper:p,main:m},c=e=>o.jsx("div",{className:d.wrapper,children:o.jsx(e,{})}),_={title:"Components/VideoWindow/Stories",component:n,decorators:[c],parameters:{actions:{argTypesRegex:"^on.*"}}},r=e=>{const[a,s]=l.useState(!1);return o.jsxs("div",{className:d.main,children:[o.jsx(u,{onClick:()=>s(!0),variant:"primary",size:"s",children:"Открыть видео"}),a&&o.jsx(n,{videoUrl:e.videoUrl,title:e.title,autoPlay:e.autoPlay,resizable:e.resizable,draggable:e.draggable,draggableStartPosition:e.draggableStartPosition,onClose:()=>s(!1)})]})};r.args={videoUrl:"https://nlmk.com/upload/iblock/f27/fusion_short_rus.mp4",title:"Демо-видео",autoPlay:!1,resizable:!1,draggable:!1};r.storyName="Видео · VideoWindow";const i=e=>{const[a,s]=l.useState(!1);return o.jsxs("div",{className:d.main,children:[o.jsx(u,{onClick:()=>s(!0),variant:"primary",size:"s",children:"Открыть окно видео"}),a&&o.jsx(n,{videoUrl:e.videoUrl,title:e.title,draggable:!0,resizable:!0,draggableStartPosition:{x:100,y:100},onClose:()=>s(!1)})]})};i.args={videoUrl:"https://nlmk.com/upload/iblock/f27/fusion_short_rus.mp4",title:"Перетаскиваемое видео"};i.storyName="VideoWindow с drag-n-drop и resize";i.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const t=e=>{const[a,s]=l.useState(!1);return o.jsxs("div",{className:d.main,children:[o.jsx(u,{onClick:()=>s(!0),variant:"primary",size:"s",children:"Открыть видео с автозапуском"}),a&&o.jsx(n,{videoUrl:e.videoUrl,title:e.title,autoPlay:!0,onClose:()=>s(!1)})]})};t.args={videoUrl:"https://nlmk.com/upload/iblock/f27/fusion_short_rus.mp4",title:"Видео с автозапуском"};t.storyName="VideoWindow c автозапуском";t.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const C=["VideoWindowDefault","VideoWindowWithDragAndResize","VideoWindowWithAutoPlay"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(argTypes: TVideoWindowProps): JSX.Element => {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  return <div className={styles.main}>
      <Button onClick={() => setIsVideoOpen(true)} variant="primary" size="s">
        Открыть видео
      </Button>

      {isVideoOpen && <VideoWindow videoUrl={argTypes.videoUrl} title={argTypes.title} autoPlay={argTypes.autoPlay} resizable={argTypes.resizable} draggable={argTypes.draggable} draggableStartPosition={argTypes.draggableStartPosition} onClose={() => setIsVideoOpen(false)} />}
    </div>;
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argTypes: TVideoWindowProps): JSX.Element => {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  return <div className={styles.main}>
      <Button onClick={() => setIsVideoOpen(true)} variant="primary" size="s">
        Открыть окно видео
      </Button>

      {isVideoOpen && <VideoWindow videoUrl={argTypes.videoUrl} title={argTypes.title} draggable resizable draggableStartPosition={{
      x: 100,
      y: 100
    }} onClose={() => setIsVideoOpen(false)} />}
    </div>;
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(argTypes: TVideoWindowProps): JSX.Element => {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  return <div className={styles.main}>
      <Button onClick={() => setIsVideoOpen(true)} variant="primary" size="s">
        Открыть видео с автозапуском
      </Button>

      {isVideoOpen && <VideoWindow videoUrl={argTypes.videoUrl} title={argTypes.title} autoPlay onClose={() => setIsVideoOpen(false)} />}
    </div>;
}`,...t.parameters?.docs?.source}}};export{r as VideoWindowDefault,t as VideoWindowWithAutoPlay,i as VideoWindowWithDragAndResize,C as __namedExportsOrder,_ as default};
