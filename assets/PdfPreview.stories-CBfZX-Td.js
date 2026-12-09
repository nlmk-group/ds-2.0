import{j as e}from"./icons-Bxu0fHTk.js";import{r}from"./iframe-CnslZqWi.js";import{A as C,F as E}from"./index-IQUMG-jq.js";import{P as g}from"./index-JJ8T7kK5.js";import{g as w}from"./styles.module-G7Q0mNs_.js";import{a as A}from"./argsTypes-YVHmqm-S.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CjsGZ7pW.js";const R=t=>e.jsx("div",{className:w.wrapper,children:e.jsx(t,{})}),_={title:"Components/PdfPreview/Stories",component:g,decorators:[R],argTypes:A},n=t=>{const[s,l]=r.useState(null),[c,p]=r.useState(""),[F,i]=r.useState(!1),[o,d]=r.useState(""),a=r.useRef(null),P=()=>{a.current?.click()},h=y=>{const u=y.target.files?.[0];if(u)if(u.type==="application/pdf"){i(!0),p(u.name);const f=new FileReader;f.onload=D=>{const m=D?.target?.result;if(m){const B=new Blob([m],{type:"application/pdf"});l(B)}i(!1)},f.onerror=()=>{d("Ошибка при чтении файла"),i(!1)},f.readAsArrayBuffer(u)}else l(null),d("Пожалуйста, выберите PDF-файл")},v=()=>{l(null),p(""),d(""),a.current&&(a.current.value="")};return e.jsxs(e.Fragment,{children:[e.jsx(C,{children:e.jsx(E,{label:c||"Нажмите, чтобы выбрать PDF",description:c?"Файл успешно выбран":o||"Файл ещё не выбран",addFile:!s,addFileOnClick:P,removed:!!s,removedOnClick:v})}),e.jsx("input",{ref:a,type:"file",accept:"application/pdf",style:{display:"none"},onChange:h}),e.jsx("div",{style:{marginTop:24},children:e.jsx(g,{...t,data:s,loading:F,errorMessage:o||t.errorMessage})})]})};n.storyName="Просмотр PDF · PdfPreview";n.args={errorMessage:"Ошибка предпросмотра PDF"};const H=["PdfPreviewWithAttachFiles"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: TPdfPreviewProps): JSX.Element => {
  const [pdfData, setPdfData] = useState<Blob | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const handleAddFileClick = () => {
    inputRef.current?.click();
  };
  const handleFileChange = (evt: ChangeEvent<HTMLInputElement>) => {
    const file = evt.target.files?.[0];
    if (!file) return;
    if (file.type === 'application/pdf') {
      setLoading(true);
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = e => {
        const arrayBuffer = e?.target?.result;
        if (arrayBuffer) {
          const blob = new Blob([arrayBuffer], {
            type: 'application/pdf'
          });
          setPdfData(blob);
        }
        setLoading(false);
      };
      reader.onerror = () => {
        setError('Ошибка при чтении файла');
        setLoading(false);
      };
      reader.readAsArrayBuffer(file);
    } else {
      setPdfData(null);
      setError('Пожалуйста, выберите PDF-файл');
    }
  };
  const handleRemoveFile = () => {
    setPdfData(null);
    setFileName('');
    setError('');
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };
  return <>
      <AttachFiles>
        <File label={fileName || 'Нажмите, чтобы выбрать PDF'} description={fileName ? 'Файл успешно выбран' : error ? error : 'Файл ещё не выбран'} addFile={!pdfData} addFileOnClick={handleAddFileClick} removed={Boolean(pdfData)} removedOnClick={handleRemoveFile} />
      </AttachFiles>

      <input ref={inputRef} type="file" accept="application/pdf" style={{
      display: 'none'
    }} onChange={handleFileChange} />

      <div style={{
      marginTop: 24
    }}>
        <PdfPreview {...args} data={pdfData} loading={loading} errorMessage={error || args.errorMessage} />
      </div>
    </>;
}`,...n.parameters?.docs?.source}}};export{n as PdfPreviewWithAttachFiles,H as __namedExportsOrder,_ as default};
