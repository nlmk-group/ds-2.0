import{j as r,r as S}from"./iframe-CPNYF8eR.js";import{I as P,a as T}from"./index-sHejGIbP.js";import{B as k}from"./index-BjA9QVhH.js";import{B as j}from"./index-BhIy2PRV.js";import{a as N}from"./argsTypes-CY--wepH.js";import{D as E}from"./index-B1vuFiZr.js";import"./preload-helper-PPVm8Dsz.js";import"./24-BBW2MCHg.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-BJQM5OjX.js";import"./index-DPmL5Bl9.js";import"./index-3KpsSriq.js";import"./index-BRPr2GUN.js";import"./generateUUID-M57HTP56.js";import"./32-ClQ4j-Xc.js";import"./24-DaVgx-WW.js";import"./index-D3_IJEjR.js";import"./16-DLjOFB-G.js";import"./index-BLeeFkzK.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";const m=(e,t)=>!e.length||t<=0?[]:Array.from({length:t},(p,s)=>{const o=e[s%e.length],i=s+1,n=o.titlePrefix??"Этап",c=o.descriptionPrefix??"Название фото",{titlePrefix:d,descriptionPrefix:M,...b}=o;return{...b,id:i,title:`${n} ${i}`,description:`${c} ${i}`}}),D="ImagePreview-stories-module__wrapper___zLVqq",X="ImagePreview-stories-module__container___XKFWs",x={wrapper:D,container:X,"hide-sidebar":"ImagePreview-stories-module__hide-sidebar___7Wivy"},y="img/image_picture_mock.jpg",_="img/image_workers.jpg",C="img/avatar_mock.png",B=e=>r.jsx(k,{className:x.wrapper,justifyContent:"center",children:r.jsx("div",{className:x.container,children:r.jsx(e,{})})}),a=[{previewSrc:y,fullSrc:y,downloadName:"photo.jpg",alt:"Mock photo",titlePrefix:"Этап",descriptionPrefix:"Название фото",previewTitle:"Фотография"},{previewSrc:_,fullSrc:_,downloadName:"photo.jpg",alt:"Mock photo",titlePrefix:"Этап",descriptionPrefix:"Горячекатаный прокат НЛМК является основой для всех дальнейших переделов, и его качество гарантируется тщательно отработанной технологией производства. Основные потребительские достоинства горячекатаной стали заложены в структуре металла и на 60% зависят от поступающего полуфабриката — слябов НЛМК, которые закладывают химический состав, чистоту металла и качество поверхности."},{previewSrc:C,fullSrc:C,downloadName:"photo.png",alt:"Mock photo",titlePrefix:"Этап",descriptionPrefix:"Название фото",previewTitle:"Горячекатаный прокат широко востребован при строительстве нефтегазопроводов"}],Se={title:"Components/ImagePreview/Stories",component:P,decorators:[B],argTypes:N},l=e=>r.jsx(P,{...e});l.storyName="Просмотр изображений · ImagePreview";l.args={items:m(a,15),previewImgSize:180};const g=e=>{const t=e.items?.[1]?.id,[p,s]=S.useState(()=>t==null?{}:{[String(t)]:!0}),o=({item:i,checked:n})=>{const c=String(i.id);s(d=>({...d,[c]:n}))};return r.jsx(P,{...e,checkedMap:p,handleCheckbox:o})};g.storyName="ImagePreview c чекбоксом";g.args={items:m(a,5),previewImgSize:180};const u=e=>r.jsx(P,{...e});u.storyName="ImagePreview c длинным заголовком и описанием";u.args={items:m([{...a[0],previewTitle:"Горячекатаный прокат НЛМК",titlePrefix:"Горячекатаный прокат НЛМК является основой для всех дальнейших переделов, и его качество гарантируется тщательно отработанной технологией производства. Основные потребительские достоинства горячекатаной стали заложены в структуре металла и на 60% зависят от поступающего полуфабриката — слябов НЛМК, которые закладывают химический состав, чистоту металла и качество поверхности.",descriptionPrefix:"За четким соблюдением необходимых параметров следят томографические и рентгеновские системы: каждая марка стали охлаждается с определенной скоростью и до нужного и заранее установленного для нее предела температуры, обретая свои главные потребительские свойства: прочность, штампуемость, пластичность и потенциал получения специальных магнитных свойств."},{...a[1],previewTitle:"За четким соблюдением необходимых параметров следят томографические и рентгеновские системы"}],2),previewImgSize:180};const v=e=>{const t=e.items?.[0]?.id,[p,s]=S.useState(()=>t==null?{}:{[String(t)]:!0}),o=({item:i,checked:n})=>{const c=String(i.id);s(d=>({...d,[c]:n}))};return r.jsx(k,{p:24,background:"var(--steel-10)",borderRadius:8,children:r.jsx(P,{...e,checkedMap:p,handleCheckbox:o})})};v.storyName="ImagePreview без изображения";v.args={items:m([{previewSrc:"",fullSrc:"",previewTitle:"name-1.file",titlePrefix:"Файл",descriptionPrefix:"Неграфический файл"},{previewSrc:"",fullSrc:"",previewTitle:"name-2.file",titlePrefix:"Файл",descriptionPrefix:"Неграфический файл"},{previewSrc:"",fullSrc:"",PlaceholderSvgIcon:r.jsx(E,{}),previewTitle:"name-3.docx",titlePrefix:"Файл",descriptionPrefix:"Неграфический файл"},a[0],a[1]],5),previewImgSize:180};const f=({items:e,activeIndex:t=0,showDownloadButton:p=!0,classNameModal:s,portalContainerId:o,zoomDisabled:i})=>{const[n,c]=S.useState(!1),[d,M]=S.useState(t);return r.jsxs(k,{p:24,children:[!n&&r.jsx(j,{onClick:()=>c(!0),variant:"primary",children:"Открыть модальное окно"}),n&&r.jsx(T,{items:e,activeIndex:d,setActiveIndex:M,onClose:()=>c(!1),showDownloadButton:p,classNameModal:s,portalContainerId:o,zoomDisabled:i})]})},w=()=>r.jsx(f,{items:m(a,5)});w.storyName="ImagePreviewModal по умолчанию";const I=()=>r.jsx(f,{items:m(a,3),zoomDisabled:!0});I.storyName="ImagePreviewModal без зума";const h=()=>r.jsx(f,{items:m([a[0]],1),showDownloadButton:!1,classNameModal:x["hide-sidebar"]});h.storyName="ImagePreviewModal с одной картинкой без кнопки для загрузки изображения";const xe=["ImagePreviewDefault","ImagePreviewCheckbox","ImagePreviewLongTitle","ImagePreviewNoPreviewSrc","ImagePreviewModalDefault","ImagePreviewModalZoomDisabled","ImagePreviewModalSingle"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(argTypes: IImagePreviewProps): JSX.Element => {
  return <ImagePreview {...argTypes} />;
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(argTypes: IImagePreviewProps): JSX.Element => {
  const secondId = argTypes.items?.[1]?.id;
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => secondId == null ? {} : {
    [String(secondId)]: true
  });
  const handleCheckbox = ({
    item,
    checked
  }: {
    item: IImageItem;
    checked: boolean;
  }) => {
    const key = String(item.id);
    setCheckedMap(prev => ({
      ...prev,
      [key]: checked
    }));
  };
  return <ImagePreview {...argTypes} checkedMap={checkedMap} handleCheckbox={handleCheckbox} />;
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(argTypes: IImagePreviewProps): JSX.Element => {
  return <ImagePreview {...argTypes} />;
}`,...u.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(argTypes: IImagePreviewProps): JSX.Element => {
  const alreadyChecked = argTypes.items?.[0]?.id;
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => alreadyChecked == null ? {} : {
    [String(alreadyChecked)]: true
  });
  const handleCheckbox = ({
    item,
    checked
  }: {
    item: IImageItem;
    checked: boolean;
  }) => {
    const key = String(item.id);
    setCheckedMap(prev => ({
      ...prev,
      [key]: checked
    }));
  };
  return <Box p={24} background="var(--steel-10)" borderRadius={8}>
      <ImagePreview {...argTypes} checkedMap={checkedMap} handleCheckbox={handleCheckbox} />
    </Box>;
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <ModalStory items={makeItems(MOCK_ITEMS, 5)} />;
}`,...w.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <ModalStory items={makeItems(MOCK_ITEMS, 3)} zoomDisabled />;
}`,...I.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <ModalStory items={makeItems([MOCK_ITEMS[0]], 1)} showDownloadButton={false} classNameModal={styles['hide-sidebar']} />;
}`,...h.parameters?.docs?.source}}};export{g as ImagePreviewCheckbox,l as ImagePreviewDefault,u as ImagePreviewLongTitle,w as ImagePreviewModalDefault,h as ImagePreviewModalSingle,I as ImagePreviewModalZoomDisabled,v as ImagePreviewNoPreviewSrc,xe as __namedExportsOrder,Se as default};
