import{j as u,r as a,h as B}from"./iframe-DD-KNQMR.js";import{B as g}from"./index-oSx86ezw.js";import{I as b}from"./index-HwKKEeiy.js";import{M as f}from"./index-DEsRz4Ji.js";import{T as x}from"./index-wEUvWrkx.js";import{a as j}from"./argsTypes-DxUKL-5u.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BbL7bnoe.js";import"./index-DNqTmbVA.js";import"./colorsMapping-C6bFIk14.js";import"./index-IbxHml48.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-2094vHXJ.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";import"./index-DQmGgRb6.js";import"./useDialogFocus-CjEp0F7y.js";import"./floating-ui.react-D71ktba-.js";const v="Modal-module__example___Eo2Rh",_="Modal-module__content___9Q9g5",F="Modal-module__dialog___Ssi82",M="Modal-module__actions___XjUtW",S="Modal-module__steps___rpzZY",s={example:v,content:_,dialog:F,actions:M,steps:S},y4={title:"Components/Modal/Stories",component:f,argTypes:{...j,isOpen:{control:!1},children:{control:!1}}};function C({className:e,...t}){return B.createPortal(u.jsx(f,{...t,className:[s.dialog,e].filter(Boolean).join(" ")}),document.body)}const m=e=>{const[t,D]=a.useState(!1),[p,y]=a.useState("Плановая проверка"),[o,c]=a.useState(p),d=a.useId(),r=()=>{D(!1),e.onClose?.()};return u.jsxs("div",{className:s.example,children:[u.jsxs(x,{children:["Название заявки: ",p]}),u.jsx(g,{type:"button",onClick:()=>{c(p),D(!0)},children:"Изменить название"}),u.jsx(C,{...e,isOpen:t,onClose:r,"aria-labelledby":d,children:u.jsxs("form",{className:s.content,onSubmit:h=>{h.preventDefault(),o.trim()&&(y(o.trim()),r())},children:[u.jsx("h2",{id:d,children:"Редактирование заявки"}),u.jsx(b,{label:"Название заявки","aria-label":"Название",value:o,onChange:h=>c(h.target.value)}),u.jsxs("div",{className:s.actions,children:[u.jsx(g,{type:"submit",disabled:!o.trim(),children:"Сохранить"}),u.jsx(g,{type:"button",variant:"secondary",onClick:r,children:"Отменить"})]})]})})]})};m.storyName="Редактирование заявки";const A=["Проверить номер партии","Сверить маркировку","Осмотреть поверхность","Проверить комплектность","Записать результаты","Передать образец в лабораторию"];function E({args:e,title:t,trigger:D,description:p,children:y}){const[o,c]=a.useState(!1),d=a.useId(),r=()=>{c(!1),e.onClose?.()};return u.jsxs(u.Fragment,{children:[u.jsx(g,{type:"button",onClick:()=>c(!0),children:D}),u.jsx(C,{...e,isOpen:o,onClose:r,"aria-labelledby":d,children:u.jsxs("div",{className:s.content,children:[u.jsx("h2",{id:d,children:t}),u.jsx("p",{children:p}),y,u.jsx("div",{className:s.actions,children:u.jsx(g,{type:"button",onClick:r,children:"Готово"})})]})})]})}const n=e=>u.jsx(E,{args:e,trigger:"Открыть инструкцию",title:"Приёмка партии",description:"До передачи партии на склад выполните шесть проверок.",children:u.jsx("ol",{className:s.steps,children:A.map(t=>u.jsx("li",{children:t},t))})});n.storyName="Инструкция с блокировкой прокрутки страницы";n.args={disablePageScroll:!0};const i=e=>u.jsx(E,{args:e,trigger:"Открыть данные смены",title:"Данные смены",description:"Перетащите окно за маркер сверху, чтобы видеть данные под ним.",children:u.jsx(x,{children:"Цех №2 · Смена А · 08:00–16:00"})});i.storyName="Перемещение окна";i.args={isDraggable:!0};const l=e=>u.jsx(E,{args:e,trigger:"Открыть заключение",title:"Заключение лаборатории",description:"Потяните за нижний правый угол, чтобы изменить размер окна.",children:u.jsx(x,{children:"Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный цех."})});l.storyName="Изменение размера окна";l.args={isResizable:!0};const h4=["ModalDefault","ModalScroll","DraggableModal","ResizableModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: IModalProps) => {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState('Плановая проверка');
  const [draft, setDraft] = useState(saved);
  const id = useId();
  const close = () => {
    setOpen(false);
    args.onClose?.();
  };
  return <div className={styles.example}>
      <Typography>Название заявки: {saved}</Typography>
      <Button type="button" onClick={() => {
      setDraft(saved);
      setOpen(true);
    }}>
        Изменить название
      </Button>
      <StoryModal {...args} isOpen={open} onClose={close} aria-labelledby={id}>
        <form className={styles.content} onSubmit={event => {
        event.preventDefault();
        if (draft.trim()) {
          setSaved(draft.trim());
          close();
        }
      }}>
          <h2 id={id}>Редактирование заявки</h2>
          <Input label="Название заявки" aria-label="Название" value={draft} onChange={event => setDraft(event.target.value)} />
          <div className={styles.actions}>
            <Button type="submit" disabled={!draft.trim()}>
              Сохранить
            </Button>
            <Button type="button" variant="secondary" onClick={close}>
              Отменить
            </Button>
          </div>
        </form>
      </StoryModal>
    </div>;
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть инструкцию" title="Приёмка партии" description="До передачи партии на склад выполните шесть проверок.">
    <ol className={styles.steps}>
      {steps.map(step => <li key={step}>{step}</li>)}
    </ol>
  </Details>`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть данные смены" title="Данные смены" description="Перетащите окно за маркер сверху, чтобы видеть данные под ним.">
    <Typography>Цех №2 · Смена А · 08:00–16:00</Typography>
  </Details>`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть заключение" title="Заключение лаборатории" description="Потяните за нижний правый угол, чтобы изменить размер окна.">
    <Typography>
      Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный
      цех.
    </Typography>
  </Details>`,...l.parameters?.docs?.source}}};export{i as DraggableModal,m as ModalDefault,n as ModalScroll,l as ResizableModal,h4 as __namedExportsOrder,y4 as default};
