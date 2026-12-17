import{j as t}from"./icons-BVTK_0fk.js";import{u as a,M as u,U as c}from"./blocks-BVZXo54B.js";import{P as x,T as f,C as p}from"./Tests-6hm_MZZJ.js";import{I as n}from"./index-iVOMVOaX.js";import{r as I}from"./iframe-CWxoAwKP.js";import{s,H as h,E as e}from"./Header-BZNi_Na9.js";import{F as g}from"./FigmaEmbed-CYXHmJoM.js";import{T as r}from"./index-3GPezEHN.js";import{a as C}from"./argsTypes-BC6Wuy4X.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./colorsMapping-C6bFIk14.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-srW8AnuV.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const m="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=557-224168&m=dev",b=()=>{const[o,i]=I.useState(0);return t.jsxs("div",{className:s.wrapper,children:[t.jsx(h,{title:"Input",description:"Input используется для ввода текстовых данных в форме. Компонент поддерживает состояния валидации, размеры, иконки, многострочный режим, сброс значения и pseudo-режим.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Input",figmaLink:m}),t.jsx("div",{className:s.tabs,children:t.jsxs(r,{children:[t.jsx(r.Tab,{label:"Разработчику",active:Number(o)===0,onClick:()=>i(0)}),t.jsx(r.Tab,{label:"Дизайнеру",active:Number(o)===1,onClick:()=>i(1)}),t.jsx(r.Tab,{label:"Тестирование",active:Number(o)===2,onClick:()=>i(2)})]})}),Number(o)===0&&t.jsxs(t.Fragment,{children:[t.jsx(e,{minHeight:200,description:"Базовое поле ввода.",code:`import { Input } from '@nlmk/ds-2.0';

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
`,t.jsx(c,{children:t.jsx(p.Provider,{value:n,children:t.jsx(b,{})})})]})}function ve(o={}){const{wrapper:i}={...a(),...o.components};return i?t.jsx(i,{...o,children:t.jsx(l,{...o})}):l()}function d(o,i){throw new Error("Expected "+(i?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ve as default};
