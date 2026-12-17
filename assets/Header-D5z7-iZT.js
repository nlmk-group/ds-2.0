import{j as e}from"./icons-BVTK_0fk.js";import{u as f,M as u,U as b}from"./blocks-BVZXo54B.js";import{P as h,T as g,C as s}from"./Tests-6hm_MZZJ.js";import{H as a}from"./index-G7Na61HI.js";import{r as x}from"./iframe-CWxoAwKP.js";import{s as c,H,E as t}from"./Header-BZNi_Na9.js";import{F as j}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as C}from"./argsTypes-DdR6gwuq.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./localeMapping-Cf4j9Ek8.js";import"./colorsMapping-C6bFIk14.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const n="Header",p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",w=()=>{const[o,r]=x.useState(0),m=k=>o===k;return e.jsxs("div",{className:c.wrapper,children:[e.jsx(H,{title:n,description:"Header отображает заголовок страницы и набор управляющих действий. Компонент поддерживает навигацию назад, сервисные кнопки, дату, уведомления, хлебные крошки и пользовательский контент.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:p}),e.jsx("div",{className:c.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:m(0),onClick:()=>r(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>r(1)}),e.jsx(i.Tab,{label:"Тестирование",active:m(2),onClick:()=>r(2)})]})}),o==0&&e.jsxs(e.Fragment,{children:[e.jsx(t,{minHeight:180,description:"Базовый заголовок страницы.",code:`import { Header } from '@nlmk/ds-2.0';

export default () => (
  <Header title="Header по умолчанию" />
)`}),e.jsx(t,{minHeight:200,description:"Возврат к предыдущему экрану через showBack и onBackClick.",code:`import { Header } from '@nlmk/ds-2.0';

export default () => (
  <Header
    title='Header с кнопкой возвращения слева'
    showBack
    onBackClick={() => console.log('Back clicked')}
  />
)`}),e.jsx(t,{minHeight:180,description:"Отображение текущей даты и времени через showDate.",code:`import { Header } from '@nlmk/ds-2.0';

export default () => (
  <Header title='Header с датой и временем' showDate />
)`}),e.jsx(t,{minHeight:180,description:"Кнопка избранного с обработчиком onFavoriteClick.",code:`import { Header } from '@nlmk/ds-2.0';

export default () => (
  <Header
    title='Header с кнопкой добавления в избранное'
    showFavorite
    onFavoriteClick={() => console.log('Favorite clicked')}
  />
)`}),e.jsx(t,{minHeight:180,description:"Кнопка уведомлений с количеством непрочитанных элементов.",code:`import { Header } from '@nlmk/ds-2.0';

export default () => (
  <Header
    title='Header с кнопкой уведомления'
    showNotification
    onNotificationClick={() => console.log('Notification clicked')}
    notificationAmount={9}
  />
)`}),e.jsx(t,{description:"Интеграция с Breadcrumbs через проп breadcrumbs.",code:`import { Header, Breadcrumbs, Link } from '@nlmk/ds-2.0';

const crumbs = [
  { href: '/main', label: 'Главная' },
  { href: '/catalog', label: 'Каталог' },
  { href: '/catalog/sheet', label: 'Лист горячекатаный' }
];

export default () => (
  <Header
    title='Header с хлебными крошками'
    breadcrumbs={
      <Breadcrumbs>
        {crumbs.map(item => (
          <Breadcrumbs.Crumb key={item.href}>
            <Link href={item.href}>{item.label}</Link>
          </Breadcrumbs.Crumb>
        ))}
      </Breadcrumbs>
    }
  />
)`}),e.jsx(t,{description:"Пользовательское действие в children рядом с заголовком.",code:`import { Header, Button, IconSettingsAltOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <Header title='Header с дочерней кнопкой и хлебными крошками'>
    <Button
      type="button"
      style={{ marginRight: '25px' }}
      color="grey"
      variant="secondary"
      startIcon={<IconSettingsAltOutlined24 />}
    >
      Настройки
    </Button>
  </Header>
)`}),e.jsx(t,{minHeight:220,description:"Сервисные действия в шапке: печать, видео и сообщения.",code:`import { Header } from '@nlmk/ds-2.0';

export default () => (
  <Header
    title="Панель действий"
    showPrint
    showVideo
    showMessage
    onPrintClick={() => console.log('Print clicked')}
    onVideoClick={() => console.log('Video clicked')}
    onMessageClick={() => console.log('Message clicked')}
  />
)`}),e.jsx(t,{stacked:!0,description:"Шапка страницы с навигацией, датой и действиями.",code:`import { Header, Breadcrumbs, Link } from '@nlmk/ds-2.0';

export default () => {
  const breadcrumbsLinks = [
    { href: '/main', label: 'Главная' },
    { href: '/settings', label: 'Настройки' },
    { href: '/header', label: 'Header' }
  ];

  return (
    <Header
      title="Заголовок"
      showDate
      showPrint
      showFavorite
      showBack
      showVideo
      showMessage
      showNotification
      onPrintClick={() => console.log('Print clicked')}
      onVideoClick={() => console.log('Video clicked')}
      onMessageClick={() => console.log('Message clicked')}
      onFavoriteClick={() => console.log('Favorite clicked')}
      onBackClick={() => console.log('Back clicked')}
      onNotificationClick={() => console.log('Notification clicked')}
      notificationAmount={9}
      breadcrumbs={
        <Breadcrumbs>
          {breadcrumbsLinks.map((link, index) => (
            <Breadcrumbs.Crumb key={index}>
              <Link href={link.href}>{link.label}</Link>
            </Breadcrumbs.Crumb>
          ))}
        </Breadcrumbs>
      }
    />
  );
}`}),e.jsx(h,{argsTypes:C})]}),o==1&&e.jsx(j,{url:p}),o==2&&e.jsx(g,{componentName:n})]})};function d(o){return s||l("ComponentReference",!1),s.Provider||l("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(u,{title:"Components/Header/Info",component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434"},jest:["Header.test.tsx"]}}),`
`,e.jsx(b,{children:e.jsx(s.Provider,{value:a,children:e.jsx(w,{})})})]})}function uo(o={}){const{wrapper:r}={...f(),...o.components};return r?e.jsx(r,{...o,children:e.jsx(d,{...o})}):d()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{uo as default};
