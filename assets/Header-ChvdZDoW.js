import{j as e}from"./icons-Bxu0fHTk.js";import{u as f,M as u,U as b}from"./blocks-BVi8fu1i.js";import{P as h,T as g,C as s}from"./Tests-B9Lz38xR.js";import{H as a}from"./index-BYkS-IIt.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as c,H,E as t}from"./Header-B-iapbzz.js";import{F as j}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as C}from"./argsTypes-DdR6gwuq.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./localeMapping-Cf4j9Ek8.js";import"./colorsMapping-C6bFIk14.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="Header",p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",w=()=>{const[o,r]=x.useState(0),m=k=>o===k;return e.jsxs("div",{className:c.wrapper,children:[e.jsx(H,{title:n,description:"Header отображает заголовок страницы и набор управляющих действий. Компонент поддерживает навигацию назад, сервисные кнопки, дату, уведомления, хлебные крошки и пользовательский контент.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:p}),e.jsx("div",{className:c.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:m(0),onClick:()=>r(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>r(1)}),e.jsx(i.Tab,{label:"Тестирование",active:m(2),onClick:()=>r(2)})]})}),o==0&&e.jsxs(e.Fragment,{children:[e.jsx(t,{minHeight:180,description:"Базовый заголовок страницы.",code:`import { Header } from '@nlmk/ds-2.0';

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
`,e.jsx(b,{children:e.jsx(s.Provider,{value:a,children:e.jsx(w,{})})})]})}function po(o={}){const{wrapper:r}={...f(),...o.components};return r?e.jsx(r,{...o,children:e.jsx(d,{...o})}):d()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{po as default};
