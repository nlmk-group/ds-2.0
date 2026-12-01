import{j as e,r as N}from"./iframe-DD-KNQMR.js";import{D as s,E as I,b as U,a as v,g as O,e as S,s as f,h as C}from"./index-qIvWjUWa.js";import{m as A}from"./index-IbxHml48.js";import{g as t}from"./styles.module-G7Q0mNs_.js";import{a as E}from"./argsTypes-CiEoPC2y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-oSx86ezw.js";import"./index-BbL7bnoe.js";import"./index-wEUvWrkx.js";import"./index-DNqTmbVA.js";import"./32-CSr8Xfxi.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./sizesMapping-D8QavrGc.js";import"./24-2094vHXJ.js";import"./32-J3Sit_4E.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";const{action:o}=__STORYBOOK_MODULE_ACTIONS__,b=r=>e.jsx("div",{className:t["wrapper-fit-content"],children:e.jsx(r,{})}),De={title:"Components/DragAndDrop/Stories",component:s,decorators:[b],argTypes:E},m=r=>{const[a,T]=N.useState(null),[y,x]=N.useState(0);return N.useEffect(()=>{if(!a)return;const j=setInterval(()=>x(w=>Math.min(w+10,100)),200);return()=>clearInterval(j)},[a]),N.useEffect(()=>{y===100&&T(null)},[y]),e.jsx(s,{...r,loading:!!a,percentUpload:y,description:a?.name??(y===100?"Файл загружен":void 0),cancelUpload:()=>{T(null),x(0)},onUpload:j=>{x(0),T(j[0])}})};m.storyName="Перетаскивание файлов · DragAndDrop";const n=r=>e.jsx("div",{className:t["wrapper-row"],children:Object.values(I).map(a=>e.jsx(s,{size:a,...r},a))});n.storyName="Размеры DragNDrop";n.args={onUpload:o("OnUpload")};const p=r=>e.jsx("div",{className:t["wrapper-row"],children:Object.values(U).map(a=>e.jsx(s,{fileType:a,...r},a))});p.storyName="DragNDrop с различными типами файлов";p.args={onUpload:o("OnUpload")};const l=r=>e.jsx("div",{className:t["wrapper-row"],children:e.jsx(s,{...r})});l.storyName="DragNDrop, принимающий определенный тип файлов";l.args={onUpload:o("OnUpload"),accept:".pdf",description:"По умолчанию только файлы формата PDF",fileType:U.file,title:"PDF Drag&Drop"};const d=r=>e.jsx("div",{className:t["wrapper-row"],children:Object.values(v).slice(0,3).map(a=>e.jsx(s,{statusColor:a,...r},a))});d.storyName="DragNDrop различные статусы";d.args={onUpload:o("OnUpload"),cancelUpload:o("onCancelUpload")};const c=r=>e.jsxs("div",{className:t["wrapper-row"],children:[Object.values(v).slice(3).map(a=>e.jsx(s,{statusColor:a,...r},a)),e.jsx(s,{loading:!0,percentUpload:75,title:S,btnLabel:O,...r})]});c.storyName="DragNDrop в состоянии Loading";c.args={onUpload:o("OnUpload"),cancelUpload:o("onCancelUpload")};const i=r=>e.jsxs("div",{className:t["wrapper-row"],children:[Object.values(v).map(a=>e.jsx(s,{statusColor:a,...r},a)),e.jsx(s,{title:f,loading:!0,percentUpload:99,...r}),e.jsx(s,{title:S,disabled:!0,...r})]});i.storyName="DragNDrop в состоянии SmallIcon";i.args={onUpload:o("OnUpload"),smallIcon:!0};const u=r=>e.jsxs("div",{className:t["wrapper-row"],children:[Object.values(v).map(a=>e.jsx(s,{statusColor:a,...r},a)),e.jsx(s,{title:f,loading:!0,percentUpload:99,...r}),e.jsx(s,{title:S,disabled:!0,...r})]});u.storyName="DragNDrop в состоянии SmallText";u.args={onUpload:o("OnUpload"),smallText:!0};const D=r=>e.jsx(s,{customIcon:e.jsx(A,{name:"IconUploadOutlined24"}),...r});D.storyName="DragNDrop с кастомной иконкой";const g=r=>e.jsx(s,{...r,children:e.jsxs("div",{className:C["custom-component-style"],children:[e.jsx(A,{name:"IconUploadOutlined24"}),e.jsx("div",{style:{color:"var(--steel-90)"},children:"Перетащите сюда что-нибудь!"})]})});g.storyName="DragNDrop кастомный";const ge=["dndDefault","dndSizes","dndFileTypes","dndCustomAccept","dndStatuses","dndLoading","dndSmallIcon","dndSmallText","dndCustomIcon","dndCustom"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  const [file, setFile] = useState<File | null>(null);
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    if (!file) return;
    const timer = setInterval(() => setPercent(value => Math.min(value + 10, 100)), 200);
    return () => clearInterval(timer);
  }, [file]);
  useEffect(() => {
    if (percent === 100) setFile(null);
  }, [percent]);
  return <DragAndDrop {...argTypes} loading={Boolean(file)} percentUpload={percent} description={file?.name ?? (percent === 100 ? 'Файл загружен' : undefined)} cancelUpload={() => {
    setFile(null);
    setPercent(0);
  }} onUpload={files => {
    setPercent(0);
    setFile(files[0]);
  }} />;
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      {Object.values(EDnDSizes).map((size: EDnDSizes) => {
      return <DragAndDrop key={size} size={size} {...argTypes} />;
    })}
    </div>;
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      {Object.values(EDnDFileType).map((fileType: EDnDFileType) => <DragAndDrop key={fileType} fileType={fileType} {...argTypes} />)}
    </div>;
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      <DragAndDrop {...argTypes} />
    </div>;
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      {Object.values(EDnDStatusColor).slice(0, 3).map((status: EDnDStatusColor) => <DragAndDrop key={status} statusColor={status} {...argTypes} />)}
    </div>;
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      {Object.values(EDnDStatusColor).slice(3).map((status: EDnDStatusColor) => <DragAndDrop key={status} statusColor={status} {...argTypes} />)}
      <DragAndDrop loading={true} percentUpload={75} title={dragNDropTitle} btnLabel={cancelUploadLabel} {...argTypes} />
    </div>;
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      {Object.values(EDnDStatusColor).map((status: EDnDStatusColor) => <DragAndDrop key={status} statusColor={status} {...argTypes} />)}
      <DragAndDrop title={smallTextUploadText} loading percentUpload={99} {...argTypes} />
      <DragAndDrop title={dragNDropTitle} disabled {...argTypes} />
    </div>;
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <div className={styles['wrapper-row']}>
      {Object.values(EDnDStatusColor).map((status: EDnDStatusColor) => <DragAndDrop key={status} statusColor={status} {...argTypes} />)}
      <DragAndDrop title={smallTextUploadText} loading percentUpload={99} {...argTypes} />
      <DragAndDrop title={dragNDropTitle} disabled {...argTypes} />
    </div>;
}`,...u.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <DragAndDrop customIcon={<Icon name="IconUploadOutlined24" />} {...argTypes} />;
}`,...D.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
  return <DragAndDrop {...argTypes}>
      <div className={customStyle['custom-component-style']}>
        <Icon name="IconUploadOutlined24" />
        <div style={{
        color: 'var(--steel-90)'
      }}>Перетащите сюда что-нибудь!</div>
      </div>
    </DragAndDrop>;
}`,...g.parameters?.docs?.source}}};export{ge as __namedExportsOrder,De as default,g as dndCustom,l as dndCustomAccept,D as dndCustomIcon,m as dndDefault,p as dndFileTypes,c as dndLoading,n as dndSizes,i as dndSmallIcon,u as dndSmallText,d as dndStatuses};
