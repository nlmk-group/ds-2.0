import{j as u,r,h as B}from"./iframe-srdgy1f4.js";import{B as g}from"./index-DSqR837F.js";import{I as b}from"./index-DRvnJWGV.js";import{M as f}from"./index-CII-fscz.js";import{T as x}from"./index-BBDkI4pM.js";import{a as j}from"./argsTypes-DxUKL-5u.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BtAoaWU-.js";import"./index-DOFLFDR5.js";import"./colorsMapping-C6bFIk14.js";import"./16-ADAJKInk.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./StaticIcon-Bc-6y-XC.js";import"./IconFrame-DnMKpDzh.js";import"./index-VmItw3MT.js";import"./24-DPnP5FGm.js";import"./useDialogFocus-BqYcWGxe.js";import"./floating-ui.react-CsorOa66.js";const v="Modal-module__example___Eo2Rh",_="Modal-module__content___9Q9g5",F="Modal-module__dialog___Ssi82",M="Modal-module__actions___XjUtW",S="Modal-module__steps___rpzZY",t={example:v,content:_,dialog:F,actions:M,steps:S},H={title:"Components/Modal/Stories",component:f,argTypes:{...j,isOpen:{control:!1},children:{control:!1}}};function C({className:e,...s}){return B.createPortal(u.jsx(f,{...s,className:[t.dialog,e].filter(Boolean).join(" ")}),document.body)}const m=e=>{const[s,D]=r.useState(!1),[c,y]=r.useState("Плановая проверка"),[a,d]=r.useState(c),p=r.useId(),o=()=>{D(!1),e.onClose?.()};return u.jsxs("div",{className:t.example,children:[u.jsxs(x,{children:["Название заявки: ",c]}),u.jsx(g,{type:"button",onClick:()=>{d(c),D(!0)},children:"Изменить название"}),u.jsx(C,{...e,isOpen:s,onClose:o,"aria-labelledby":p,children:u.jsxs("form",{className:t.content,onSubmit:h=>{h.preventDefault(),a.trim()&&(y(a.trim()),o())},children:[u.jsx("h2",{id:p,children:"Редактирование заявки"}),u.jsx(b,{label:"Название заявки","aria-label":"Название",value:a,onChange:h=>d(h.target.value)}),u.jsxs("div",{className:t.actions,children:[u.jsx(g,{type:"submit",disabled:!a.trim(),children:"Сохранить"}),u.jsx(g,{type:"button",variant:"secondary",onClick:o,children:"Отменить"})]})]})})]})};m.storyName="Редактирование заявки";const A=["Проверить номер партии","Сверить маркировку","Осмотреть поверхность","Проверить комплектность","Записать результаты","Передать образец в лабораторию"];function E({args:e,title:s,trigger:D,description:c,children:y}){const[a,d]=r.useState(!1),p=r.useId(),o=()=>{d(!1),e.onClose?.()};return u.jsxs(u.Fragment,{children:[u.jsx(g,{type:"button",onClick:()=>d(!0),children:D}),u.jsx(C,{...e,isOpen:a,onClose:o,"aria-labelledby":p,children:u.jsxs("div",{className:t.content,children:[u.jsx("h2",{id:p,children:s}),u.jsx("p",{children:c}),y,u.jsx("div",{className:t.actions,children:u.jsx(g,{type:"button",onClick:o,children:"Готово"})})]})})]})}const n=e=>u.jsx(E,{args:e,trigger:"Открыть инструкцию",title:"Приёмка партии",description:"До передачи партии на склад выполните шесть проверок.",children:u.jsx("ol",{className:t.steps,children:A.map(s=>u.jsx("li",{children:s},s))})});n.storyName="Инструкция с блокировкой прокрутки страницы";n.args={disablePageScroll:!0};const l=e=>u.jsx(E,{args:e,trigger:"Открыть данные смены",title:"Данные смены",description:"Перетащите окно за маркер сверху, чтобы видеть данные под ним.",children:u.jsx(x,{children:"Цех №2 · Смена А · 08:00–16:00"})});l.storyName="Перемещение окна";l.args={isDraggable:!0};const i=e=>u.jsx(E,{args:e,trigger:"Открыть заключение",title:"Заключение лаборатории",description:"Потяните за нижний правый угол, чтобы изменить размер окна.",children:u.jsx(x,{children:"Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный цех."})});i.storyName="Изменение размера окна";i.args={isResizable:!0};const J=["ModalDefault","ModalScroll","DraggableModal","ResizableModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: IModalProps) => {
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
  </Details>`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть данные смены" title="Данные смены" description="Перетащите окно за маркер сверху, чтобы видеть данные под ним.">
    <Typography>Цех №2 · Смена А · 08:00–16:00</Typography>
  </Details>`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть заключение" title="Заключение лаборатории" description="Потяните за нижний правый угол, чтобы изменить размер окна.">
    <Typography>
      Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный
      цех.
    </Typography>
  </Details>`,...i.parameters?.docs?.source}}};export{l as DraggableModal,m as ModalDefault,n as ModalScroll,i as ResizableModal,J as __namedExportsOrder,H as default};
