import{j as e,r as m}from"./iframe-CabGkCS_.js";import{A as C}from"./index-a6atPfH0.js";import{B as u}from"./index-CuNEDkrf.js";import{B as n}from"./index-Cy26E_gj.js";import{D as d}from"./index-BalXHbeC.js";import{I as t}from"./index-C9m6QOua.js";import{T as c}from"./index-BAQWJ3Cp.js";import{a as w}from"./argsTypes-2snn11dQ.js";import{I as f}from"./24-Csnk4ab1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-jU7FiUPH.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DlVSfyU9.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";import"./index-CxsAFT6-.js";import"./index-D-man3ZE.js";import"./types-TdnjS80C.js";import"./useDialogFocus-D8Mp1rAO.js";import"./floating-ui.react-DkgFoXY_.js";import"./colorsMapping-C6bFIk14.js";import"./index-BCO9_Tb4.js";const D="Drawer-module__wrapper___WJ-XD",B={wrapper:D,"profile-drawer":"Drawer-module__profile-drawer___KNY83"},{action:x}=__STORYBOOK_MODULE_ACTIONS__,h=o=>e.jsx(u,{className:B.wrapper,alignItems:"center",justifyContent:"center",children:e.jsx(o,{})}),le={title:"Components/Drawer/Stories",component:d,decorators:[h],argTypes:w},y={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}},l=o=>{const[s,r]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(n,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),x("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(c,{color:"primary",children:"Содержимое Drawer"}),e.jsx(t,{label:"Имя"}),e.jsx(t,{label:"Номер"}),e.jsx(t,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(n,{type:"button",children:"Отправить"}),e.jsx(n,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};l.storyName="Выдвижная панель · Drawer";l.args={position:"right",width:"var(--drawer-default-width)",height:"var(--drawer-default-height)",disableBackdropClick:!1,isViewCloseButton:!0,overlay:!0,clickAwayEventType:"click"};const a=o=>{const[s,r]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(n,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer слева"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),x("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(c,{color:"primary",children:"Drawer, открывающийся слева"}),e.jsx(t,{label:"Имя"}),e.jsx(t,{label:"Номер"}),e.jsx(t,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(n,{type:"button",children:"Отправить"}),e.jsx(n,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};a.storyName="Drawer слева";a.args={position:"left"};a.parameters=y;const i=o=>{const[s,r]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(n,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer слева"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),x("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(u,{alignItems:"center",justifyContent:"center",children:e.jsx(c,{color:"primary",children:"Drawer, открывающийся слева"})}),e.jsx(t,{label:"Имя"}),e.jsx(t,{label:"Номер"}),e.jsx(t,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(n,{type:"button",children:"Отправить"}),e.jsx(n,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};i.storyName="Drawer без крестика";i.args={isViewCloseButton:!1};i.parameters=y;const p=o=>{const[s,r]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(n,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer c примером профиля"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),x("drawerClosed")()},className:B["profile-drawer"],children:e.jsxs(u,{flexDirection:"column",height:"100%",children:[e.jsxs(u,{flexDirection:"column",height:"100%",px:"24px",children:[e.jsx(c,{variant:"Heading3",children:"Профиль пользователя"}),e.jsxs(u,{gap:"16px",alignItems:"center",children:[e.jsx(C,{}),e.jsx(c,{variant:"Body1-Medium",children:"Иван Иванов"})]}),e.jsxs(u,{style:{display:"flex",gap:"24px",flexDirection:"column",flexGrow:"1"},children:[e.jsx(t,{pseudo:!0,label:"Email",value:"maili@mail.com"}),e.jsx(t,{pseudo:!0,label:"Должность",value:"Руководитель проекта"}),e.jsx(t,{pseudo:!0,label:"Отдел",value:"Направление ИТ базовых процессов ТОиР"}),e.jsx(t,{pseudo:!0,label:"Полномочия",value:"Не указано"})]})]}),e.jsxs(u,{style:{display:"flex",gap:"8px",borderTop:"1px solid",borderColor:"var(--unique-divider)",padding:"24px"},children:[e.jsx(n,{startIcon:e.jsx(f,{}),type:"button",children:"Редактировать"}),e.jsx(n,{type:"button",variant:"secondary",children:"Закрыть"})]})]})})]})};p.storyName="Drawer с примером профиля";p.parameters=y;const pe=["DrawerDefault","DrawerLeft","DrawerWithoutCloseButton","DrawerWithProfile"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IDrawerProps): ReactNode => {
  const [isOpen, setIsOpen] = useState(false);
  return <div>
      <Button type="button" onClick={() => setIsOpen(true)}>
        Открыть Drawer
      </Button>
      <Drawer {...args} isOpen={isOpen} onClose={() => {
      setIsOpen(false);
      action('drawerClosed')();
    }}>
        <Box flexDirection="column" justifyContent="center" gap="20px">
          <Typography color="primary">Содержимое Drawer</Typography>
          <Input label="Имя" />
          <Input label="Номер" />
          <Input label="Почта" />
          <Box justifyContent="space-between" alignItems="center">
            <Button type="button">Отправить</Button>
            <Button type="button" variant="secondary">
              Отменить
            </Button>
          </Box>
        </Box>
      </Drawer>
    </div>;
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(args: IDrawerProps): ReactNode => {
  const [isOpen, setIsOpen] = useState(false);
  return <div>
      <Button type="button" onClick={() => setIsOpen(true)}>
        Открыть Drawer слева
      </Button>
      <Drawer {...args} isOpen={isOpen} onClose={() => {
      setIsOpen(false);
      action('drawerClosed')();
    }}>
        <Box flexDirection="column" justifyContent="center" gap="20px">
          <Typography color="primary">Drawer, открывающийся слева</Typography>
          <Input label="Имя" />
          <Input label="Номер" />
          <Input label="Почта" />
          <Box justifyContent="space-between" alignItems="center">
            <Button type="button">Отправить</Button>
            <Button type="button" variant="secondary">
              Отменить
            </Button>
          </Box>
        </Box>
      </Drawer>
    </div>;
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: IDrawerProps): ReactNode => {
  const [isOpen, setIsOpen] = useState(false);
  return <div>
      <Button type="button" onClick={() => setIsOpen(true)}>
        Открыть Drawer слева
      </Button>
      <Drawer {...args} isOpen={isOpen} onClose={() => {
      setIsOpen(false);
      action('drawerClosed')();
    }}>
        <Box flexDirection="column" justifyContent="center" gap="20px">
          <Box alignItems="center" justifyContent="center">
            <Typography color="primary">Drawer, открывающийся слева</Typography>
          </Box>
          <Input label="Имя" />
          <Input label="Номер" />
          <Input label="Почта" />
          <Box justifyContent="space-between" alignItems="center">
            <Button type="button">Отправить</Button>
            <Button type="button" variant="secondary">
              Отменить
            </Button>
          </Box>
        </Box>
      </Drawer>
    </div>;
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: IDrawerProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  return <div>
      <Button type="button" onClick={() => setIsOpen(true)}>
        Открыть Drawer c примером профиля
      </Button>
      <Drawer {...args} isOpen={isOpen} onClose={() => {
      setIsOpen(false);
      action('drawerClosed')();
    }} className={styles['profile-drawer']}>
        <Box flexDirection="column" height="100%">
          <Box flexDirection="column" height="100%" px="24px">
            <Typography variant="Heading3">Профиль пользователя</Typography>
            <Box gap="16px" alignItems="center">
              <Avatar />
              <Typography variant="Body1-Medium">Иван Иванов</Typography>
            </Box>
            <Box style={{
            display: 'flex',
            gap: '24px',
            flexDirection: 'column',
            flexGrow: '1'
          }}>
              <Input pseudo label="Email" value="maili@mail.com" />
              <Input pseudo label="Должность" value="Руководитель проекта" />
              <Input pseudo label="Отдел" value="Направление ИТ базовых процессов ТОиР" />
              <Input pseudo label="Полномочия" value="Не указано" />
            </Box>
          </Box>
          <Box style={{
          display: 'flex',
          gap: '8px',
          borderTop: '1px solid',
          borderColor: 'var(--unique-divider)',
          padding: '24px'
        }}>
            <Button startIcon={<IconEditPenOutlined24 />} type="button">
              Редактировать
            </Button>
            <Button type="button" variant="secondary">
              Закрыть
            </Button>
          </Box>
        </Box>
      </Drawer>
    </div>;
}`,...p.parameters?.docs?.source}}};export{l as DrawerDefault,a as DrawerLeft,p as DrawerWithProfile,i as DrawerWithoutCloseButton,pe as __namedExportsOrder,le as default};
