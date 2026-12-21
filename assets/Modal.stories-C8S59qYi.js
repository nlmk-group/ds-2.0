import{j as u,r,h as b}from"./iframe-DMzmfBmD.js";import"./index-CWg8OXaq.js";import{B as g}from"./index-DvmhlH5D.js";import"./index-CDaGJhX0.js";import{I as j}from"./index-BwoCAeDI.js";import"./index-B13L-JH2.js";import{M as C}from"./index-Dx0T_G1m.js";import{T as h}from"./index-0gVB2CBS.js";import{a as F}from"./argsTypes-fqNiCQH_.js";import"./preload-helper-PPVm8Dsz.js";import"./24-fZFe7wL9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-CMLdJWw6.js";import"./colorsMapping-C6bFIk14.js";import"./16-CA3L6c1o.js";import"./StaticIcon-DEkGBQZg.js";import"./IconFrame-h0XXvbA9.js";import"./index-Dss0UMPC.js";import"./24-C0pWZ3Cr.js";import"./useSwipeToClose-js61bEEp.js";import"./useDialogFocus-BlJK0-R7.js";import"./floating-ui.react--law2ZD3.js";const v="Modal-module__example___Eo2Rh",_="Modal-module__content___9Q9g5",A="Modal-module__dialog___Ssi82",M="Modal-module__actions___XjUtW",S="Modal-module__steps___rpzZY",s={example:v,content:_,dialog:A,actions:M,steps:S},e4={title:"Components/Modal/Stories",component:C,argTypes:{...F,isOpen:{control:!1},children:{control:!1}}};function f({className:e,...t}){return b.createPortal(u.jsx(C,{...t,className:[s.dialog,e].filter(Boolean).join(" ")}),document.body)}const D=e=>{const[t,y]=r.useState(!1),[d,x]=r.useState("Плановая проверка"),[o,p]=r.useState(d),m=r.useId(),a=()=>{y(!1),e.onClose?.()};return u.jsxs("div",{className:s.example,children:[u.jsxs(h,{children:["Название заявки: ",d]}),u.jsx(g,{type:"button",onClick:()=>{p(d),y(!0)},children:"Изменить название"}),u.jsx(f,{...e,isOpen:t,onClose:a,"aria-labelledby":m,children:u.jsxs("form",{className:s.content,onSubmit:B=>{B.preventDefault(),o.trim()&&(x(o.trim()),a())},children:[u.jsx("h2",{id:m,children:"Редактирование заявки"}),u.jsx(j,{label:"Название заявки","aria-label":"Название",value:o,onChange:B=>p(B.target.value)}),u.jsxs("div",{className:s.actions,children:[u.jsx(g,{type:"submit",disabled:!o.trim(),children:"Сохранить"}),u.jsx(g,{type:"button",variant:"secondary",onClick:a,children:"Отменить"})]})]})})]})};D.storyName="Редактирование заявки";const N=["Проверить номер партии","Сверить маркировку","Осмотреть поверхность","Проверить комплектность","Записать результаты","Передать образец в лабораторию"];function E({args:e,title:t,trigger:y,description:d,children:x}){const[o,p]=r.useState(!1),m=r.useId(),a=()=>{p(!1),e.onClose?.()};return u.jsxs(u.Fragment,{children:[u.jsx(g,{type:"button",onClick:()=>p(!0),children:y}),u.jsx(f,{...e,isOpen:o,onClose:a,"aria-labelledby":m,children:u.jsxs("div",{className:s.content,children:[u.jsx("h2",{id:m,children:t}),u.jsx("p",{children:d}),x,u.jsx("div",{className:s.actions,children:u.jsx(g,{type:"button",onClick:a,children:"Готово"})})]})})]})}const n=e=>u.jsx(E,{args:e,trigger:"Открыть инструкцию",title:"Приёмка партии",description:"До передачи партии на склад выполните шесть проверок.",children:u.jsx("ol",{className:s.steps,children:N.map(t=>u.jsx("li",{children:t},t))})});n.storyName="Инструкция с блокировкой прокрутки страницы";n.args={disablePageScroll:!0};const l=e=>u.jsx(E,{args:e,trigger:"Открыть данные смены",title:"Данные смены",description:"Перетащите окно за маркер сверху, чтобы видеть данные под ним.",children:u.jsx(h,{children:"Цех №2 · Смена А · 08:00–16:00"})});l.storyName="Перемещение окна";l.args={isDraggable:!0};const i=e=>u.jsx(E,{args:e,trigger:"Открыть заключение",title:"Заключение лаборатории",description:"Потяните за нижний правый угол, чтобы изменить размер окна.",children:u.jsx(h,{children:"Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный цех."})});i.storyName="Изменение размера окна";i.args={isResizable:!0};const c=e=>u.jsx(E,{args:e,trigger:"Открыть параметры смены",title:"Параметры смены",description:"На экранах меньше 600px окно открывается нижней шторкой и закрывается свайпом вниз.",children:u.jsx(h,{children:"Цех №2 · Смена Б · 16:00–00:00"})});c.storyName="Нижняя шторка на мобильных";c.args={mobileVariant:"bottom-sheet"};const t4=["ModalDefault","ModalScroll","DraggableModal","ResizableModal","ModalBottomSheet"];D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: IModalProps) => {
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
  </Details>`,...c.parameters?.docs?.source}}};export{l as DraggableModal,c as ModalBottomSheet,D as ModalDefault,n as ModalScroll,i as ResizableModal,t4 as __namedExportsOrder,e4 as default};
