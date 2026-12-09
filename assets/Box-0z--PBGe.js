import{j as o}from"./icons-Bxu0fHTk.js";import{u as c,M as d,U as x}from"./blocks-BVi8fu1i.js";import{P as l,T as u,C as i}from"./Tests-B9Lz38xR.js";import{B as m}from"./index-BdhlgwVE.js";import{r as g}from"./iframe-CnslZqWi.js";import{s as a,H as y,E as e}from"./Header-B-iapbzz.js";/* empty css               */import{T as p}from"./index-COjEWgVk.js";import{a as f}from"./argsTypes-xsg3B_9m.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const h=`import { Box, Status, Typography } from '@nlmk/ds-2.0';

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
);`,T=()=>{const[t,r]=g.useState(0);return o.jsxs("div",{className:a.wrapper,children:[o.jsx(y,{title:"Box",description:"Box — универсальный контейнер для компоновки и стилизации контента. Поддерживает отступы, размеры, выравнивание и стандартные атрибуты div, включая id, aria-атрибуты и обработчики событий.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Box"}),o.jsx("div",{className:a.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:t===0,onClick:()=>r(0)}),o.jsx(p.Tab,{label:"Тестирование",active:t===2,onClick:()=>r(2)})]})}),t===0&&o.jsxs(o.Fragment,{children:[o.jsx(e,{description:"Карточка задания. Box собирает заголовок, статус и описание в колонку с общими отступами.",code:h}),o.jsx(e,{description:"Отступы внутри строки. Переключите плотность и сравните расстояние от текста до рамки.",code:b}),o.jsx(e,{stacked:!0,description:"Перенос при сужении. Измените ширину панели и посмотрите, как участки распределятся по строкам.",code:B}),o.jsx(e,{description:"Пустое состояние. Контейнер центрирует сообщение по обеим осям и растёт вместе с текстом.",code:j}),o.jsx(l,{argsTypes:f})]}),t===2&&o.jsx(u,{componentName:"Box"})]})};function s(t){return i||n("ComponentReference",!1),i.Provider||n("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(d,{title:"Components/Box/Info",component:m,parameters:{jest:["Box.test.tsx"]}}),`
`,o.jsx(x,{children:o.jsx(i.Provider,{value:m,children:o.jsx(T,{})})})]})}function nt(t={}){const{wrapper:r}={...c(),...t.components};return r?o.jsx(r,{...t,children:o.jsx(s,{...t})}):s()}function n(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{nt as default};
