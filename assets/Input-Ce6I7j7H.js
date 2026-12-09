import{j as t}from"./icons-Bxu0fHTk.js";import{u as a,M as u,U as c}from"./blocks-BVi8fu1i.js";import{P as x,T as f,C as n}from"./Tests-B9Lz38xR.js";import{I as p}from"./index-CevFCcTG.js";import{r as I}from"./iframe-CnslZqWi.js";import{s,H as h,E as e}from"./Header-B-iapbzz.js";import{F as g}from"./FigmaEmbed-BAq65vY8.js";import{T as r}from"./index-COjEWgVk.js";import{a as C}from"./argsTypes-F9ls64WR.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-CrtbBtfB.js";import"./IconFrame-DhQHX0SH.js";import"./index-zjGfe83f.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./types-CpBSVUgC.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const m="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=557-224168&m=dev",b=()=>{const[o,i]=I.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(h,{title:"Input",description:"Input используется для ввода текстовых данных в форме. Компонент поддерживает состояния валидации, размеры, иконки, многострочный режим, сброс значения и pseudo-режим.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Input",figmaLink:m}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>i(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое поле ввода.",code:`import { Input } from '@nlmk/ds-2.0';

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
`}),t.jsx(x,{argsTypes:C})]}),Number(o)===1&&t.jsx(g,{url:m}),Number(o)===2&&t.jsx(f,{componentName:"Input"})]})};function l(o){return n||d("ComponentReference",!1),n.Provider||d("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/Input/Info",component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=557-224168"},jest:["Input.test.tsx"]}}),`
`,t.jsx(c,{children:t.jsx(n.Provider,{value:p,children:t.jsx(b,{})})})]})}function Ce(o={}){const{wrapper:i}={...a(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(l,{...o})}):l()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Ce as default};
