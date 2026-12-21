import{j as e,r as t}from"./iframe-DMzmfBmD.js";import"./index-CWg8OXaq.js";import{A as C,F as E}from"./index-D6WZmDDh.js";import"./index-CDaGJhX0.js";import"./index-B13L-JH2.js";import{P as g}from"./index-Ca6A4HFY.js";import{g as w}from"./styles.module-G7Q0mNs_.js";import{a as A}from"./argsTypes-YVHmqm-S.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DvmhlH5D.js";import"./index-0gVB2CBS.js";import"./index-CMLdJWw6.js";import"./24-fZFe7wL9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-GK4GKYsg.js";import"./16-DttoiQsz.js";import"./16-BoqGXjrI.js";import"./24-C0pWZ3Cr.js";import"./24-Du2k0xnt.js";import"./24-CXIuhsCJ.js";import"./32-DNeYAScK.js";import"./32-BJPlPD2m.js";const R=n=>e.jsx("div",{className:w.wrapper,children:e.jsx(n,{})}),Y={title:"Components/PdfPreview/Stories",component:g,decorators:[R],argTypes:A},r=n=>{const[i,o]=t.useState(null),[f,c]=t.useState(""),[F,s]=t.useState(!1),[l,d]=t.useState(""),a=t.useRef(null),P=()=>{a.current?.click()},h=y=>{const u=y.target.files?.[0];if(u)if(u.type==="application/pdf"){s(!0),c(u.name);const p=new FileReader;p.onload=D=>{const m=D?.target?.result;if(m){const B=new Blob([m],{type:"application/pdf"});o(B)}s(!1)},p.onerror=()=>{d("Ошибка при чтении файла"),s(!1)},p.readAsArrayBuffer(u)}else o(null),d("Пожалуйста, выберите PDF-файл")},v=()=>{o(null),c(""),d(""),a.current&&(a.current.value="")};return e.jsxs(e.Fragment,{children:[e.jsx(C,{children:e.jsx(E,{label:f||"Нажмите, чтобы выбрать PDF",description:f?"Файл успешно выбран":l||"Файл ещё не выбран",addFile:!i,addFileOnClick:P,removed:!!i,removedOnClick:v})}),e.jsx("input",{ref:a,type:"file",accept:"application/pdf",style:{display:"none"},onChange:h}),e.jsx("div",{style:{marginTop:24},children:e.jsx(g,{...n,data:i,loading:F,errorMessage:l||n.errorMessage})})]})};r.storyName="Просмотр PDF · PdfPreview";r.args={errorMessage:"Ошибка предпросмотра PDF"};const Z=["PdfPreviewWithAttachFiles"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: TPdfPreviewProps): JSX.Element => {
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
}`,...r.parameters?.docs?.source}}};export{r as PdfPreviewWithAttachFiles,Z as __namedExportsOrder,Y as default};
