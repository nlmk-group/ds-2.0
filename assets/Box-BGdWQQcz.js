import{j as o}from"./icons-CTa7H593.js";import{u as c,M as d,U as x}from"./blocks-BmaaZSto.js";import{P as l,T as u,C as e}from"./Tests-B3vUAEZ5.js";import{B as m}from"./index-DinipDe0.js";import{r as g}from"./iframe-CKMXUIBj.js";import{s as a,H as y,E as i}from"./Header-DskoMHD-.js";/* empty css               */import{T as p}from"./index-CnWro7GK.js";import{a as f}from"./argsTypes-xsg3B_9m.js";import"./index-CVctbyzX.js";import"./index-DWyzNi2H.js";import"./index-DBH8VCRT.js";import"./index-D76Py13b.js";import"./index-Cut33w7p.js";import"./useSwipeToClose-xPY3-rmL.js";import"./useDialogFocus-D9VJslBb.js";import"./floating-ui.react-DGoJebI2.js";import"./usePreviewTheme-DtjFOi_c.js";import"./IconFrame-8ncqHy29.js";import"./types-CpBSVUgC.js";import"./StaticIcon-B4gjS62y.js";import"./index-BrS_5WaB.js";import"./index-D0hev2kY.js";import"./index-BlU55zXZ.js";import"./index-B907due8.js";import"./index-Dpbhlx34.js";import"./index-BvzkzXzb.js";import"./index-fCR5tYkR.js";import"./colorsMapping-C6bFIk14.js";import"./index-Dx4Ckvy2.js";import"./index-aYqxeRTP.js";import"./useFloatingReferenceSync-BlKp41uX.js";import"./index-BuO_mk1N.js";import"./types-TdnjS80C.js";import"./index-BsHovby_.js";import"./index-Cvht5D2S.js";import"./generateUUID-M57HTP56.js";import"./index-gXlN0ytP.js";import"./index-BK2PPFtg.js";import"./index-RRVnLqFn.js";import"./index-DgsosPl_.js";import"./index-DpY6TcLF.js";import"./sizesMapping-D8QavrGc.js";import"./index-CAwmN55I.js";import"./index-i-vE4qY4.js";import"./index-eeo-4Gmn.js";import"./index-VsIT_ZLG.js";import"./index-CdjRcXWx.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-9KR7w3Lr.js";import"./usePresentation-CGzgXqXI.js";import"./index-BZ1119Cg.js";import"./index-CLG_mOBE.js";import"./DensityProvider-DBM2bUIl.js";import"./index-D9MGMAZ6.js";import"./index-B6NkeDOK.js";import"./index-B9Q1yD5X.js";import"./index-BmTsRgE3.js";import"./index-D9q9tdq0.js";import"./index-CPNEMPC8.js";import"./index-xzecbNka.js";import"./index-CnvcX4VB.js";import"./index-BRb30lcM.js";import"./index-D4A0wKMW.js";import"./index-76nUx7hr.js";import"./index-B6Xu_jRe.js";import"./index-B5utppaY.js";import"./index-BWxUA7gR.js";import"./index-DfiIb74i.js";import"./index-CzsIxBAT.js";import"./index-BCQa7vo_.js";import"./index-B3wlf84S.js";import"./index-kzLRuCw4.js";import"./index-DcHRE-HV.js";import"./index-DUlxCfvD.js";import"./index-CURm56Of.js";import"./index-BX7OPAxz.js";import"./index-6FbYjDad.js";import"./index-CvKyvlB-.js";import"./index-Bu9_zGa-.js";import"./index-BxH6ziPo.js";import"./index-CyP9RIVb.js";import"./index-MqfXIvlh.js";import"./index-DCc1Li4j.js";import"./index-cwNSC0v3.js";import"./useThemeSwitcher-D4WBWT93.js";import"./index-L3FOT-cu.js";import"./index-DWQjQqKr.js";import"./index-CGpGI_CK.js";import"./ComboBox-D3nUp8Ge.js";import"./index-CnzKGCbU.js";import"./index-BY52cSdM.js";import"./TreeList-CrxbiibP.js";import"./constants-CRf778ZU.js";import"./useExamplePalette-CdO1IQAP.js";import"./index-CaJYfDl1.js";import"./copyToClipboard-BdIhqO8F.js";const h=`import { Box, Status, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Box width="100%" maxWidth={480} p={20} gap={12} flexDirection="column"
    border="1px solid var(--unique-divider)" borderRadius={8}
    background="var(--steel-10)" st={{ boxSizing: 'border-box' }}>
    <Box justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={8}>
      <Typography variant="Heading4">Осмотр линии</Typography>
      <Status color="success" size="s">Назначено</Status>
    </Box>
    <Typography>Проверить ограждение перед запуском прокатного стана.</Typography>
  </Box>
);`,b=`import { useState } from 'react';
import { Box, Switch, Typography } from '@nlmk/ds-2.0';

export default () => {
  const [compact, setCompact] = useState(false);

  return (
    <Box width="100%" flexDirection="column" gap={16}>
      <Switch label="Компактные строки" checked={compact} onChange={() => setCompact(!compact)} />
      <Box flexDirection="column" gap={0} border="1px solid var(--unique-divider)" borderRadius={8}>
        {['Приёмка металла', 'Контроль качества'].map((step, index) => (
          <Box key={step} p={16} py={compact ? 6 : 16} pl={24}
            st={{ borderTop: index ? '1px solid var(--unique-divider)' : undefined }}>
            <Typography>{step}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};`,B=`import { useState } from 'react';
import { Box, Switch, Typography } from '@nlmk/ds-2.0';

const stations = ['Резка металла', 'Прокатка', 'Термообработка', 'Упаковка'];

export default () => {
  const [narrow, setNarrow] = useState(false);

  return (
    <Box width="100%" flexDirection="column" gap={16}>
      <Switch label="Узкая панель" checked={narrow} onChange={() => setNarrow(!narrow)} />
      <Box width="100%" maxWidth={narrow ? 240 : 720} p={12} flexWrap="wrap" gap={8}
        border="1px solid var(--unique-divider)" borderRadius={8} st={{ boxSizing: 'border-box' }}>
        {stations.map(name => (
          <Box key={name} px={12} py={8} background="var(--steel-20)" borderRadius={4}>
            <Typography>{name}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};`,j=`import { Box, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Box width="100%" flexDirection="column" justifyContent="center" alignItems="center"
    gap={8} p={16} background="var(--steel-20)" borderRadius={8}
    st={{ minHeight: 144, boxSizing: 'border-box', textAlign: 'center' }}>
    <Typography variant="Heading4">Заявок пока нет</Typography>
    <Typography>Здесь появятся заявки текущей смены.</Typography>
  </Box>
);`,T=()=>{const[t,r]=g.useState(0);return o.jsxs("div",{className:a.wrapper,children:[o.jsx(y,{title:"Box",description:"Box — универсальный контейнер для компоновки и стилизации контента. Поддерживает отступы, размеры, выравнивание и стандартные атрибуты div, включая id, aria-атрибуты и обработчики событий.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Box"}),o.jsx("div",{className:a.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:t===0,onClick:()=>r(0)}),o.jsx(p.Tab,{label:"Тестирование",active:t===2,onClick:()=>r(2)})]})}),t===0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{description:"Карточка задания. Box собирает заголовок, статус и описание в колонку с общими отступами.",code:h}),o.jsx(i,{description:"Отступы внутри строки. Переключите плотность и сравните расстояние от текста до рамки.",code:b}),o.jsx(i,{stacked:!0,description:"Перенос при сужении. Измените ширину панели и посмотрите, как участки распределятся по строкам.",code:B}),o.jsx(i,{description:"Пустое состояние. Контейнер центрирует сообщение по обеим осям и растёт вместе с текстом.",code:j}),o.jsx(l,{argsTypes:f})]}),t===2&&o.jsx(u,{componentName:"Box"})]})};function s(t){return e||n("ComponentReference",!1),e.Provider||n("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(d,{title:"Components/Box/Info",component:m,parameters:{jest:["Box.test.tsx"]}}),`
`,o.jsx(x,{children:o.jsx(e.Provider,{value:m,children:o.jsx(T,{})})})]})}function lt(t={}){const{wrapper:r}={...c(),...t.components};return r?o.jsx(r,{...t,children:o.jsx(s,{...t})}):s()}function n(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{lt as default};
