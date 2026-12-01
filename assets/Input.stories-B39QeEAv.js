import{j as e,r as s}from"./iframe-CnbExXEm.js";import{c as k}from"./colorsMapping-C6bFIk14.js";import{B as x}from"./index-Wc9x1H7S.js";import{B as _}from"./index-BJlOFzpm.js";import{I as l}from"./index-u_CVoPMy.js";import{T as W}from"./index-Ddfqw5XZ.js";import{F,G as N}from"./index-CxZGDFdS.js";import{a as J,I as R}from"./24-DrOVZrx8.js";import{a as P}from"./argsTypes-D8seqxwW.js";import{I as A}from"./24-DtjA_3aY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CwzBj-RV.js";import"./index-Da0eRnPl.js";import"./index-DcjALOaf.js";import"./index-CxLVTAYE.js";import"./index-CibKnx1v.js";import"./generateUUID-M57HTP56.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-DCboeng7.js";import"./32-Ipn7NBrD.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-CHRYvrBC.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DW7L_wZT.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-V08JSANy.js";import"./24-BRC24ipo.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";const X="Input-module__wrapper___QF0gL",B={wrapper:X,"helper-text-wrapper":"Input-module__helper-text-wrapper___esfFQ","column-wrapper":"Input-module__column-wrapper___qVKVw"},L=()=>e.jsxs("div",{className:B["helper-text-wrapper"],children:[e.jsx(F,{}),e.jsx("div",{children:"Etiam ultricies non odio eu interdum"})]}),z=()=>e.jsxs("div",{className:B["helper-text-wrapper"],children:[e.jsx(J,{}),e.jsx("div",{children:"Etiam ultricies non odio eu interdum"})]}),q=()=>e.jsxs("div",{className:B["helper-text-wrapper"],children:[e.jsx(N,{}),e.jsx("div",{children:"Etiam ultricies non odio eu interdum"})]}),K=()=>e.jsxs("div",{className:B["helper-text-wrapper"],children:[e.jsx(F,{}),e.jsx("div",{children:"Etiam ultricies non odio eu interdum"})]}),H=[{key:"material",label:"Материал",error:"Укажите материал"},{key:"address",label:"Адрес поставки",error:"Укажите адрес поставки"}];function Q(){const t=s.useId(),r=s.useRef(null),[n,i]=s.useState({material:"",address:""}),[c,m]=s.useState(0),[o,D]=s.useState(!1),w=c?H.filter(a=>!n[a.key].trim()):[];s.useEffect(()=>{c&&r.current?.focus()},[c]);function O(a){a.preventDefault(),m(u=>u+1),D(H.every(u=>n[u.key].trim()))}return e.jsx("form",{noValidate:!0,onSubmit:O,children:e.jsxs(x,{flexDirection:"column",gap:"12px",children:[w.length>0&&e.jsxs("div",{ref:r,tabIndex:-1,role:"group","aria-label":"Исправьте поля",children:[e.jsx("strong",{children:"Исправьте поля"}),e.jsx("ul",{children:w.map(a=>{const u=t+a.key;return e.jsx("li",{children:e.jsx("a",{href:"#"+u,onClick:V=>{V.preventDefault(),V.currentTarget.ownerDocument.getElementById(u)?.focus()},children:a.error})},u)})})]}),H.map(a=>{const u=w.includes(a);return e.jsx(l,{id:t+a.key,name:a.key,required:!0,multiline:a.key==="address",label:a.label,value:n[a.key],"aria-invalid":u,helperText:u?a.error:void 0,onChange:V=>{i({...n,[a.key]:V.target.value}),D(!1)}},a.key)}),e.jsx(_,{type:"submit",children:"Отправить заявку"}),o&&e.jsx("div",{role:"status",children:"Заявка отправлена"})]})})}const U=`import React, { FormEvent, useEffect, useId, useRef, useState } from 'react';

import { Box, Button, Input } from '@components/index';

const fields = [
  { key: 'material', label: 'Материал', error: 'Укажите материал' },
  { key: 'address', label: 'Адрес поставки', error: 'Укажите адрес поставки' }
] as const;

export default function FormValidationExample() {
  const prefix = useId();
  const summary = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState({ material: '', address: '' });
  const [attempt, setAttempt] = useState(0);
  const [sent, setSent] = useState(false);
  const invalid = attempt ? fields.filter(field => !values[field.key].trim()) : [];
  useEffect(() => {
    if (attempt) summary.current?.focus();
  }, [attempt]);

  function submit(event: FormEvent) {
    event.preventDefault();
    setAttempt(value => value + 1);
    setSent(fields.every(field => values[field.key].trim()));
  }

  return (
    <form noValidate onSubmit={submit}>
      <Box flexDirection="column" gap="12px">
        {invalid.length > 0 && (
          <div ref={summary} tabIndex={-1} role="group" aria-label="Исправьте поля">
            <strong>Исправьте поля</strong>
            <ul>
              {invalid.map(field => {
                const id = prefix + field.key;
                return (
                  <li key={id}>
                    <a
                      href={'#' + id}
                      onClick={event => {
                        event.preventDefault();
                        event.currentTarget.ownerDocument.getElementById(id)?.focus();
                      }}
                    >
                      {field.error}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {fields.map(field => {
          const error = invalid.includes(field);
          return (
            <Input
              key={field.key}
              id={prefix + field.key}
              name={field.key}
              required
              multiline={field.key === 'address'}
              label={field.label}
              value={values[field.key]}
              aria-invalid={error}
              helperText={error ? field.error : undefined}
              onChange={event => {
                setValues({ ...values, [field.key]: event.target.value });
                setSent(false);
              }}
            />
          );
        })}
        <Button type="submit">Отправить заявку</Button>
        {sent && <div role="status">Заявка отправлена</div>}
      </Box>
    </form>
  );
}
`,{expect:Y,fn:G}=__STORYBOOK_MODULE_TEST__,{userEvent:Z,waitFor:$,within:ee}=__STORYBOOK_MODULE_TEST__,d="Label",M="Helper text",te=t=>e.jsx("div",{className:B.wrapper,children:e.jsx(t,{})}),Je={title:"Components/Input/Stories",component:l,decorators:[te],argTypes:P},h=t=>{const[r,n]=s.useState(t.value||""),i=o=>{n(o.target.value),t.onChange?.(o)},c=o=>{console.log("event blur: ",o),t.onBlur?.(o)},m=()=>{n(""),t.onReset?.()};return s.useEffect(()=>{n(t.value||"")},[t.value]),e.jsx(l,{...t,value:r,label:t.label||d,onChange:i,onBlur:c,onReset:t.reset?m:void 0})};h.storyName="Поле ввода · Input";h.args={label:d,placeholder:"",value:"",reset:!1};const v=()=>{const t={[k.default]:e.jsx(L,{}),[k.error]:e.jsx(z,{}),[k.warning]:e.jsx(q,{}),[k.success]:e.jsx(K,{})};return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:Object.values(k).map(r=>e.jsx(l,{label:d,helperText:t[r],color:r},r))})};v.storyName="Input с лейблом, разным color и вспомогательным текстом в виде элемента";v.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const f=()=>e.jsx(l,{multiline:!0});f.storyName="Textarea по умолчанию";f.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const g=()=>e.jsxs("div",{className:B["column-wrapper"],children:[e.jsx(l,{multiline:!0,label:d,helperText:M}),e.jsx(l,{multiline:!0,label:d,helperText:e.jsx(L,{})})]});g.storyName="Textarea с лейблом и вспомогательным текстом";g.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const I=()=>e.jsx(l,{multiline:!0,label:d,resize:!0});I.storyName="Textarea со свойством ресайз";I.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const b=()=>e.jsx(l,{multiline:!0,label:d,helperText:M,disabled:!0});b.storyName="Textarea в состоянии disabled";b.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const y=()=>{const[t,r]=s.useState(!1),[n,i]=s.useState(""),c=o=>{i(o.target.value),r(!0)},m=()=>{i(""),r(!1)};return e.jsxs(e.Fragment,{children:[e.jsx(l,{label:"Label",value:n,colored:t,reset:!0,onChange:c,onReset:m}),e.jsx(_,{type:"button",style:{marginTop:"10px"},onClick:()=>r(!1),children:"Сохранить"})]})};y.storyName="Input с подсветкой";y.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const p=()=>{const[t,r]=s.useState(!1),[n,i]=s.useState("value"),c=o=>{i(o.target.value)},m=()=>i("");return e.jsxs(e.Fragment,{children:[e.jsx(l,{pseudo:t,value:n,label:d,reset:!0,onChange:c,onReset:m}),e.jsx(_,{type:"button",onClick:()=>r(!t),style:{marginTop:"10px"},children:"Переключить"})]})};p.args={onChange:G()};p.storyName="Переключение между Input и PseudoInput";p.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};p.play=async({args:t,canvasElement:r})=>{const n=ee(r);await Z.click(n.getByRole("button")),t.onChange(),await $(()=>Y(t.onChange).toHaveBeenCalled())};const E=()=>{const[t,r]=s.useState("");return e.jsx(l,{label:"Поиск",value:t,startIcon:e.jsx(R,{htmlColor:"var(--steel-70)"}),placeholder:"Введите запрос",onChange:n=>r(n.target.value)})};E.storyName="Input с иконкой слева";E.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const T=()=>{const[t,r]=s.useState("");return e.jsxs(x,{display:"flex",alignItems:"center",gap:8,width:"100%",maxWidth:320,children:[e.jsx(x,{display:"block",gap:0,st:{flex:1,minWidth:0},children:e.jsx(l,{label:"Email",value:t,placeholder:"steel@nlmk.com",onChange:n=>r(n.target.value)})}),e.jsx(x,{display:"flex",st:{lineHeight:0},children:e.jsx(W,{description:"Введите корпоративную почту",children:e.jsx(A,{htmlColor:"var(--steel-70)"})})})]})};T.storyName="Input с иконкой-подсказкой справа";T.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const S=()=>{const[t,r]=s.useState("");return e.jsxs(x,{display:"flex",alignItems:"flex-start",gap:8,width:"100%",maxWidth:320,children:[e.jsx(x,{display:"block",gap:0,st:{flex:1,minWidth:0},children:e.jsx(l,{multiline:!0,label:"Label",value:t,onChange:n=>r(n.target.value)})}),e.jsx(x,{display:"flex",st:{lineHeight:0},children:e.jsx(W,{description:"Подсказка к полю ввода",children:e.jsx(A,{htmlColor:"var(--steel-70)"})})})]})};S.storyName="Textarea с иконкой-подсказкой справа";S.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const C=()=>{const[t,r]=s.useState("Поисковый запрос");return e.jsx(l,{label:"Поиск",value:t,startIcon:e.jsx(R,{htmlColor:"var(--steel-70)"}),icon:e.jsx(R,{}),reset:!0,onChange:n=>r(n.target.value),onReset:()=>r("")})};C.storyName="Input со всеми иконками";C.parameters={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}};const j=()=>e.jsx(Q,{});j.storyName="Заявка со сводкой ошибок";j.parameters={docs:{source:{code:U.replace("'@components/index'","'@nlmk/ds-2.0'")}}};const Pe=["InputDefault","InputWithLabelHelperTextElement","InputMultilineDefault","InputMultilineWithLabelAndHelperText","InputMultilineResize","InputMultilineDisabled","InputWithColored","InputPseudoDefaultChecking","InputWithStartIcon","InputWithExternalHelpIcon","InputMultilineWithExternalHelpIcon","InputWithAllIcons","FormValidation"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: TInputProps): JSX.Element => {
  const [value, setValue] = useState(args.value || '');
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValue(e.target.value);
    args.onChange?.(e);
  };
  const handleBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    console.log('event blur: ', e);
    args.onBlur?.(e);
  };
  const handleReset = () => {
    setValue('');
    args.onReset?.();
  };
  useEffect(() => {
    setValue(args.value || '');
  }, [args.value]);
  return <Input {...args} value={value} label={args.label || labelText} onChange={handleChange} onBlur={handleBlur} onReset={args.reset ? handleReset : undefined} />;
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const messageHelper = {
    [customInputColors.default]: <DefaultHelper />,
    [customInputColors.error]: <ErrorHelper />,
    [customInputColors.warning]: <WarningHelper />,
    [customInputColors.success]: <SuccessHelper />
  };
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  }}>
      {Object.values(customInputColors).map((color: customInputColors) => <Input key={color} label={labelText} helperText={messageHelper[color]} color={color} />)}
    </div>;
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"(): JSX.Element => <Input multiline />",...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(): JSX.Element => <div className={styles['column-wrapper']}>
    <Input multiline label={labelText} helperText={helperText} />
    <Input multiline label={labelText} helperText={<DefaultHelper />} />
  </div>`,...g.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:"(): JSX.Element => <Input multiline label={labelText} resize />",...I.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"(): JSX.Element => <Input multiline label={labelText} helperText={helperText} disabled />",...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [colored, setColored] = useState(false);
  const [value, setValue] = useState('');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValue(e.target.value);
    setColored(true);
  };
  const handleReset = () => {
    setValue('');
    setColored(false);
  };
  return <>
      <Input label="Label" value={value} colored={colored} reset onChange={handleChange} onReset={handleReset} />
      <Button type="button" style={{
      marginTop: '10px'
    }} onClick={() => setColored(false)}>
        Сохранить
      </Button>
    </>;
}`,...y.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [isPseudo, setIsPseudo] = useState(false);
  const [innerValue, setInnerValue] = useState('value');
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInnerValue(e.target.value);
  };
  const handleReset = () => setInnerValue('');
  return <>
      <Input pseudo={isPseudo} value={innerValue} label={labelText} reset onChange={handleChange} onReset={handleReset} />
      <Button type="button" onClick={() => setIsPseudo(!isPseudo)} style={{
      marginTop: '10px'
    }}>
        Переключить
      </Button>
    </>;
}`,...p.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [value, setValue] = useState('');
  return <Input label="Поиск" value={value} startIcon={<IconSearchOutlined24 htmlColor="var(--steel-70)" />} placeholder="Введите запрос" onChange={e => setValue(e.target.value)} />;
}`,...E.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [value, setValue] = useState('');
  return <Box display="flex" alignItems="center" gap={8} width="100%" maxWidth={320}>
      <Box display="block" gap={0} st={{
      flex: 1,
      minWidth: 0
    }}>
        <Input label="Email" value={value} placeholder="steel@nlmk.com" onChange={e => setValue(e.target.value)} />
      </Box>
      <Box display="flex" st={{
      lineHeight: 0
    }}>
        <Tooltip description="Введите корпоративную почту">
          <IconInfoOutlined24 htmlColor="var(--steel-70)" />
        </Tooltip>
      </Box>
    </Box>;
}`,...T.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [value, setValue] = useState('');
  return <Box display="flex" alignItems="flex-start" gap={8} width="100%" maxWidth={320}>
      <Box display="block" gap={0} st={{
      flex: 1,
      minWidth: 0
    }}>
        <Input multiline label="Label" value={value} onChange={e => setValue(e.target.value)} />
      </Box>
      <Box display="flex" st={{
      lineHeight: 0
    }}>
        <Tooltip description="Подсказка к полю ввода">
          <IconInfoOutlined24 htmlColor="var(--steel-70)" />
        </Tooltip>
      </Box>
    </Box>;
}`,...S.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(): JSX.Element => {
  const [value, setValue] = useState('Поисковый запрос');
  return <Input label="Поиск" value={value} startIcon={<IconSearchOutlined24 htmlColor="var(--steel-70)" />} icon={<IconSearchOutlined24 />} reset onChange={e => setValue(e.target.value)} onReset={() => setValue('')} />;
}`,...C.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:"() => <FormValidationExample />",...j.parameters?.docs?.source}}};export{j as FormValidation,h as InputDefault,f as InputMultilineDefault,b as InputMultilineDisabled,I as InputMultilineResize,S as InputMultilineWithExternalHelpIcon,g as InputMultilineWithLabelAndHelperText,p as InputPseudoDefaultChecking,C as InputWithAllIcons,y as InputWithColored,T as InputWithExternalHelpIcon,v as InputWithLabelHelperTextElement,E as InputWithStartIcon,Pe as __namedExportsOrder,Je as default};
