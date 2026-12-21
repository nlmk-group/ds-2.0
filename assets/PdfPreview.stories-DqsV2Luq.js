import{j as e,r as n}from"./iframe-BYykZ_dh.js";import{A as C,F as E}from"./index-B0HKAlYB.js";import{P as g}from"./index-CGuFLVBo.js";import{g as w}from"./styles.module-G7Q0mNs_.js";import{a as A}from"./argsTypes-YVHmqm-S.js";import"./preload-helper-PPVm8Dsz.js";import"./24-Qf9WEe-N.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./24-TsloLP8h.js";import"./24-DkImFE20.js";import"./32-ESZ_w7ac.js";import"./32-8k6aQwmw.js";import"./index-jd3Bo4kP.js";import"./index-C_40xzGa.js";import"./index-O0xc8eV4.js";import"./Button.module-WIfoePBn.js";import"./index-Dv27tii8.js";import"./index-DIdCXCGA.js";import"./16-BTS0aNVV.js";import"./16-SxOONT20.js";const R=t=>e.jsx("div",{className:w.wrapper,children:e.jsx(t,{})}),Q={title:"Components/PdfPreview/Stories",component:g,decorators:[R],argTypes:A},r=t=>{const[s,i]=n.useState(null),[f,c]=n.useState(""),[F,o]=n.useState(!1),[l,d]=n.useState(""),a=n.useRef(null),P=()=>{a.current?.click()},h=y=>{const u=y.target.files?.[0];if(u)if(u.type==="application/pdf"){o(!0),c(u.name);const p=new FileReader;p.onload=D=>{const m=D?.target?.result;if(m){const B=new Blob([m],{type:"application/pdf"});i(B)}o(!1)},p.onerror=()=>{d("Ошибка при чтении файла"),o(!1)},p.readAsArrayBuffer(u)}else i(null),d("Пожалуйста, выберите PDF-файл")},v=()=>{i(null),c(""),d(""),a.current&&(a.current.value="")};return e.jsxs(e.Fragment,{children:[e.jsx(C,{children:e.jsx(E,{label:f||"Нажмите, чтобы выбрать PDF",description:f?"Файл успешно выбран":l||"Файл ещё не выбран",addFile:!s,addFileOnClick:P,removed:!!s,removedOnClick:v})}),e.jsx("input",{ref:a,type:"file",accept:"application/pdf",style:{display:"none"},onChange:h}),e.jsx("div",{style:{marginTop:24},children:e.jsx(g,{...t,data:s,loading:F,errorMessage:l||t.errorMessage})})]})};r.storyName="Просмотр PDF · PdfPreview";r.args={errorMessage:"Ошибка предпросмотра PDF"};const U=["PdfPreviewWithAttachFiles"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: TPdfPreviewProps): JSX.Element => {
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
}`,...r.parameters?.docs?.source}}};export{r as PdfPreviewWithAttachFiles,U as __namedExportsOrder,Q as default};
