import{j as t}from"./icons-BBmS8kV3.js";import{u as a,M as u,U as c}from"./blocks-KjokNA_c.js";import{P as x,T as f,C as p}from"./Tests-nYmf37QA.js";import{I as n}from"./index-D41EM2V7.js";import{r as I}from"./iframe-BKmc9y2H.js";import{s,H as h,E as e}from"./Header-Bnd9vDEc.js";import{F as g}from"./FigmaEmbed-BM6GO43p.js";import{T as r}from"./index-C5FkhLuA.js";import{a as C}from"./argsTypes-Cdyp3GNP.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-DsLzs5ST.js";import"./IconFrame-VQdVOthk.js";import"./index-DvpFdfnw.js";import"./usePreviewTheme-dlrDYzvm.js";import"./types-CpBSVUgC.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const m="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=557-224168&m=dev",b=()=>{const[o,i]=I.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(h,{title:"Input",description:"Input используется для ввода текстовых данных в форме. Компонент поддерживает состояния валидации, размеры, иконки, многострочный режим, сброс значения и pseudo-режим.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Input",figmaLink:m}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>i(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое поле ввода.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Поле с меткой через label.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input label="Наименование" />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Метка и вспомогательный текст через helperText.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input label="Наименование" helperText="Введите наименование материала" />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Заблокированное состояние поля.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input disabled value="Disabled Input" />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Состояние ошибки через color=error.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input color="error" helperText="Проверьте введённое значение" />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Предупреждающее состояние через color=warning.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input color="warning" helperText="Требуется проверка" />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Состояние успеха через color=success.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input color="success" helperText="Данные сохранены" />
  </>
);
`}),t.jsx(e,{minHeight:260,description:"Иконка и кнопка сброса значения.",code:`import { useState } from 'react';
import { Input, IconSearchOutlined24 } from '@nlmk/ds-2.0';

const App = () => {
  const [value, setValue] = useState('Поисковый запрос');

  return (
    <Input
      label="Поиск"
      value={value}
      icon={<IconSearchOutlined24 />}
      reset
      onChange={e => setValue(e.target.value)}
      onReset={() => setValue('')}
    />
  );
};

export default App;
`}),t.jsx(e,{minHeight:240,description:"Размеры Input и обязательное поле через required.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <div style={{ display: 'grid', gap: '12px' }}>
    <Input size="m" label="Размер m" required />
    <Input size="s" label="Размер s" />
    <Input size="xs" label="Размер xs" />
  </div>
);
`}),t.jsx(e,{minHeight:220,description:"Цветной фон поля через colored.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <Input
    label="Input с цветным фоном"
    value="Текст в поле"
    helperText="Подходит для выделения важных полей."
    colored
    readOnly
  />
);
`}),t.jsx(e,{minHeight:200,description:"Многострочный режим textarea.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input multiline />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Многострочный режим с ручным изменением размера.",code:`import { Input } from '@nlmk/ds-2.0';

export default () => (
  <>
    <Input multiline resize />
  </>
);
`}),t.jsx(e,{minHeight:200,description:"Иконка слева внутри инпута через startIcon.",code:`import { Input, IconSearchOutlined24 } from '@nlmk/ds-2.0';

export default () => (
  <Input
    label="Поиск"
    startIcon={<IconSearchOutlined24 htmlColor="var(--steel-70)" />}
    placeholder="Введите запрос"
  />
)`}),t.jsx(e,{minHeight:240,description:"Иконка-подсказка справа от инпута. Размещается рядом с компонентом через flex-контейнер Box.",code:`import { Box, Input, IconInfoOutlined24, Tooltip } from '@nlmk/ds-2.0';

export default () => (
  <Box display="flex" alignItems="center" gap={8} width={320}>
    <Box display="block" gap={0} st={{ flex: 1, minWidth: 0 }}>
      <Input label="Электронная почта" placeholder="steel@nlmk.com" />
    </Box>
    <Box display="flex" st={{ lineHeight: 0 }}>
      <Tooltip description="Введите корпоративную почту вида steel@nlmk.com">
        <IconInfoOutlined24 htmlColor="var(--steel-70)" />
      </Tooltip>
    </Box>
  </Box>
)`}),t.jsx(e,{minHeight:280,description:"Иконка-подсказка справа от textarea. Иконка выровнена по верхнему краю через alignItems flex-start.",code:`import { Box, Input, IconInfoOutlined24, Tooltip } from '@nlmk/ds-2.0';

export default () => (
  <Box display="flex" alignItems="flex-start" gap={8} width={320}>
    <Box display="block" gap={0} st={{ flex: 1, minWidth: 0 }}>
      <Input multiline label="Наименование" />
    </Box>
    <Box display="flex" st={{ lineHeight: 0 }}>
      <Tooltip description="Подсказка к полю ввода">
        <IconInfoOutlined24 htmlColor="var(--steel-70)" />
      </Tooltip>
    </Box>
  </Box>
)`}),t.jsx(e,{minHeight:350,description:"Переключение в pseudo-режим через проп pseudo.",code:`import { useState, SetStateAction } from 'react';
import { Input, Button } from '@nlmk/ds-2.0';

const App = () => {
    const [isPseudo, setIsPseudo] = useState(false);
    const [innerValue, setInnerValue] = useState('value');

    const handleChange = (e: { target: { value: SetStateAction<string> } }) => {
        setInnerValue(e.target.value);
    };

    return (
        <>
            <div style={{display: 'flex', flexDirection: 'column'}}>
                <Input pseudo={isPseudo} value={innerValue} label='Наименование' onChange={handleChange} />
                <Button type="button" onClick={() => setIsPseudo(!isPseudo)} style={{ marginTop: '10px' }}>
                    Переключить
                </Button>
            </div>
        </>
    );
};

export default App;
`}),t.jsx(x,{argsTypes:C})]}),Number(o)===1&&t.jsx(g,{url:m}),Number(o)===2&&t.jsx(f,{componentName:"Input"})]})};function l(o){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/Input/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=557-224168"},jest:["Input.test.tsx"]}}),`
`,t.jsx(c,{children:t.jsx(p.Provider,{value:n,children:t.jsx(b,{})})})]})}function ke(o={}){const{wrapper:i}={...a(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(l,{...o})}):l()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ke as default};
