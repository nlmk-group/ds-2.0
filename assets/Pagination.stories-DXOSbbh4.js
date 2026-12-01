import{j as e,r as s}from"./iframe-CnbExXEm.js";import{B as l}from"./index-Wc9x1H7S.js";import{P as n,s as d}from"./index-qahXRtG0.js";import{a as x}from"./argsTypes-7lBtM7Ef.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BJlOFzpm.js";import"./index-CwzBj-RV.js";import"./index-Da0eRnPl.js";import"./index-DcjALOaf.js";import"./index-CQyrKO20.js";import"./24-BRC24ipo.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-dnsaLNjv.js";import"./index-C55tzSSw.js";import"./colorsMapping-C6bFIk14.js";import"./index-u_CVoPMy.js";import"./index-CxZGDFdS.js";import"./32-DCboeng7.js";import"./32-Ipn7NBrD.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-CHRYvrBC.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DrOVZrx8.js";import"./24-DW7L_wZT.js";import"./24-DtjA_3aY.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-V08JSANy.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";import"./index-CxLVTAYE.js";import"./useFloatingReferenceSync-e2RDMWsI.js";import"./index-BVk-n30J.js";import"./types-TdnjS80C.js";import"./index-CjUZ4Uuo.js";import"./index-pJ9yYn0-.js";import"./floating-ui.react-Ghpctf6x.js";import"./generateUUID-M57HTP56.js";const C=t=>e.jsx("div",{className:d.wrapper,children:e.jsx(t,{})}),pe={title:"Components/Pagination/Stories",component:n,argTypes:x,decorators:[C]},i=t=>{const[r,a]=s.useState(1);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};i.storyName="Разбивка на страницы · Pagination";const P=t=>{const[r,a]=s.useState(7);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};P.storyName="Pagination с разрывами";const m=t=>{const[r,a]=s.useState(17);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};m.storyName="Pagination с левым разрывом";const g=t=>{const[r,a]=s.useState(4);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,maxPageCount:20})})};g.storyName="Pagination с правым разрывом";const u=t=>{const[r,a]=s.useState(1),[o,c]=s.useState(10);return e.jsx("div",{style:{width:"min(800px, 100%)"},children:e.jsx(n,{...t,currentPage:r,setCurrentPage:a,elementsPerPage:o,setElementsPerPage:c,withSelect:!0,maxPageCount:20})})};u.storyName="Pagination с возможностью выбора количества записей на странице";const p=()=>{const[t,r]=s.useState(1),[a,o]=s.useState(20);return e.jsxs(l,{flexDirection:"column",gap:"40px",children:[e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,withSelect:!0,maxPageCount:15,itemsLabel:"элементов"}),e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,mode:"rows",maxPageCount:15,itemsLabel:"строк"}),e.jsx(n,{currentPage:t,setCurrentPage:r,elementsPerPage:a,setElementsPerPage:o,withSelect:!0,maxPageCount:15})]})};p.storyName="Pagination с настраиваемым текстом в селекте";const ce=["PaginationDefault","PaginationWithGap","PaginationWithLeftGap","PaginationWithRightGap","PaginationWithSelect","PaginationWithCustomLabel"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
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
}`,...P.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(17);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={20} />
    </div>;
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(4);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} maxPageCount={20} />
    </div>;
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(argsTypes: IPaginationProps): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(1);
  const [elementsPerPage, setElementsPerPage] = useState(10);
  return <div style={{
    width: 'min(800px, 100%)'
  }}>
      <Pagination {...argsTypes} currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} withSelect maxPageCount={20} />
    </div>;
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [currentPage, setCurrentPage] = useState(1);
  const [elementsPerPage, setElementsPerPage] = useState(20);
  return <Box flexDirection="column" gap="40px">
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} withSelect maxPageCount={15} itemsLabel="элементов" />

      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} mode="rows" maxPageCount={15} itemsLabel="строк" />

      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} elementsPerPage={elementsPerPage} setElementsPerPage={setElementsPerPage} withSelect maxPageCount={15} />
    </Box>;
}`,...p.parameters?.docs?.source}}};export{i as PaginationDefault,p as PaginationWithCustomLabel,P as PaginationWithGap,m as PaginationWithLeftGap,g as PaginationWithRightGap,u as PaginationWithSelect,ce as __namedExportsOrder,pe as default};
