import{j as e,r as m}from"./iframe-CnbExXEm.js";import{A as C}from"./index-Bw2lc_C9.js";import{B as u}from"./index-Wc9x1H7S.js";import{B as r}from"./index-BJlOFzpm.js";import{D as d}from"./index-QAo-H_-O.js";import{I as t}from"./index-u_CVoPMy.js";import{T as c}from"./index-Da0eRnPl.js";import{a as w}from"./argsTypes-2snn11dQ.js";import{I as f}from"./24-CHRYvrBC.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxZGDFdS.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-DCboeng7.js";import"./32-Ipn7NBrD.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DrOVZrx8.js";import"./24-DW7L_wZT.js";import"./24-DtjA_3aY.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-V08JSANy.js";import"./24-BRC24ipo.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";import"./index-CwzBj-RV.js";import"./index-DcjALOaf.js";import"./types-TdnjS80C.js";import"./useDialogFocus-BKlGhuKg.js";import"./floating-ui.react-Ghpctf6x.js";import"./colorsMapping-C6bFIk14.js";import"./index-CxLVTAYE.js";const D="Drawer-module__wrapper___WJ-XD",B={wrapper:D,"profile-drawer":"Drawer-module__profile-drawer___KNY83"},{action:x}=__STORYBOOK_MODULE_ACTIONS__,h=o=>e.jsx(u,{className:B.wrapper,alignItems:"center",justifyContent:"center",children:e.jsx(o,{})}),pe={title:"Components/Drawer/Stories",component:d,decorators:[h],argTypes:w},y={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}},l=o=>{const[s,n]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{type:"button",onClick:()=>n(!0),children:"Открыть Drawer"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{n(!1),x("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(c,{color:"primary",children:"Содержимое Drawer"}),e.jsx(t,{label:"Имя"}),e.jsx(t,{label:"Номер"}),e.jsx(t,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(r,{type:"button",children:"Отправить"}),e.jsx(r,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};l.storyName="Выдвижная панель · Drawer";l.args={position:"right",width:"var(--drawer-default-width)",height:"var(--drawer-default-height)",disableBackdropClick:!1,isViewCloseButton:!0,overlay:!0,clickAwayEventType:"click"};const a=o=>{const[s,n]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{type:"button",onClick:()=>n(!0),children:"Открыть Drawer слева"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{n(!1),x("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(c,{color:"primary",children:"Drawer, открывающийся слева"}),e.jsx(t,{label:"Имя"}),e.jsx(t,{label:"Номер"}),e.jsx(t,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(r,{type:"button",children:"Отправить"}),e.jsx(r,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};a.storyName="Drawer слева";a.args={position:"left"};a.parameters=y;const i=o=>{const[s,n]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{type:"button",onClick:()=>n(!0),children:"Открыть Drawer слева"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{n(!1),x("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(u,{alignItems:"center",justifyContent:"center",children:e.jsx(c,{color:"primary",children:"Drawer, открывающийся слева"})}),e.jsx(t,{label:"Имя"}),e.jsx(t,{label:"Номер"}),e.jsx(t,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(r,{type:"button",children:"Отправить"}),e.jsx(r,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};i.storyName="Drawer без крестика";i.args={isViewCloseButton:!1};i.parameters=y;const p=o=>{const[s,n]=m.useState(!1);return e.jsxs("div",{children:[e.jsx(r,{type:"button",onClick:()=>n(!0),children:"Открыть Drawer c примером профиля"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{n(!1),x("drawerClosed")()},className:B["profile-drawer"],children:e.jsxs(u,{flexDirection:"column",height:"100%",children:[e.jsxs(u,{flexDirection:"column",height:"100%",px:"24px",children:[e.jsx(c,{variant:"Heading3",children:"Профиль пользователя"}),e.jsxs(u,{gap:"16px",alignItems:"center",children:[e.jsx(C,{}),e.jsx(c,{variant:"Body1-Medium",children:"Иван Иванов"})]}),e.jsxs(u,{style:{display:"flex",gap:"24px",flexDirection:"column",flexGrow:"1"},children:[e.jsx(t,{pseudo:!0,label:"Email",value:"maili@mail.com"}),e.jsx(t,{pseudo:!0,label:"Должность",value:"Руководитель проекта"}),e.jsx(t,{pseudo:!0,label:"Отдел",value:"Направление ИТ базовых процессов ТОиР"}),e.jsx(t,{pseudo:!0,label:"Полномочия",value:"Не указано"})]})]}),e.jsxs(u,{style:{display:"flex",gap:"8px",borderTop:"1px solid",borderColor:"var(--unique-divider)",padding:"24px"},children:[e.jsx(r,{startIcon:e.jsx(f,{}),type:"button",children:"Редактировать"}),e.jsx(r,{type:"button",variant:"secondary",children:"Закрыть"})]})]})})]})};p.storyName="Drawer с примером профиля";p.parameters=y;const ce=["DrawerDefault","DrawerLeft","DrawerWithoutCloseButton","DrawerWithProfile"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IDrawerProps): ReactNode => {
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
}`,...p.parameters?.docs?.source}}};export{l as DrawerDefault,a as DrawerLeft,p as DrawerWithProfile,i as DrawerWithoutCloseButton,ce as __namedExportsOrder,pe as default};
