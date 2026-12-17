import{j as u}from"./icons-CTa7H593.js";import{r,g as b}from"./iframe-CKMXUIBj.js";import{B as g}from"./index-CVctbyzX.js";import{I as j}from"./index-Dx4Ckvy2.js";import{M as C}from"./index-Cut33w7p.js";import{T as h}from"./index-DBH8VCRT.js";import{a as F}from"./argsTypes-fqNiCQH_.js";import"./index-DWyzNi2H.js";import"./index-D76Py13b.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./index-aYqxeRTP.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";const v="Modal-module__example___Eo2Rh",_="Modal-module__content___9Q9g5",A="Modal-module__dialog___Ssi82",M="Modal-module__actions___XjUtW",S="Modal-module__steps___rpzZY",t={example:v,content:_,dialog:A,actions:M,steps:S},w={title:"Components/Modal/Stories",component:C,argTypes:{...F,isOpen:{control:!1},children:{control:!1}}};function f({className:e,...s}){return b.createPortal(u.jsx(C,{...s,className:[t.dialog,e].filter(Boolean).join(" ")}),document.body)}const D=e=>{const[s,y]=r.useState(!1),[d,x]=r.useState("Плановая проверка"),[a,p]=r.useState(d),m=r.useId(),o=()=>{y(!1),e.onClose?.()};return u.jsxs("div",{className:t.example,children:[u.jsxs(h,{children:["Название заявки: ",d]}),u.jsx(g,{type:"button",onClick:()=>{p(d),y(!0)},children:"Изменить название"}),u.jsx(f,{...e,isOpen:s,onClose:o,"aria-labelledby":m,children:u.jsxs("form",{className:t.content,onSubmit:B=>{B.preventDefault(),a.trim()&&(x(a.trim()),o())},children:[u.jsx("h2",{id:m,children:"Редактирование заявки"}),u.jsx(j,{label:"Название заявки","aria-label":"Название",value:a,onChange:B=>p(B.target.value)}),u.jsxs("div",{className:t.actions,children:[u.jsx(g,{type:"submit",disabled:!a.trim(),children:"Сохранить"}),u.jsx(g,{type:"button",variant:"secondary",onClick:o,children:"Отменить"})]})]})})]})};D.storyName="Редактирование заявки";const N=["Проверить номер партии","Сверить маркировку","Осмотреть поверхность","Проверить комплектность","Записать результаты","Передать образец в лабораторию"];function E({args:e,title:s,trigger:y,description:d,children:x}){const[a,p]=r.useState(!1),m=r.useId(),o=()=>{p(!1),e.onClose?.()};return u.jsxs(u.Fragment,{children:[u.jsx(g,{type:"button",onClick:()=>p(!0),children:y}),u.jsx(f,{...e,isOpen:a,onClose:o,"aria-labelledby":m,children:u.jsxs("div",{className:t.content,children:[u.jsx("h2",{id:m,children:s}),u.jsx("p",{children:d}),x,u.jsx("div",{className:t.actions,children:u.jsx(g,{type:"button",onClick:o,children:"Готово"})})]})})]})}const n=e=>u.jsx(E,{args:e,trigger:"Открыть инструкцию",title:"Приёмка партии",description:"До передачи партии на склад выполните шесть проверок.",children:u.jsx("ol",{className:t.steps,children:N.map(s=>u.jsx("li",{children:s},s))})});n.storyName="Инструкция с блокировкой прокрутки страницы";n.args={disablePageScroll:!0};const l=e=>u.jsx(E,{args:e,trigger:"Открыть данные смены",title:"Данные смены",description:"Перетащите окно за маркер сверху, чтобы видеть данные под ним.",children:u.jsx(h,{children:"Цех №2 · Смена А · 08:00–16:00"})});l.storyName="Перемещение окна";l.args={isDraggable:!0};const i=e=>u.jsx(E,{args:e,trigger:"Открыть заключение",title:"Заключение лаборатории",description:"Потяните за нижний правый угол, чтобы изменить размер окна.",children:u.jsx(h,{children:"Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный цех."})});i.storyName="Изменение размера окна";i.args={isResizable:!0};const c=e=>u.jsx(E,{args:e,trigger:"Открыть параметры смены",title:"Параметры смены",description:"На экранах меньше 600px окно открывается нижней шторкой и закрывается свайпом вниз.",children:u.jsx(h,{children:"Цех №2 · Смена Б · 16:00–00:00"})});c.storyName="Нижняя шторка на мобильных";c.args={mobileVariant:"bottom-sheet"};const G=["ModalDefault","ModalScroll","DraggableModal","ResizableModal","ModalBottomSheet"];D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: IModalProps) => {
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
}`,...D.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть инструкцию" title="Приёмка партии" description="До передачи партии на склад выполните шесть проверок.">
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
  </Details>`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: IModalProps) => <Details args={args} trigger="Открыть параметры смены" title="Параметры смены" description="На экранах меньше 600px окно открывается нижней шторкой и закрывается свайпом вниз.">
    <Typography>Цех №2 · Смена Б · 16:00–00:00</Typography>
  </Details>`,...c.parameters?.docs?.source}}};export{l as DraggableModal,c as ModalBottomSheet,D as ModalDefault,n as ModalScroll,i as ResizableModal,G as __namedExportsOrder,w as default};
