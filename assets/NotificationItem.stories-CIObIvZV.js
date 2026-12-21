import{j as e,R as d}from"./iframe-Ck4Gbl0L.js";import{E as f}from"./index-AbuWGOmL.js";import"./index-lLQtHwYX.js";import{B as a}from"./index-t2bI77_m.js";import"./index-B_jgpl5Z.js";import{H as T}from"./index-DKFTc2sY.js";import"./index-BycpSs2U.js";import{N as c}from"./index-CMsOnsh7.js";import{T as C,E as I}from"./index-B_kLj5F2.js";import{g as N}from"./styles.module-G7Q0mNs_.js";import{a as B}from"./argsTypes-CudM0Tk-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-HRl3pzl6.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./24-DQX7EHZY.js";import"./24-UG8KiKU8.js";import"./24-CTSP4-Ms.js";import"./24-Do6BiH46.js";import"./colorsMapping-C6bFIk14.js";import"./sizesMapping-D8QavrGc.js";import"./24-DgUUG1Py.js";import"./24-B3wAcSfC.js";import"./24-CNqRuhVx.js";const D=m=>e.jsx(a,{alignItems:"flex-start",justifyContent:"center",st:{minHeight:"300px",marginTop:"40px",borderRadius:"10px",overflow:"visible"},className:N.wrapper,children:e.jsx(m,{})}),te={title:"Components/NotificationItem/Stories",component:c,decorators:[D],argTypes:B},i=m=>e.jsx(a,{flexDirection:"column",gap:4,maxWidth:270,children:e.jsx(c,{...m})});i.storyName="Уведомление · NotificationItem";i.args={label:"Отпуска и отгулы",count:4,badgeColor:f.error,active:!1};const l=()=>e.jsxs(a,{flexDirection:"column",gap:4,maxWidth:270,children:[e.jsx(c,{label:"Обучение и развитие",count:0}),e.jsx(c,{label:"Заявки и обращения",count:0}),e.jsx(c,{label:"Корпоративные новости",count:0})]});l.storyName="NotificationItem без уведомлений";l.parameters={controls:{disable:!0}};const s=()=>{const[m,b]=d.useState(!1),E=d.useRef(null),o=d.useRef(null);d.useEffect(()=>{const t=document.querySelector('[data-testid="HEADER_NOTIFICATION"]'),r=document.querySelector('[data-testid="HEADER_NOTIFICATION_AMOUNT"]');if(!t)return;const g=t.style.cursor,h=r?.style.pointerEvents??"";t.style.cursor="pointer",r&&(r.style.pointerEvents="none");const x=(n,p,u)=>!!u&&n>=u.left&&n<=u.right&&p>=u.top&&p<=u.bottom,y=n=>{const p=t.getBoundingClientRect(),u=r?.getBoundingClientRect(),v=E.current?.getBoundingClientRect();x(n.clientX,n.clientY,p)||x(n.clientX,n.clientY,u)||x(n.clientX,n.clientY,v)?(o.current&&(clearTimeout(o.current),o.current=null),b(!0)):o.current||(o.current=setTimeout(()=>{b(!1),o.current=null},200))};return document.addEventListener("mousemove",y),()=>{document.removeEventListener("mousemove",y),t.style.cursor=g,r&&(r.style.pointerEvents=h),o.current&&clearTimeout(o.current)}},[]);const R=[{label:"Требуется сделать",count:2,badgeColor:f.error},{label:"Важно ознакомиться",count:7,badgeColor:f.error},{label:"Для информации",count:115,badgeColor:f.brand}];return e.jsxs(a,{st:{position:"relative",width:"100%"},children:[e.jsx(T,{title:"Портал сотрудника",showNotification:!0,notificationAmount:115}),m&&e.jsx("div",{ref:E,style:{position:"absolute",top:"100%",right:0,zIndex:1100},children:e.jsxs(a,{flexDirection:"column",gap:4,st:{padding:"8px 0",minWidth:270,background:"var(--steel-10)",borderRadius:8,boxShadow:"0 2px 8px rgba(0, 0, 0, 0.25)"},children:[e.jsx(a,{st:{padding:"6px 12px"},children:e.jsx(C,{variant:I.Heading4,children:"Уведомления"})}),R.map((t,r)=>e.jsx(c,{label:t.label,count:t.count,badgeColor:t.badgeColor,onClick:g=>console.log("Click:",g,r)},t.label))]})})]})};s.storyName="Сборка панели с Header";s.parameters={controls:{disable:!0}};const ne=["DefaultNotificationItem","NotificationItemEmpty","NotificationItemWithHeader"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(argTypes: INotificationItemProps) => {
  return <Box flexDirection="column" gap={4} maxWidth={270}>
      <NotificationItem {...argTypes} />
    </Box>;
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  return <Box flexDirection="column" gap={4} maxWidth={270}>
      <NotificationItem label="Обучение и развитие" count={0} />
      <NotificationItem label="Заявки и обращения" count={0} />
      <NotificationItem label="Корпоративные новости" count={0} />
    </Box>;
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const [showPanel, setShowPanel] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => {
    const bell = document.querySelector('[data-testid="HEADER_NOTIFICATION"]') as HTMLElement | null;
    const amount = document.querySelector('[data-testid="HEADER_NOTIFICATION_AMOUNT"]') as HTMLElement | null;
    if (!bell) return;
    const prevBellCursor = bell.style.cursor;
    const prevAmountPointer = amount?.style.pointerEvents ?? '';
    bell.style.cursor = 'pointer';
    if (amount) {
      amount.style.pointerEvents = 'none';
    }
    const pointInRect = (x: number, y: number, rect?: DOMRect) => !!rect && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
    const handleMove = (e: MouseEvent) => {
      const bellRect = bell.getBoundingClientRect();
      const amountRect = amount?.getBoundingClientRect();
      const panelRect = panelRef.current?.getBoundingClientRect();
      const inside = pointInRect(e.clientX, e.clientY, bellRect) || pointInRect(e.clientX, e.clientY, amountRect) || pointInRect(e.clientX, e.clientY, panelRect);
      if (inside) {
        if (closeTimer.current) {
          clearTimeout(closeTimer.current);
          closeTimer.current = null;
        }
        setShowPanel(true);
      } else if (!closeTimer.current) {
        closeTimer.current = setTimeout(() => {
          setShowPanel(false);
          closeTimer.current = null;
        }, 200);
      }
    };
    document.addEventListener('mousemove', handleMove);
    return () => {
      document.removeEventListener('mousemove', handleMove);
      bell.style.cursor = prevBellCursor;
      if (amount) amount.style.pointerEvents = prevAmountPointer;
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);
  const items = [{
    label: 'Требуется сделать',
    count: 2,
    badgeColor: EBadgeColors.error
  }, {
    label: 'Важно ознакомиться',
    count: 7,
    badgeColor: EBadgeColors.error
  }, {
    label: 'Для информации',
    count: 115,
    badgeColor: EBadgeColors.brand
  }];
  return <Box st={{
    position: 'relative',
    width: '100%'
  }}>
      <Header title="Портал сотрудника" showNotification notificationAmount={115} />
      {showPanel && <div ref={panelRef} style={{
      position: 'absolute',
      top: '100%',
      right: 0,
      zIndex: 1100
    }}>
          <Box flexDirection="column" gap={4} st={{
        padding: '8px 0',
        minWidth: 270,
        background: 'var(--steel-10)',
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25)'
      }}>
            <Box st={{
          padding: '6px 12px'
        }}>
              <Typography variant={ETypographyVariants.Heading4}>Уведомления</Typography>
            </Box>
            {items.map((item, idx) => <NotificationItem key={item.label} label={item.label} count={item.count} badgeColor={item.badgeColor} onClick={(value: string) => console.log('Click:', value, idx)} />)}
          </Box>
        </div>}
    </Box>;
}`,...s.parameters?.docs?.source}}};export{i as DefaultNotificationItem,l as NotificationItemEmpty,s as NotificationItemWithHeader,ne as __namedExportsOrder,te as default};
