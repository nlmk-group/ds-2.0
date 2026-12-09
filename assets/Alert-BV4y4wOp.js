import{j as t}from"./icons-Bxu0fHTk.js";import{u as c,M as d,U as f}from"./blocks-BVi8fu1i.js";import{P as u,T as x,C as m}from"./Tests-B9Lz38xR.js";import{A as p}from"./index-C91T-Jhk.js";import{r as A}from"./iframe-CnslZqWi.js";import{s,H as j,E as e}from"./Header-B-iapbzz.js";import{F as b}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as i}from"./index-COjEWgVk.js";import{a as g}from"./argsTypes-BkWK_o_F.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=41-2",v=()=>{const[r,o]=A.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(j,{title:"Alert",description:"Alert отображает статусные сообщения и предупреждения в интерфейсе. Компонент подходит для информирования пользователя о результате действия, ошибке или важном системном состоянии.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Alert",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>o(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>o(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>o(2)})]})}),Number(r)==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{description:"Варианты severity для Alert: success, error, warning и info.",code:`import { Alert } from '@nlmk/ds-2.0';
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
`,t.jsx(f,{children:t.jsx(m.Provider,{value:p,children:t.jsx(v,{})})})]})}function sr(r={}){const{wrapper:o}={...c(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(l,{...r})}):l()}function a(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{sr as default};
