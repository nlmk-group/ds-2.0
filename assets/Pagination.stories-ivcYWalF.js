import{j as e,r as s}from"./iframe-BYykZ_dh.js";import{B as l}from"./index-B4qyLiO2.js";import{P as n,s as d}from"./index-BRAumTHY.js";import{a as x}from"./argsTypes-7lBtM7Ef.js";import"./preload-helper-PPVm8Dsz.js";import"./16-DUheigLv.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./16-CEKj4Vkx.js";import"./index-jd3Bo4kP.js";import"./index-C_40xzGa.js";import"./index-O0xc8eV4.js";import"./Button.module-WIfoePBn.js";import"./index-Dv27tii8.js";import"./index-t_DGjUd6.js";import"./24-CZIGCjT3.js";import"./index-CSwkdjjC.js";import"./index-C58n-mhP.js";import"./colorsMapping-C6bFIk14.js";import"./index-DpjaEmUG.js";import"./16-CqrGK9Wu.js";import"./StaticIcon-BLmH574y.js";import"./IconFrame-DTRoOq1P.js";import"./index-D35IBEYZ.js";import"./usePresentation-DX55xszD.js";import"./24-Qf9WEe-N.js";import"./useDialogFocus-BEQ60Mni.js";import"./floating-ui.react-Dslb7_EZ.js";import"./useSwipeToClose-D_esSlVc.js";import"./useFloatingReferenceSync-CCr0yOLA.js";import"./16-BTe_hQa-.js";import"./index-cmLlE_xX.js";import"./types-TdnjS80C.js";import"./index-DfXZVRU1.js";import"./index-BS2eHLP_.js";import"./generateUUID-M57HTP56.js";const C=t=>e.jsx("div",{className:d.wrapper,children:e.jsx(t,{})}),$={title:"Components/Pagination/Stories",component:n,argTypes:x,decorators:[C]},i=t=>{const[r,a]=s.useState(1);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};i.storyName="Разбивка на страницы · Pagination";const P=t=>{const[r,a]=s.useState(7);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};P.storyName="Pagination с разрывами";const g=t=>{const[r,a]=s.useState(17);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};g.storyName="Pagination с левым разрывом";const u=t=>{const[r,a]=s.useState(4);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};u.storyName="Pagination с правым разрывом";const m=t=>{const[r,a]=s.useState(1),[o,p]=s.useState(10);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,elementsPerPage:o,setElementsPerPage:p,withSelect:!0,maxPageCount:20})})};m.storyName="Pagination с возможностью выбора количества записей на странице";const c=()=>{const[t,r]=s.useState(1),[a,o]=s.useState(20);return e.jsxs(l,{flexDirection:"column",gap:"40px",children:[e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,withSelect:!0,maxPageCount:15,itemsLabel:"элементов"}),e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,mode:"rows",maxPageCount:15,itemsLabel:"строк"}),e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,withSelect:!0,maxPageCount:15})]})};c.storyName="Pagination с настраиваемым текстом в селекте";const ee=["PaginationDefault","PaginationWithGap","PaginationWithLeftGap","PaginationWithRightGap","PaginationWithSelect","PaginationWithCustomLabel"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(1);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={20} />
    </div>;
}`,...i.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(7);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={20} />
    </div>;
}`,...P.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(17);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={20} />
    </div>;
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(4);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={20} />
    </div>;
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(1);
  const [elementsPerPage, setElementsPerPage] = useState(10);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} withSelect maxPageCount={20} />
    </div>;
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(1);
  const [elementsPerPage, setElementsPerPage] = useState(20);
  return <Box flexDirection="column" gap="40px">
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} withSelect maxPageCount={15} itemsLabel="элементов" />

      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} mode="rows" maxPageCount={15} itemsLabel="строк" />

      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} withSelect maxPageCount={15} />
    </Box>;
}`,...c.parameters?.docs?.source}}};export{i as PaginationDefault,c as PaginationWithCustomLabel,P as PaginationWithGap,g as PaginationWithLeftGap,u as PaginationWithRightGap,m as PaginationWithSelect,ee as __namedExportsOrder,$ as default};
