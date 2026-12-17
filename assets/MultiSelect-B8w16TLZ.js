import{j as e}from"./icons-BVTK_0fk.js";import{u as S,M as f,U as M}from"./blocks-BVZXo54B.js";import{P as C,T as k,C as a}from"./Tests-6hm_MZZJ.js";import{M as r}from"./index-DibARx3n.js";import{r as I}from"./iframe-CWxoAwKP.js";import{s as n,H as T,E as i}from"./Header-BZNi_Na9.js";import{F as j}from"./FigmaEmbed-CYXHmJoM.js";import{T as p}from"./index-3GPezEHN.js";import{a as A}from"./argsTypes-Xyfpcr8-.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./StaticIcon-CiSCxXGY.js";import"./IconFrame-CzrjDn7i.js";import"./index-srW8AnuV.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./usePresentation-vVQKMggN.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-CTM0uotH.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./generateUUID-M57HTP56.js";import"./usePreviewTheme-6A-8qGA2.js";import"./types-CpBSVUgC.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BZMHXrPf.js";import"./index-C_jNUwkt.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const s="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-248397",B="https://github.com/nlmk-group/ds-2.0/tree/main/src/components/MultiSelect",O=()=>{const[t,o]=I.useState(0),l=`const options = [
  { value: 'steel', label: 'Высокопрочная низколегированная сталь' },
  { value: 'aluminum', label: 'Алюминий' },
  { value: 'copper', label: 'Медь', disabled: true },
  { value: 'nickel', label: 'Никель' },
  { value: 'zinc', label: 'Цинк' },
  { value: 'lead', label: 'Свинец' },
  { value: 'tin', label: 'Олово' }
  ];`,c=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>([]);
  return (
    <MultiSelect value={value} onChange={setValue} label="Мультивыбор">
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <Box alignItems="center" gap="8px">
            <Checkbox 
              checked={value.includes(option.value)} 
              disabled={option.disabled}
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`,d=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>([]);
  return (
    <MultiSelect value={value} onChange={setValue} label="MultiSelect с поиском" searchable>
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <Box alignItems="center" gap="8px">
            <Checkbox 
              checked={value.includes(option.value)} 
              disabled={option.disabled}
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`,b=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>([]);
  return (
    <MultiSelect value={value} onChange={setValue} label="Недоступно" disabled>
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label}>
          <Box alignItems="center" gap="8px">
            <Checkbox 
              checked={value.includes(option.value)} 
              disabled
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`,v=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>([]);
  return (
    <MultiSelect value={value} onChange={setValue} label="С кнопкой выбрать все" showSelectAll>
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <Box alignItems="center" gap="8px">
            <Checkbox 
              checked={value.includes(option.value)} 
              disabled={option.disabled}
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`,h=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>([]);
  return (
    <MultiSelect value={value} onChange={setValue} label="С очисткой поиска" searchable clearSearchOnSelect>
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <Box alignItems="center" gap="8px">
            <Checkbox 
              checked={value.includes(option.value)} 
              disabled={option.disabled}
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`,x=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>(['steel', 'aluminum']);
  return (
    <MultiSelect value={value} onChange={setValue} label="С кнопкой сброса" reset onReset={() => setValue([])}>
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <Box alignItems="center" gap="8px">
            <Checkbox 
              checked={value.includes(option.value)} 
              disabled={option.disabled}
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`,g=`
  import { MultiSelect } from '@nlmk/ds-2.0';
  import { useState } from 'react';

const App = () => {
  const [value, setValue] = useState<Array<string | number>>([]);
  return (
    <MultiSelect value={value} onChange={setValue} label="Пустой MultiSelect">
      {/* No options */}
    </MultiSelect>
  );
};
export default App;
`,y=`
  import { Box, Checkbox, MultiSelect, OptionItem, Typography } from '@nlmk/ds-2.0';
  import { useState } from 'react';

${l}

const App = () => {
  const [value, setValue] = useState<Array<string | number>>(['steel', 'aluminum', 'nickel']);
  return (
    <MultiSelect
      value={value}
      onChange={setValue}
      label="Настройка отображения выбранных значений"
      valueSeparator=" | "
      allSelectedText="Выбраны все металлы"
      withPortal
      portalContainerId="root"
    >
      {options.map((option) => (
        <OptionItem key={option.value} value={option.value} label={option.label} disabled={option.disabled}>
          <Box alignItems="center" gap="8px">
            <Checkbox
              checked={value.includes(option.value)}
              disabled={option.disabled}
              onChange={() => {}}
              style={{ pointerEvents: 'none' }}
            />
            <Typography variant="Body1-Medium">{option.label}</Typography>
          </Box>
        </OptionItem>
      ))}
    </MultiSelect>
  );
};
export default App;
`;return e.jsxs("div",{className:n.wrapper,children:[e.jsx(T,{title:"MultiSelect",description:"MultiSelect предоставляет выбор нескольких значений из списка с поддержкой поиска, массового выбора и настройки отображения выбранных элементов.",isStable:!0,codeLink:B,figmaLink:s}),e.jsx("div",{className:n.tabs,children:e.jsxs(p,{children:[e.jsx(p.Tab,{label:"Разработчику",active:Number(t)===0,onClick:()=>o(0)}),e.jsx(p.Tab,{label:"Дизайнеру",active:Number(t)===1,onClick:()=>o(1)}),e.jsx(p.Tab,{label:"Тестирование",active:Number(t)===2,onClick:()=>o(2)})]})}),Number(t)===0&&e.jsxs(e.Fragment,{children:[e.jsx(i,{minHeight:500,description:"Базовый мультивыбор значений.",code:c}),e.jsx(i,{minHeight:500,description:"Поиск по доступным значениям через searchable.",code:d}),e.jsx(i,{minHeight:500,description:"Заблокированное состояние компонента.",code:b}),e.jsx(i,{minHeight:500,description:"Массовый выбор через showSelectAll.",code:v}),e.jsx(i,{minHeight:500,description:"Очистка поискового запроса после выбора через clearSearchOnSelect.",code:h}),e.jsx(i,{minHeight:500,description:"Сброс выбранных значений через reset и onReset.",code:x}),e.jsx(i,{minHeight:500,description:"Настройка отображения выбранных значений и рендер меню через портал.",code:y}),e.jsx(i,{minHeight:500,description:"Состояние компонента без доступных опций.",code:g}),e.jsx(C,{argsTypes:A})]}),Number(t)===1&&e.jsx(j,{url:s}),Number(t)===2&&e.jsx(k,{componentName:"MultiSelect"})]})};function m(t){return a||u("ComponentReference",!1),a.Provider||u("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(f,{title:"Components/MultiSelect/Info",component:r,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=569-248397"},jest:["MultiSelect.test.tsx"]}}),`
`,e.jsx(M,{children:e.jsx(a.Provider,{value:r,children:e.jsx(O,{})})})]})}function St(t={}){const{wrapper:o}={...S(),...t.components};return o?e.jsx(o,{...t,children:e.jsx(m,{...t})}):m()}function u(t,o){throw new Error("Expected "+(o?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{St as default};
