import{j as o}from"./icons-BBmS8kV3.js";import{u as c,M as d,U as x}from"./blocks-KjokNA_c.js";import{P as l,T as u,C as e}from"./Tests-nYmf37QA.js";import{B as m}from"./index-BOQvLtwE.js";import{r as g}from"./iframe-BKmc9y2H.js";import{s as a,H as y,E as i}from"./Header-Bnd9vDEc.js";/* empty css               */import{T as p}from"./index-C5FkhLuA.js";import{a as f}from"./argsTypes-xsg3B_9m.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./usePreviewTheme-dlrDYzvm.js";import"./IconFrame-VQdVOthk.js";import"./types-CpBSVUgC.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-C2lrAaNz.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";import"./index-Ddj_tNFM.js";import"./copyToClipboard-BdIhqO8F.js";const h=`import { Box, Status, Typography } from '@nlmk/ds-2.0';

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
`,o.jsx(x,{children:o.jsx(e.Provider,{value:m,children:o.jsx(T,{})})})]})}function xt(t={}){const{wrapper:r}={...c(),...t.components};return r?o.jsx(r,{...t,children:o.jsx(s,{...t})}):s()}function n(t,r){throw new Error("Expected "+(r?"component":"object")+" `"+t+"` to be defined: you likely forgot to import, pass, or provide it.")}export{xt as default};
