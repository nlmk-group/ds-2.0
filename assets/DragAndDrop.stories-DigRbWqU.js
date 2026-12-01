import{j as e,r as N}from"./iframe-CnbExXEm.js";import{D as s,E as I,b as U,a as v,g as O,e as S,s as f,h as C}from"./index-BM6_mbpa.js";import{m as A}from"./index-CxZGDFdS.js";import{g as t}from"./styles.module-G7Q0mNs_.js";import{a as E}from"./argsTypes-C__Sj9B3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BJlOFzpm.js";import"./index-CwzBj-RV.js";import"./index-Da0eRnPl.js";import"./index-DcjALOaf.js";import"./32-Ipn7NBrD.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./sizesMapping-D8QavrGc.js";import"./24-V08JSANy.js";import"./32-DCboeng7.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-CHRYvrBC.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DrOVZrx8.js";import"./24-DW7L_wZT.js";import"./24-DtjA_3aY.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-BRC24ipo.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";const{action:o}=__STORYBOOK_MODULE_ACTIONS__,b=r=>e.jsx("div",{className:t["wrapper-fit-content"],children:e.jsx(r,{})}),De={title:"Components/DragAndDrop/Stories",component:s,decorators:[b],argTypes:E},m=r=>{const[a,T]=N.useState(null),[y,x]=N.useState(0);return N.useEffect(()=>{if(!a)return;const j=setInterval(()=>x(w=>Math.min(w+10,100)),200);return()=>clearInterval(j)},[a]),N.useEffect(()=>{y===100&&T(null)},[y]),e.jsx(s,{...r,loading:!!a,percentUpload:y,description:a?.name??(y===100?"Файл загружен":void 0),cancelUpload:()=>{T(null),x(0)},onUpload:j=>{x(0),T(j[0])}})};m.storyName="Перетаскивание файлов · DragAndDrop";const n=r=>e.jsx("div",{className:t["wrapper-row"],children:Object.values(I).map(a=>e.jsx(s,{size:a,...r},a))});n.storyName="Размеры DragNDrop";n.args={onUpload:o("OnUpload")};const p=r=>e.jsx("div",{className:t["wrapper-row"],children:Object.values(U).map(a=>e.jsx(s,{fileType:a,...r},a))});p.storyName="DragNDrop с различными типами файлов";p.args={onUpload:o("OnUpload")};const l=r=>e.jsx("div",{className:t["wrapper-row"],children:e.jsx(s,{...r})});l.storyName="DragNDrop, принимающий определенный тип файлов";l.args={onUpload:o("OnUpload"),accept:".pdf",description:"По умолчанию только файлы формата PDF",fileType:U.file,title:"PDF Drag&Drop"};const d=r=>e.jsx("div",{className:t["wrapper-row"],children:Object.values(v).slice(0,3).map(a=>e.jsx(s,{statusColor:a,...r},a))});d.storyName="DragNDrop различные статусы";d.args={onUpload:o("OnUpload"),cancelUpload:o("onCancelUpload")};const c=r=>e.jsxs("div",{className:t["wrapper-row"],children:[Object.values(v).slice(3).map(a=>e.jsx(s,{statusColor:a,...r},a)),e.jsx(s,{loading:!0,percentUpload:75,title:S,btnLabel:O,...r})]});c.storyName="DragNDrop в состоянии Loading";c.args={onUpload:o("OnUpload"),cancelUpload:o("onCancelUpload")};const i=r=>e.jsxs("div",{className:t["wrapper-row"],children:[Object.values(v).map(a=>e.jsx(s,{statusColor:a,...r},a)),e.jsx(s,{title:f,loading:!0,percentUpload:99,...r}),e.jsx(s,{title:S,disabled:!0,...r})]});i.storyName="DragNDrop в состоянии SmallIcon";i.args={onUpload:o("OnUpload"),smallIcon:!0};const u=r=>e.jsxs("div",{className:t["wrapper-row"],children:[Object.values(v).map(a=>e.jsx(s,{statusColor:a,...r},a)),e.jsx(s,{title:f,loading:!0,percentUpload:99,...r}),e.jsx(s,{title:S,disabled:!0,...r})]});u.storyName="DragNDrop в состоянии SmallText";u.args={onUpload:o("OnUpload"),smallText:!0};const D=r=>e.jsx(s,{customIcon:e.jsx(A,{name:"IconUploadOutlined24"}),...r});D.storyName="DragNDrop с кастомной иконкой";const g=r=>e.jsx(s,{...r,children:e.jsxs("div",{className:C["custom-component-style"],children:[e.jsx(A,{name:"IconUploadOutlined24"}),e.jsx("div",{style:{color:"var(--steel-90)"},children:"Перетащите сюда что-нибудь!"})]})});g.storyName="DragNDrop кастомный";const ge=["dndDefault","dndSizes","dndFileTypes","dndCustomAccept","dndStatuses","dndLoading","dndSmallIcon","dndSmallText","dndCustomIcon","dndCustom"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argTypes: IDragAndDropProps): ReactNode => {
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
