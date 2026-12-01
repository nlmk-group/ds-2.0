import{j as u,r as a,h as B}from"./iframe-CabGkCS_.js";import{B as g}from"./index-Cy26E_gj.js";import{I as b}from"./index-C9m6QOua.js";import{M as f}from"./index-CveYVvlQ.js";import{T as x}from"./index-BAQWJ3Cp.js";import{a as j}from"./argsTypes-DxUKL-5u.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxsAFT6-.js";import"./index-D-man3ZE.js";import"./colorsMapping-C6bFIk14.js";import"./index-jU7FiUPH.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-Csnk4ab1.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DlVSfyU9.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";import"./index-BCO9_Tb4.js";import"./useDialogFocus-D8Mp1rAO.js";import"./floating-ui.react-DkgFoXY_.js";const v="Modal-module__example___Eo2Rh",_="Modal-module__content___9Q9g5",F="Modal-module__dialog___Ssi82",M="Modal-module__actions___XjUtW",S="Modal-module__steps___rpzZY",s={example:v,content:_,dialog:F,actions:M,steps:S},D4={title:"Components/Modal/Stories",component:f,argTypes:{...j,isOpen:{control:!1},children:{control:!1}}};function C({className:e,...t}){return B.createPortal(u.jsx(f,{...t,className:[s.dialog,e].filter(Boolean).join(" ")}),document.body)}const m=e=>{const[t,D]=a.useState(!1),[c,y]=a.useState("Плановая проверка"),[o,p]=a.useState(c),d=a.useId(),r=()=>{D(!1),e.onClose?.()};return u.jsxs("div",{className:s.example,children:[u.jsxs(x,{children:["Название заявки: ",c]}),u.jsx(g,{type:"button",onClick:()=>{p(c),D(!0)},children:"Изменить название"}),u.jsx(C,{...e,isOpen:t,onClose:r,"aria-labelledby":d,children:u.jsxs("form",{className:s.content,onSubmit:h=>{h.preventDefault(),o.trim()&&(y(o.trim()),r())},children:[u.jsx("h2",{id:d,children:"Редактирование заявки"}),u.jsx(b,{label:"Название заявки","aria-label":"Название",value:o,onChange:h=>p(h.target.value)}),u.jsxs("div",{className:s.actions,children:[u.jsx(g,{type:"submit",disabled:!o.trim(),children:"Сохранить"}),u.jsx(g,{type:"button",variant:"secondary",onClick:r,children:"Отменить"})]})]})})]})};m.storyName="Редактирование заявки";const A=["Проверить номер партии","Сверить маркировку","Осмотреть поверхность","Проверить комплектность","Записать результаты","Передать образец в лабораторию"];function E({args:e,title:t,trigger:D,description:c,children:y}){const[o,p]=a.useState(!1),d=a.useId(),r=()=>{p(!1),e.onClose?.()};return u.jsxs(u.Fragment,{children:[u.jsx(g,{type:"button",onClick:()=>p(!0),children:D}),u.jsx(C,{...e,isOpen:o,onClose:r,"aria-labelledby":d,children:u.jsxs("div",{className:s.content,children:[u.jsx("h2",{id:d,children:t}),u.jsx("p",{children:c}),y,u.jsx("div",{className:s.actions,children:u.jsx(g,{type:"button",onClick:r,children:"Готово"})})]})})]})}const n=e=>u.jsx(E,{args:e,trigger:"Открыть инструкцию",title:"Приёмка партии",description:"До передачи партии на склад выполните шесть проверок.",children:u.jsx("ol",{className:s.steps,children:A.map(t=>u.jsx("li",{children:t},t))})});n.storyName="Инструкция с блокировкой прокрутки страницы";n.args={disablePageScroll:!0};const i=e=>u.jsx(E,{args:e,trigger:"Открыть данные смены",title:"Данные смены",description:"Перетащите окно за маркер сверху, чтобы видеть данные под ним.",children:u.jsx(x,{children:"Цех №2 · Смена А · 08:00–16:00"})});i.storyName="Перемещение окна";i.args={isDraggable:!0};const l=e=>u.jsx(E,{args:e,trigger:"Открыть заключение",title:"Заключение лаборатории",description:"Потяните за нижний правый угол, чтобы изменить размер окна.",children:u.jsx(x,{children:"Партия №248 прошла проверку состава. Показатели образца соответствуют спецификации. Разрешена передача в прокатный цех."})});l.storyName="Изменение размера окна";l.args={isResizable:!0};const y4=["ModalDefault","ModalScroll","DraggableModal","ResizableModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: IModalProps) => {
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
  </Details>`,...l.parameters?.docs?.source}}};export{i as DraggableModal,m as ModalDefault,n as ModalScroll,l as ResizableModal,y4 as __namedExportsOrder,D4 as default};
