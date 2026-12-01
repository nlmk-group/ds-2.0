import{j as e,r}from"./iframe-CabGkCS_.js";import{A as C,F as E}from"./index-DmlP0Oj1.js";import{P as g}from"./index-DPawrLW8.js";import{g as w}from"./styles.module-G7Q0mNs_.js";import{a as A}from"./argsTypes-YVHmqm-S.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cy26E_gj.js";import"./index-CxsAFT6-.js";import"./index-BAQWJ3Cp.js";import"./index-D-man3ZE.js";import"./index-CQOrrZZj.js";import"./16-QG_p3_SC.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-CAMujjTz.js";import"./24-DlVSfyU9.js";const R=t=>e.jsx("div",{className:w.wrapper,children:e.jsx(t,{})}),X={title:"Components/PdfPreview/Stories",component:g,decorators:[R],argTypes:A},n=t=>{const[s,i]=r.useState(null),[p,c]=r.useState(""),[F,o]=r.useState(!1),[l,d]=r.useState(""),a=r.useRef(null),P=()=>{a.current?.click()},h=y=>{const u=y.target.files?.[0];if(u)if(u.type==="application/pdf"){o(!0),c(u.name);const f=new FileReader;f.onload=D=>{const m=D?.target?.result;if(m){const B=new Blob([m],{type:"application/pdf"});i(B)}o(!1)},f.onerror=()=>{d("Ошибка при чтении файла"),o(!1)},f.readAsArrayBuffer(u)}else i(null),d("Пожалуйста, выберите PDF-файл")},v=()=>{i(null),c(""),d(""),a.current&&(a.current.value="")};return e.jsxs(e.Fragment,{children:[e.jsx(C,{children:e.jsx(E,{label:p||"Нажмите, чтобы выбрать PDF",description:p?"Файл успешно выбран":l||"Файл ещё не выбран",addFile:!s,addFileOnClick:P,removed:!!s,removedOnClick:v})}),e.jsx("input",{ref:a,type:"file",accept:"application/pdf",style:{display:"none"},onChange:h}),e.jsx("div",{style:{marginTop:24},children:e.jsx(g,{...t,data:s,loading:F,errorMessage:l||t.errorMessage})})]})};n.storyName="Просмотр PDF · PdfPreview";n.args={errorMessage:"Ошибка предпросмотра PDF"};const q=["PdfPreviewWithAttachFiles"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: TPdfPreviewProps): JSX.Element => {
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
}`,...n.parameters?.docs?.source}}};export{n as PdfPreviewWithAttachFiles,q as __namedExportsOrder,X as default};
