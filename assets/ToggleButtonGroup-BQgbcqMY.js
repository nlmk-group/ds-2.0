import{j as t}from"./icons-BBmS8kV3.js";import{u as d,M as T,U as B}from"./blocks-KjokNA_c.js";import{P as b,T as f,C as l}from"./Tests-nYmf37QA.js";import{T as p}from"./index-Ch2_mrWT.js";import{r as x}from"./iframe-BKmc9y2H.js";import{s as u,H as L,E as r}from"./Header-Bnd9vDEc.js";import{F as G}from"./FigmaEmbed-BM6GO43p.js";/* empty css               */import{T as n}from"./index-C5FkhLuA.js";import{a as j}from"./argsTypes-aIATyjuF.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./index-CT-jhm8M.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./sizesMapping-D8QavrGc.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const g="ToggleButtonGroup",s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27629",v=()=>{const[o,e]=x.useState(0),i=c=>o===c;return t.jsxs("div",{className:u.wrapper,children:[t.jsx(L,{title:g,description:"ToggleButtonGroup объединяет переключаемые кнопки для выбора одного активного варианта. Поддерживает размеры, disabled-состояния, иконки, тултипы и бейджи.",isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${g}`,figmaLink:s}),t.jsx("div",{className:u.tabs,children:t.jsxs(n,{children:[t.jsx(n.Tab,{label:"Разработчику",active:i(0),onClick:()=>e(0)}),t.jsx(n.Tab,{label:"Дизайнеру",active:i(1),onClick:()=>e(1)}),t.jsx(n.Tab,{label:"Тестирование",active:i(2),onClick:()=>e(2)})]})}),o==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовая группа переключателей с одним активным вариантом.",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';
import { useState } from 'react';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  const [selected, setSelected] = useState<'plus' | 'result' | 'minus'>('plus');

  return (
    <ToggleButtonGroup>
      <ToggleButton active={selected === 'plus'} onClick={() => setSelected('plus')}>
        <ToggleButton.Label>Плюс</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton active={selected === 'result'} onClick={() => setSelected('result')}>
        <ToggleButton.Label>Результат</ToggleButton.Label>
      </ToggleButton>
      <ToggleButton active={selected === 'minus'} onClick={() => setSelected('minus')}>
        <ToggleButton.Label>Минус</ToggleButton.Label>
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default App;
`}),t.jsx(r,{description:"Размеры группы через `size`",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <ToggleButtonGroup size="m">
        <ToggleButton active={true}>
          <ToggleButton.Label>Размер m</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton>
          <ToggleButton.Label>Опция</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup size="s">
        <ToggleButton active={true}>
          <ToggleButton.Label>Размер s</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton>
          <ToggleButton.Label>Опция</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
};

export default App;
`}),t.jsx(r,{description:"Сценарии блокировки через `disabled` для всей группы и отдельных кнопок.",code:`import { ToggleButtonGroup } from '@nlmk/ds-2.0';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <ToggleButtonGroup disabled={true}>
        <ToggleButton active={true}>
          <ToggleButton.Label>Вся группа disabled</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton>
          <ToggleButton.Label>Опция</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>

      <ToggleButtonGroup>
        <ToggleButton active={true}>
          <ToggleButton.Label>Активная</ToggleButton.Label>
        </ToggleButton>
        <ToggleButton disabled={true}>
          <ToggleButton.Label>Только эта кнопка disabled</ToggleButton.Label>
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
};

export default App;
`}),t.jsx(r,{description:"Использование иконок, тултипа и бейджа в группе.",code:`import { ToggleButtonGroup, IconAddPlusCircleOutlined24, IconDeleteMinusOutlined24 } from '@nlmk/ds-2.0';

const { Button: ToggleButton } = ToggleButtonGroup;

const App = () => {
  return (
    <ToggleButtonGroup>
      <ToggleButton active={true}>
        <ToggleButton.Icon>
          <IconAddPlusCircleOutlined24 />
        </ToggleButton.Icon>
        <ToggleButton.Label>Создать</ToggleButton.Label>
        <ToggleButton.Badge>3</ToggleButton.Badge>
      </ToggleButton>
      <ToggleButton>
        <ToggleButton.Tooltip description="Проверить выбранные изменения" placement="bottom">
          <ToggleButton.Label>Проверка</ToggleButton.Label>
        </ToggleButton.Tooltip>
      </ToggleButton>
      <ToggleButton>
        <ToggleButton.Icon>
          <IconDeleteMinusOutlined24 />
        </ToggleButton.Icon>
        <ToggleButton.Label>Удалить</ToggleButton.Label>
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default App;
`}),t.jsx(b,{argsTypes:j})]}),o==1&&t.jsx(G,{url:s}),o==2&&t.jsx(f,{componentName:g})]})};function m(o){return l||a("ComponentReference",!1),l.Provider||a("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(T,{title:"Components/ToggleButtonGroup/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=248-27629"},jest:["ToggleButtonGroup.test.tsx"]}}),`
`,t.jsx(B,{children:t.jsx(l.Provider,{value:p,children:t.jsx(v,{})})})]})}function fo(o={}){const{wrapper:e}={...d(),...o.components};return e?t.jsx(e,{...o,children:t.jsx(m,{...o})}):m()}function a(o,e){throw new Error("Expected "+(e?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{fo as default};
