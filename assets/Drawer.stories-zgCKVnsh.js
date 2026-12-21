import{j as e,r as x}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import{A as C}from"./index-CAcz0tmM.js";import{B as u}from"./index-t2bI77_m.js";import{B as t}from"./index-HRl3pzl6.js";import"./index-B_jgpl5Z.js";import{D as d}from"./index-Cf2d_LK3.js";import{l as w}from"./index-CLasVnjv.js";import{I as n}from"./index-DzkNiD90.js";import"./index-BycpSs2U.js";import{T as c}from"./index-B_kLj5F2.js";import{a as f}from"./argsTypes-BYhYzc8p.js";import"./preload-helper-PPVm8Dsz.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./16-DshuwTlR.js";import"./32-BSR_qJXu.js";import"./16-Bb4LK7s4.js";import"./32-BcvmObhx.js";import"./32-CIP6trUz.js";import"./StaticIcon-B7YP3__2.js";import"./IconFrame-CHyyB3dG.js";import"./index-AbuWGOmL.js";import"./24-D96VWq2b.js";import"./useDialogFocus-BGAGMMuh.js";import"./floating-ui.react-fKuxwpPd.js";import"./getIcon-lKcvsspS.js";import"./colorsMapping-C6bFIk14.js";import"./16-CU3_1Je5.js";import"./index-DYZ0SIN3.js";const D="Drawer-module__wrapper___WJ-XD",B={wrapper:D,"profile-drawer":"Drawer-module__profile-drawer___KNY83"},{action:m}=__STORYBOOK_MODULE_ACTIONS__,h=o=>e.jsx(u,{className:B.wrapper,alignItems:"center",justifyContent:"center",children:e.jsx(o,{})}),$={title:"Components/Drawer/Stories",component:d,decorators:[h],argTypes:f},y={controls:{disable:!0},previewTabs:{controls:{hidden:!0}}},l=o=>{const[s,r]=x.useState(!1);return e.jsxs("div",{children:[e.jsx(t,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),m("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(c,{color:"primary",children:"Содержимое Drawer"}),e.jsx(n,{label:"Имя"}),e.jsx(n,{label:"Номер"}),e.jsx(n,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(t,{type:"button",children:"Отправить"}),e.jsx(t,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};l.storyName="Выдвижная панель · Drawer";l.args={position:"right",width:"var(--drawer-default-width)",height:"var(--drawer-default-height)",disableBackdropClick:!1,isViewCloseButton:!0,overlay:!0,clickAwayEventType:"click"};const a=o=>{const[s,r]=x.useState(!1);return e.jsxs("div",{children:[e.jsx(t,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer слева"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),m("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(c,{color:"primary",children:"Drawer, открывающийся слева"}),e.jsx(n,{label:"Имя"}),e.jsx(n,{label:"Номер"}),e.jsx(n,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(t,{type:"button",children:"Отправить"}),e.jsx(t,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};a.storyName="Drawer слева";a.args={position:"left"};a.parameters=y;const i=o=>{const[s,r]=x.useState(!1);return e.jsxs("div",{children:[e.jsx(t,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer слева"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),m("drawerClosed")()},children:e.jsxs(u,{flexDirection:"column",justifyContent:"center",gap:"20px",children:[e.jsx(u,{alignItems:"center",justifyContent:"center",children:e.jsx(c,{color:"primary",children:"Drawer, открывающийся слева"})}),e.jsx(n,{label:"Имя"}),e.jsx(n,{label:"Номер"}),e.jsx(n,{label:"Почта"}),e.jsxs(u,{justifyContent:"space-between",alignItems:"center",children:[e.jsx(t,{type:"button",children:"Отправить"}),e.jsx(t,{type:"button",variant:"secondary",children:"Отменить"})]})]})})]})};i.storyName="Drawer без крестика";i.args={isViewCloseButton:!1};i.parameters=y;const p=o=>{const[s,r]=x.useState(!1);return e.jsxs("div",{children:[e.jsx(t,{type:"button",onClick:()=>r(!0),children:"Открыть Drawer c примером профиля"}),e.jsx(d,{...o,isOpen:s,onClose:()=>{r(!1),m("drawerClosed")()},className:B["profile-drawer"],children:e.jsxs(u,{flexDirection:"column",height:"100%",children:[e.jsxs(u,{flexDirection:"column",height:"100%",px:"24px",children:[e.jsx(c,{variant:"Heading3",children:"Профиль пользователя"}),e.jsxs(u,{gap:"16px",alignItems:"center",children:[e.jsx(C,{}),e.jsx(c,{variant:"Body1-Medium",children:"Иван Иванов"})]}),e.jsxs(u,{style:{display:"flex",gap:"24px",flexDirection:"column",flexGrow:"1"},children:[e.jsx(n,{pseudo:!0,label:"Email",value:"maili@mail.com"}),e.jsx(n,{pseudo:!0,label:"Должность",value:"Руководитель проекта"}),e.jsx(n,{pseudo:!0,label:"Отдел",value:"Направление ИТ базовых процессов ТОиР"}),e.jsx(n,{pseudo:!0,label:"Полномочия",value:"Не указано"})]})]}),e.jsxs(u,{style:{display:"flex",gap:"8px",borderTop:"1px solid",borderColor:"var(--unique-divider)",padding:"24px"},children:[e.jsx(t,{startIcon:e.jsx(w,{}),type:"button",children:"Редактировать"}),e.jsx(t,{type:"button",variant:"secondary",children:"Закрыть"})]})]})})]})};p.storyName="Drawer с примером профиля";p.parameters=y;const ee=["DrawerDefault","DrawerLeft","DrawerWithoutCloseButton","DrawerWithProfile"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: IDrawerProps): ReactNode => {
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
}`,...p.parameters?.docs?.source}}};export{l as DrawerDefault,a as DrawerLeft,p as DrawerWithProfile,i as DrawerWithoutCloseButton,ee as __namedExportsOrder,$ as default};
