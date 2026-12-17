import{j as e}from"./icons-CTa7H593.js";import{u as f,M as u,U as b}from"./blocks-BmaaZSto.js";import{P as h,T as g,C as s}from"./Tests-B3vUAEZ5.js";import{H as a}from"./index-CLG_mOBE.js";import{r as x}from"./iframe-CKMXUIBj.js";import{s as c,H,E as t}from"./Header-DskoMHD-.js";import{F as j}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as C}from"./argsTypes-DdR6gwuq.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./localeMapping-Cf4j9Ek8.js";import"./colorsMapping-C6bFIk14.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const n="Header",p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",w=()=>{const[o,r]=x.useState(0),m=k=>o===k;return e.jsxs("div",{className:c.wrapper,children:[e.jsx(H,{title:n,description:"Header отображает заголовок страницы и набор управляющих действий. Компонент поддерживает навигацию назад, сервисные кнопки, дату, уведомления, хлебные крошки и пользовательский контент.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:p}),e.jsx("div",{className:c.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:m(0),onClick:()=>r(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>r(1)}),e.jsx(i.Tab,{label:"Тестирование",active:m(2),onClick:()=>r(2)})]})}),o==0&&e.jsxs(e.Fragment,{children:[e.jsx(t,{minHeight:180,description:"Базовый заголовок страницы.",code:`import { Header } from '@nlmk/ds-2.0';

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
