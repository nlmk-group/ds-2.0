import{j as t}from"./icons-BVTK_0fk.js";import{u as c,M as d,U as f}from"./blocks-BVZXo54B.js";import{P as u,T as x,C as m}from"./Tests-6hm_MZZJ.js";import{A as p}from"./index-DgV61OC9.js";import{r as A}from"./iframe-CWxoAwKP.js";import{s,H as j,E as e}from"./Header-BZNi_Na9.js";import{F as b}from"./FigmaEmbed-CYXHmJoM.js";/* empty css               */import{T as i}from"./index-3GPezEHN.js";import{a as g}from"./argsTypes-B99QuDU_.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=41-2",v=()=>{const[r,o]=A.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(j,{title:"Alert",description:"Alert отображает статусные сообщения и предупреждения в интерфейсе. Компонент подходит для информирования пользователя о результате действия, ошибке или важном системном состоянии.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Alert",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>o(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>o(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>o(2)})]})}),Number(r)==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{description:"Варианты severity для Alert: success, error, warning и info.",code:`import { Alert } from '@nlmk/ds-2.0';
import { Box } from '@nlmk/ds-2.0';

export default () =>(
  <Box display="flex" flexDirection="column" gap={12} width="100%">
    <Alert title="Успешная операция" severity="success" />
    <Alert title="Ошибка сохранения" severity="error" />
    <Alert title="Нужно проверить данные" severity="warning" />
    <Alert title="Системное сообщение" severity="info" />
  </Box>
)`}),t.jsx(e,{description:"Добавление контента в Alert через children.",code:`import { Alert } from '@nlmk/ds-2.0';

export default () =>(
  <Alert severity="warning" title="Проверьте перед отправкой">
    <ul style={{ margin: 0, paddingLeft: 16 }}>
      <li>Заполните обязательные поля</li>
      <li>Проверьте формат даты</li>
      <li>Убедитесь, что документ приложен</li>
    </ul>
  </Alert>
)`}),t.jsx(e,{description:"Отображение кнопки закрытия через обработчик close.",code:`
import { Alert } from '@nlmk/ds-2.0';

const App = () => (
  <Alert
    severity="info"
    close={() => alert('Alert закрыт')}
    title="Оповещение с кнопкой закрытия"
  />
)
export default App
`}),t.jsx(e,{description:"Добавление пользовательского действия через свойство action.",code:`
import { Alert, Button, IconDeleteBinOutlined24 } from '@nlmk/ds-2.0';

const App = () => (
  <Alert
    severity="error"
    action={
      <Button
        type="button"
        color="ghost"
        variant="secondary"
        iconButton={
          <IconDeleteBinOutlined24
            htmlColor='var(--error-red-600)'
          />
        }
        onClick={() => confirm('Подтвердите удаление')}
      />
    }
    title="Оповещение с действием"
  >
    Запись будет удалена без возможности восстановления.
  </Alert>
)
export default App
`}),t.jsx(e,{description:"Кастомизация внешнего вида Alert через className.",code:`
import { Alert } from '@nlmk/ds-2.0';

const App = () => (
  <Alert
    className="custom-alert"
    severity="success"
    title="Стилизация через className"
  >
    Переопределите цвета и отступы в вашем CSS-классе.
  </Alert>
)
export default App
`}),t.jsx(u,{argsTypes:g})]}),Number(r)==1&&t.jsx(b,{url:n}),Number(r)==2&&t.jsx(x,{componentName:"Alert"})]})};function l(r){return m||a("ComponentReference",!1),m.Provider||a("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(d,{title:"Components/Alert/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=41-2"},jest:["Alert.test.tsx"]}}),`
`,t.jsx(f,{children:t.jsx(m.Provider,{value:p,children:t.jsx(v,{})})})]})}function cr(r={}){const{wrapper:o}={...c(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(l,{...r})}):l()}function a(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{cr as default};
