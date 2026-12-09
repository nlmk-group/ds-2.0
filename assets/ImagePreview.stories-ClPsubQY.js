import{j as r,ad as T}from"./icons-Bxu0fHTk.js";import{r as S}from"./iframe-CnslZqWi.js";import{I as P,a as j}from"./index-BIKLg1Q_.js";import{B as k}from"./index-BdhlgwVE.js";import{B as N}from"./index-C8Dxwlvb.js";import{a as E}from"./argsTypes-CY--wepH.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-DWNCB1kg.js";import"./index-Bm-2dDh0.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CjsGZ7pW.js";import"./index-nAHBpyLT.js";const m=(e,t)=>!e.length||t<=0?[]:Array.from({length:t},(d,i)=>{const a=e[i%e.length],o=i+1,n=a.titlePrefix??"Этап",c=a.descriptionPrefix??"Название фото",{titlePrefix:p,descriptionPrefix:M,...b}=a;return{...b,id:o,title:`${n} ${o}`,description:`${c} ${o}`}}),D="ImagePreview-stories-module__wrapper___zLVqq",X="ImagePreview-stories-module__container___XKFWs",x={wrapper:D,container:X,"hide-sidebar":"ImagePreview-stories-module__hide-sidebar___7Wivy"},y="img/image_picture_mock.jpg",_="img/image_workers.jpg",C="img/avatar_mock.png",B=e=>r.jsx(k,{className:x.wrapper,justifyContent:"center",children:r.jsx("div",{className:x.container,children:r.jsx(e,{})})}),s=[{previewSrc:y,fullSrc:y,downloadName:"photo.jpg",alt:"Mock photo",titlePrefix:"Этап",descriptionPrefix:"Название фото",previewTitle:"Фотография"},{previewSrc:_,fullSrc:_,downloadName:"photo.jpg",alt:"Mock photo",titlePrefix:"Этап",descriptionPrefix:"Горячекатаный прокат НЛМК является основой для всех дальнейших переделов, и его качество гарантируется тщательно отработанной технологией производства. Основные потребительские достоинства горячекатаной стали заложены в структуре металла и на 60% зависят от поступающего полуфабриката — слябов НЛМК, которые закладывают химический состав, чистоту металла и качество поверхности."},{previewSrc:C,fullSrc:C,downloadName:"photo.png",alt:"Mock photo",titlePrefix:"Этап",descriptionPrefix:"Название фото",previewTitle:"Горячекатаный прокат широко востребован при строительстве нефтегазопроводов"}],Q={title:"Components/ImagePreview/Stories",component:P,decorators:[B],argTypes:E},l=e=>r.jsx(P,{...e});l.storyName="Просмотр изображений · ImagePreview";l.args={items:m(s,15),previewImgSize:180};const g=e=>{const t=e.items?.[1]?.id,[d,i]=S.useState(()=>t==null?{}:{[String(t)]:!0}),a=({item:o,checked:n})=>{const c=String(o.id);i(p=>({...p,[c]:n}))};return r.jsx(P,{...e,checkedMap:d,handleCheckbox:a})};g.storyName="ImagePreview c чекбоксом";g.args={items:m(s,5),previewImgSize:180};const u=e=>r.jsx(P,{...e});u.storyName="ImagePreview c длинным заголовком и описанием";u.args={items:m([{...s[0],previewTitle:"Горячекатаный прокат НЛМК",titlePrefix:"Горячекатаный прокат НЛМК является основой для всех дальнейших переделов, и его качество гарантируется тщательно отработанной технологией производства. Основные потребительские достоинства горячекатаной стали заложены в структуре металла и на 60% зависят от поступающего полуфабриката — слябов НЛМК, которые закладывают химический состав, чистоту металла и качество поверхности.",descriptionPrefix:"За четким соблюдением необходимых параметров следят томографические и рентгеновские системы: каждая марка стали охлаждается с определенной скоростью и до нужного и заранее установленного для нее предела температуры, обретая свои главные потребительские свойства: прочность, штампуемость, пластичность и потенциал получения специальных магнитных свойств."},{...s[1],previewTitle:"За четким соблюдением необходимых параметров следят томографические и рентгеновские системы"}],2),previewImgSize:180};const v=e=>{const t=e.items?.[0]?.id,[d,i]=S.useState(()=>t==null?{}:{[String(t)]:!0}),a=({item:o,checked:n})=>{const c=String(o.id);i(p=>({...p,[c]:n}))};return r.jsx(k,{p:24,background:"var(--steel-20)",borderRadius:8,children:r.jsx(P,{...e,checkedMap:d,handleCheckbox:a})})};v.storyName="ImagePreview без изображения";v.args={items:m([{previewSrc:"",fullSrc:"",previewTitle:"name-1.file",titlePrefix:"Файл",descriptionPrefix:"Неграфический файл"},{previewSrc:"",fullSrc:"",previewTitle:"name-2.file",titlePrefix:"Файл",descriptionPrefix:"Неграфический файл"},{previewSrc:"",fullSrc:"",PlaceholderSvgIcon:r.jsx(T,{}),previewTitle:"name-3.docx",titlePrefix:"Файл",descriptionPrefix:"Неграфический файл"},s[0],s[1]],5),previewImgSize:180};const f=({items:e,activeIndex:t=0,showDownloadButton:d=!0,classNameModal:i,portalContainerId:a,zoomDisabled:o})=>{const[n,c]=S.useState(!1),[p,M]=S.useState(t);return r.jsxs(k,{p:24,children:[!n&&r.jsx(N,{onClick:()=>c(!0),variant:"primary",children:"Открыть модальное окно"}),n&&r.jsx(j,{items:e,activeIndex:p,setActiveIndex:M,onClose:()=>c(!1),showDownloadButton:d,classNameModal:i,portalContainerId:a,zoomDisabled:o})]})},w=()=>r.jsx(f,{items:m(s,5)});w.storyName="ImagePreviewModal по умолчанию";const I=()=>r.jsx(f,{items:m(s,3),zoomDisabled:!0});I.storyName="ImagePreviewModal без зума";const h=()=>r.jsx(f,{items:m([s[0]],1),showDownloadButton:!1,classNameModal:x["hide-sidebar"]});h.storyName="ImagePreviewModal с одной картинкой без кнопки для загрузки изображения";const U=["ImagePreviewDefault","ImagePreviewCheckbox","ImagePreviewLongTitle","ImagePreviewNoPreviewSrc","ImagePreviewModalDefault","ImagePreviewModalZoomDisabled","ImagePreviewModalSingle"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(argTypes: IImagePreviewProps): JSX.Element => {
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
  return <Box p={24} background="var(--steel-20)" borderRadius={8}>
      <ImagePreview {...argTypes} checkedMap={checkedMap} handleCheckbox={handleCheckbox} />
    </Box>;
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <ModalStory items={makeItems(MOCK_ITEMS, 5)} />;
}`,...w.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <ModalStory items={makeItems(MOCK_ITEMS, 3)} zoomDisabled />;
}`,...I.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  return <ModalStory items={makeItems([MOCK_ITEMS[0]], 1)} showDownloadButton={false} classNameModal={styles['hide-sidebar']} />;
}`,...h.parameters?.docs?.source}}};export{g as ImagePreviewCheckbox,l as ImagePreviewDefault,u as ImagePreviewLongTitle,w as ImagePreviewModalDefault,h as ImagePreviewModalSingle,I as ImagePreviewModalZoomDisabled,v as ImagePreviewNoPreviewSrc,U as __namedExportsOrder,Q as default};
