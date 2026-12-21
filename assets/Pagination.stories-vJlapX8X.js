import{j as e,r as s}from"./iframe-C6o54-al.js";import"./index-OXxp8_ry.js";import{B as l}from"./index-9JwVWYRz.js";import"./index-xOuBM5Az.js";import"./index-CnITh6yk.js";import{P as n,s as d}from"./index-BacgVOuj.js";import{a as x}from"./argsTypes-7lBtM7Ef.js";import"./preload-helper-PPVm8Dsz.js";import"./index-hzsFB6kn.js";import"./index-CzrJcCSQ.js";import"./index-D-D7MA8s.js";import"./24-DB6-uRTb.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./16-B1OYCewz.js";import"./16-CT-w_CHf.js";import"./index-BsLWk2iV.js";import"./colorsMapping-C6bFIk14.js";import"./index-BI1ENgKQ.js";import"./16-DyUL4nqM.js";import"./StaticIcon-Ds7VZhwf.js";import"./IconFrame-BT7I6uF1.js";import"./index-CF-xAI9A.js";import"./usePresentation-D-mYFdop.js";import"./24-zMbqLTFQ.js";import"./useDialogFocus-RBb4cGNm.js";import"./floating-ui.react-Duh4uDW1.js";import"./useSwipeToClose-D9nqRhrc.js";import"./useFloatingReferenceSync-C-7eT-Q1.js";import"./16-CnG8iP8-.js";import"./generateUUID-M57HTP56.js";const C=t=>e.jsx("div",{className:d.wrapper,children:e.jsx(t,{})}),U={title:"Components/Pagination/Stories",component:n,argTypes:x,decorators:[C]},i=t=>{const[r,a]=s.useState(1);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};i.storyName="Разбивка на страницы · Pagination";const P=t=>{const[r,a]=s.useState(7);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};P.storyName="Pagination с разрывами";const g=t=>{const[r,a]=s.useState(17);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};g.storyName="Pagination с левым разрывом";const u=t=>{const[r,a]=s.useState(4);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};u.storyName="Pagination с правым разрывом";const m=t=>{const[r,a]=s.useState(1),[o,p]=s.useState(10);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,elementsPerPage:o,setElementsPerPage:p,withSelect:!0,maxPageCount:20})})};m.storyName="Pagination с возможностью выбора количества записей на странице";const c=()=>{const[t,r]=s.useState(1),[a,o]=s.useState(20);return e.jsxs(l,{flexDirection:"column",gap:"40px",children:[e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,withSelect:!0,maxPageCount:15,itemsLabel:"элементов"}),e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,mode:"rows",maxPageCount:15,itemsLabel:"строк"}),e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,withSelect:!0,maxPageCount:15})]})};c.storyName="Pagination с настраиваемым текстом в селекте";const V=["PaginationDefault","PaginationWithGap","PaginationWithLeftGap","PaginationWithRightGap","PaginationWithSelect","PaginationWithCustomLabel"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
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
}`,...c.parameters?.docs?.source}}};export{i as PaginationDefault,c as PaginationWithCustomLabel,P as PaginationWithGap,g as PaginationWithLeftGap,u as PaginationWithRightGap,m as PaginationWithSelect,V as __namedExportsOrder,U as default};
