import{j as t}from"./icons-BBmS8kV3.js";import{u as c,M as d,U as f}from"./blocks-KjokNA_c.js";import{P as u,T as x,C as m}from"./Tests-nYmf37QA.js";import{A as p}from"./index-Dw-yKEuZ.js";import{r as A}from"./iframe-BKmc9y2H.js";import{s,H as j,E as e}from"./Header-Bnd9vDEc.js";import{F as b}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as i}from"./index-C5FkhLuA.js";import{a as g}from"./argsTypes-DLpsPHzR.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=41-2",v=()=>{const[r,o]=A.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(j,{title:"Alert",description:"Alert отображает статусные сообщения и предупреждения в интерфейсе. Компонент подходит для информирования пользователя о результате действия, ошибке или важном системном состоянии.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Alert",figmaLink:n}),t.jsx("div",{className:s.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>o(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>o(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>o(2)})]})}),Number(r)==0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{description:"Варианты severity для Alert: success, error, warning и info.",code:`import { Alert } from '@nlmk/ds-2.0';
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
`,t.jsx(f,{children:t.jsx(m.Provider,{value:p,children:t.jsx(v,{})})})]})}function ar(r={}){const{wrapper:o}={...c(),...r.components};return o?t.jsx(o,{...r,children:t.jsx(l,{...r})}):l()}function a(r,o){throw new Error("Expected "+(o?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ar as default};
