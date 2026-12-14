import{j as e}from"./icons-BBmS8kV3.js";import{u as f,M as u,U as b}from"./blocks-KjokNA_c.js";import{P as h,T as g,C as s}from"./Tests-nYmf37QA.js";import{H as a}from"./index-BPdaOjRW.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s as c,H,E as t}from"./Header-Bnd9vDEc.js";import{F as j}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import{a as C}from"./argsTypes-DdR6gwuq.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./localeMapping-Cf4j9Ek8.js";import"./colorsMapping-C6bFIk14.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="Header",p="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=315-23434",w=()=>{const[o,r]=x.useState(0),m=k=>o===k;return e.jsxs("div",{className:c.wrapper,children:[e.jsx(H,{title:n,description:"Header отображает заголовок страницы и набор управляющих действий. Компонент поддерживает навигацию назад, сервисные кнопки, дату, уведомления, хлебные крошки и пользовательский контент.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${n}`,figmaLink:p}),e.jsx("div",{className:c.tabs,children:e.jsxs(i,{children:[e.jsx(i.Tab,{label:"Разработчику",active:m(0),onClick:()=>r(0)}),e.jsx(i.Tab,{label:"Дизайнеру",active:m(1),onClick:()=>r(1)}),e.jsx(i.Tab,{label:"Тестирование",active:m(2),onClick:()=>r(2)})]})}),o==0&&e.jsxs(e.Fragment,{children:[e.jsx(t,{minHeight:180,description:"Базовый заголовок страницы.",code:`import { Header } from '@nlmk/ds-2.0';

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
`,e.jsx(b,{children:e.jsx(s.Provider,{value:a,children:e.jsx(w,{})})})]})}function fo(o={}){const{wrapper:r}={...f(),...o.components};return r?e.jsx(r,{...o,children:e.jsx(d,{...o})}):d()}function l(o,r){throw new Error("Expected "+(r?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{fo as default};
