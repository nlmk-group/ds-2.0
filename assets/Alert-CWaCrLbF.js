import{j as t}from"./icons-CTa7H593.js";import{u as c,M as d,U as f}from"./blocks-BmaaZSto.js";import{P as u,T as x,C as m}from"./Tests-B3vUAEZ5.js";import{A as p}from"./index-D0hev2kY.js";import{r as A}from"./iframe-CKMXUIBj.js";import{s,H as j,E as e}from"./Header-DskoMHD-.js";import{F as b}from"./FigmaEmbed-DoTuYw3g.js";/* empty css               */import{T as i}from"./index-CnWro7GK.js";import{a as g}from"./argsTypes-HgLlAEpj.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./StaticIcon-B4gjS62y.js";import"./IconFrame-8ncqHy29.js";import"./usePreviewTheme-DtjFOi_c.js";import"./types-CpBSVUgC.js";import"./index-BrS_5WaB.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-DinipDe0.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=41-2",v=()=>{const[r,o]=A.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(j,{title:"Alert",description:"Alert отображает статусные сообщения и предупреждения в интерфейсе. Компонент подходит для информирования пользователя о результате действия, ошибке или важном системном состоянии.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Alert",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>o(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>o(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>o(2)})]})}),Number(r)==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{description:"Варианты severity для Alert: success, error, warning и info.",code:`import { Alert } from '@nlmk/ds-2.0';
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
