import{j as e,c as O,r as C}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import{A as n,F as l,s as x}from"./index-DEXmCcwD.js";import"./index-B_jgpl5Z.js";import"./index-BycpSs2U.js";import{g as c}from"./styles.module-G7Q0mNs_.js";import{a as A}from"./argsTypes-DwYm4Jv4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-HRl3pzl6.js";import"./index-B_kLj5F2.js";import"./index-AbuWGOmL.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-C-Eanut1.js";import"./16-M-lAmKAY.js";import"./16-Bb4LK7s4.js";import"./24-D96VWq2b.js";import"./24-enAiuxkD.js";import"./24-genl2qTT.js";import"./32-C2yDjEgS.js";import"./32-BF-D_Cm8.js";const{action:u}=__STORYBOOK_MODULE_ACTIONS__,b=t=>e.jsx("div",{style:{minHeight:80},children:e.jsx(t,{})}),q={title:"Components/AttachFiles/Stories",component:n,decorators:[b],parameters:{actions:{argTypesRegex:"^on.*"}},argTypes:A},v=[e.jsx(l,{label:"Название файла.pdf"}),e.jsx(l,{label:"Название файла.pdf",checked:!0}),e.jsx(l,{label:"Название файла.pdf",tick:!0}),e.jsx(l,{label:"Название файла.pdf",empty:!0})],s=t=>e.jsx("div",{className:c.wrapper,children:e.jsx(l,{...t})});s.storyName="Прикрепление файлов · AttachFiles";s.args={label:"Название файла.pdf"};const i=t=>e.jsx("div",{className:c.wrapper,children:e.jsx(l,{...t})});i.storyName="File с описанием";i.args={description:"File с описанием",label:"Название файла.pdf"};const m=()=>e.jsx("div",{className:O(c.wrapper,x["vertical-wrapper"]),children:v.map((t,a)=>e.jsx(C.Fragment,{children:t},a))});m.storyName="File вариации левой иконки";const d=t=>e.jsxs("div",{className:O(c.wrapper,x["vertical-wrapper"]),children:[e.jsx(l,{label:"Название файла.pdf",removed:!0,removedOnClick:t.removedOnClick}),e.jsx(l,{label:"Название файла.pdf",commented:!0,commentedOnClick:t.commentedOnClick}),e.jsx(l,{label:"Название файла.pdf",saved:!0,savedOnClick:t.savedOnClick}),e.jsx(l,{label:"Название файла.pdf",commented:!0,commentedOnClick:t.commentedOnClick,removed:!0,removedOnClick:t.removedOnClick}),e.jsx(l,{label:"Название файла.pdf",commented:!0,commentedOnClick:t.commentedOnClick,saved:!0,savedOnClick:t.savedOnClick}),e.jsx(l,{label:"Название файла.pdf",removed:!0,removedOnClick:t.removedOnClick,saved:!0,savedOnClick:t.savedOnClick}),e.jsx(l,{label:"Название файла.pdf",commented:!0,commentedOnClick:t.commentedOnClick,removed:!0,removedOnClick:t.removedOnClick,saved:!0,savedOnClick:t.savedOnClick}),e.jsx(l,{label:"Название файла.pdf",addFile:!0,addFileOnClick:t.addFileOnClick})]});d.storyName="File с контролами";d.args={removedOnClick:u("removedOnClick"),commentedOnClick:u("commentedOnClick"),savedOnClick:u("savedOnClick"),addFileOnClick:u("addFileOnClick")};const o=()=>e.jsx("div",{className:c.wrapper,children:e.jsx(n,{children:Array(4).fill(0).map(t=>e.jsx(l,{label:"Название файла.pdf",removed:!0},t))})});o.storyName="AttachFiles без заголовка";const p=()=>e.jsxs("div",{className:c.wrapper,style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(n,{title:e.jsx(l,{label:"Название файла.pdf",checked:!0}),children:v.map((t,a)=>e.jsx(C.Fragment,{children:t},a))}),e.jsx(n,{title:e.jsx(l,{label:"Название файла.pdf",empty:!0}),children:v.map((t,a)=>e.jsx(C.Fragment,{children:t},a))})]});p.storyName="AttachFiles с заголовком";const h=()=>e.jsx("div",{className:c.wrapper,children:e.jsx(n,{children:v.map((t,a)=>e.jsx(C.Fragment,{children:t},a))})});h.storyName="AttachFiles со списком";const k=()=>e.jsx("div",{className:c.wrapper,children:e.jsx(n,{title:e.jsx(l,{label:"Название файла.pdf",checked:!0,addFile:!0,addFileOnClick:u("addFileOnClick")}),children:v.map(t=>t)})});k.storyName="AttachFiles с кнопкой добавления файла";const F=()=>{const[t,a]=C.useState([!0,!1]),g=r=>{a([r.target.checked,r.target.checked])},f=r=>{a([r.target.checked,t[1]])},y=r=>{a([t[0],r.target.checked])};return e.jsx("div",{className:c.wrapper,children:e.jsxs(n,{title:e.jsx(l,{label:"Название файла.pdf",checked:!0,checkedValue:t.some(r=>r),indeterminate:t.some(r=>!r),onCheckedChange:g,addFile:!0,addFileOnClick:()=>console.log("Добавить файл!")}),children:[e.jsx(l,{label:"Название файла.pdf",checked:!0,checkedValue:t[0],onCheckedChange:f,removed:!0}),e.jsx(l,{label:"Название файла.pdf",checked:!0,checkedValue:t[1],onCheckedChange:y,removed:!0})]})})};F.storyName="AttachFiles с чекбоксами";const z=["AttachFilesDefault","AttachFilesDescription","AttachFilesLeftIcon","AttachFilesControl","AttachFilesWithoutTitle","AttachFilesWithTitle","AttachFilesList","AttachFilesAddFileButton","AttachFilesWithCheckboxes"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argTypes: IFileProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <File {...argTypes} />
    </div>;
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argTypes: IFileProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <File {...argTypes} />
    </div>;
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <div className={clsx(styles.wrapper, style['vertical-wrapper'])}>
      {FileCollection.map((FileItem: JSX.Element, index: number) => <Fragment key={index}>{FileItem}</Fragment>)}
    </div>;
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(argTypes: IFileProps): JSX.Element => {
  return <div className={clsx(styles.wrapper, style['vertical-wrapper'])}>
      <File label="Название файла.pdf" removed removedOnClick={argTypes.removedOnClick} />
      <File label="Название файла.pdf" commented commentedOnClick={argTypes.commentedOnClick} />
      <File label="Название файла.pdf" saved savedOnClick={argTypes.savedOnClick} />
      <File label="Название файла.pdf" commented commentedOnClick={argTypes.commentedOnClick} removed removedOnClick={argTypes.removedOnClick} />
      <File label="Название файла.pdf" commented commentedOnClick={argTypes.commentedOnClick} saved savedOnClick={argTypes.savedOnClick} />
      <File label="Название файла.pdf" removed removedOnClick={argTypes.removedOnClick} saved savedOnClick={argTypes.savedOnClick} />
      <File label="Название файла.pdf" commented commentedOnClick={argTypes.commentedOnClick} removed removedOnClick={argTypes.removedOnClick} saved savedOnClick={argTypes.savedOnClick} />
      <File label="Название файла.pdf" addFile addFileOnClick={argTypes.addFileOnClick} />
    </div>;
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <div className={styles.wrapper}>
      <AttachFiles>
        {Array(4).fill(0).map((index: number) => <File label="Название файла.pdf" removed key={index} />)}
      </AttachFiles>
    </div>;
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <div className={styles.wrapper} style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  }}>
      <AttachFiles title={<File label="Название файла.pdf" checked />}>
        {FileCollection.map((FileItem: JSX.Element, index: number) => <Fragment key={index}>{FileItem}</Fragment>)}
      </AttachFiles>
      <AttachFiles title={<File label="Название файла.pdf" empty />}>
        {FileCollection.map((FileItem: JSX.Element, index: number) => <Fragment key={index}>{FileItem}</Fragment>)}
      </AttachFiles>
    </div>;
}`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <div className={styles.wrapper}>
      <AttachFiles>
        {FileCollection.map((FileItem: JSX.Element, index: number) => <Fragment key={index}>{FileItem}</Fragment>)}
      </AttachFiles>
    </div>;
}`,...h.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <div className={styles.wrapper}>
      <AttachFiles title={<File label="Название файла.pdf" checked addFile addFileOnClick={action('addFileOnClick')} />}>
        {FileCollection.map((FileItem: JSX.Element) => FileItem)}
      </AttachFiles>
    </div>;
}`,...k.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [checked, setChecked] = useState([true, false]);
  const handleChange1 = (event: ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, event.target.checked]);
  };
  const handleChange2 = (event: ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, checked[1]]);
  };
  const handleChange3 = (event: ChangeEvent<HTMLInputElement>) => {
    setChecked([checked[0], event.target.checked]);
  };
  return <div className={styles.wrapper}>
      <AttachFiles title={<File label="Название файла.pdf" checked checkedValue={checked.some(ch => ch)} indeterminate={checked.some(ch => !ch)} onCheckedChange={handleChange1} addFile addFileOnClick={() => console.log('Добавить файл!')} />}>
        <File label="Название файла.pdf" checked checkedValue={checked[0]} onCheckedChange={handleChange2} removed />
        <File label="Название файла.pdf" checked checkedValue={checked[1]} onCheckedChange={handleChange3} removed />
      </AttachFiles>
    </div>;
}`,...F.parameters?.docs?.source}}};export{k as AttachFilesAddFileButton,d as AttachFilesControl,s as AttachFilesDefault,i as AttachFilesDescription,m as AttachFilesLeftIcon,h as AttachFilesList,F as AttachFilesWithCheckboxes,p as AttachFilesWithTitle,o as AttachFilesWithoutTitle,z as __namedExportsOrder,q as default};
