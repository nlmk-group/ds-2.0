import{j as o}from"./icons-BVTK_0fk.js";import{u as c,M as d,U as x}from"./blocks-BVZXo54B.js";import{P as l,T as u,C as e}from"./Tests-6hm_MZZJ.js";import{B as m}from"./index-Cw4DtkDV.js";import{r as g}from"./iframe-CWxoAwKP.js";import{s as a,H as y,E as i}from"./Header-BZNi_Na9.js";/* empty css               */import{T as p}from"./index-3GPezEHN.js";import{a as f}from"./argsTypes-xsg3B_9m.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./usePreviewTheme-6A-8qGA2.js";import"./IconFrame-CzrjDn7i.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-stI1vMI5.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";import"./index-DR8OOgm5.js";import"./copyToClipboard-BdIhqO8F.js";const h=`import { Box, Status, Typography } from '@nlmk/ds-2.0';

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
