import{r as c,j as o}from"./iframe-CabGkCS_.js";import{u as l,M as u,U as g}from"./blocks-CL9uMvdw.js";import{P as x,T as y,C as p}from"./Tests-CETZHIke.js";import{G as m}from"./index-C8qqPcaQ.js";import{s as a,H as b,E as i}from"./Header-B_Y03Jmf.js";import{F as f}from"./FigmaEmbed-C9zu61uC.js";/* empty css               */import{T as e}from"./index-DKLt4VjB.js";import{a as G}from"./argsTypes-DTfnYKdw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cy26E_gj.js";import"./index-CxsAFT6-.js";import"./index-BAQWJ3Cp.js";import"./index-D-man3ZE.js";import"./index-CveYVvlQ.js";import"./useDialogFocus-D8Mp1rAO.js";import"./floating-ui.react-DkgFoXY_.js";import"./24-DlVSfyU9.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CuNEDkrf.js";import"./usePreviewTheme-DnqOmxs3.js";import"./index-jU7FiUPH.js";import"./32-CAMujjTz.js";import"./32-C26ASjRC.js";import"./24-CA7tEgu9.js";import"./24-DsS4Y_A5.js";import"./24-Csnk4ab1.js";import"./24-DCZQIHjb.js";import"./24-Bj3cRvvH.js";import"./24-DBW127kw.js";import"./24-CF6djDPh.js";import"./24-DhWW5Qyr.js";import"./24-DZHwyHPl.js";import"./24-C28_RnDf.js";import"./16-DqpSuAsW.js";import"./24-DMIkzxPn.js";import"./24-wsv3_73V.js";import"./24-D0BrL7uS.js";import"./16-BNBR9Gf9.js";import"./16-gIFrmyxc.js";import"./16-QG_p3_SC.js";import"./16-BUwyNZvn.js";import"./16-DUenttNu.js";import"./16-BeMudIxU.js";import"./types-CpBSVUgC.js";import"./index-dHOd9Xjj.js";import"./index-cg1KBR_J.js";import"./index-C-HGLGr2.js";import"./index-mAz9HND2.js";import"./index-DmlP0Oj1.js";import"./index-CQOrrZZj.js";import"./index-AjqQkkXA.js";import"./colorsMapping-C6bFIk14.js";import"./index-C9m6QOua.js";import"./index-BCO9_Tb4.js";import"./useFloatingReferenceSync-DdmMbSpb.js";import"./index-H8rm0Mk5.js";import"./types-TdnjS80C.js";import"./index-BxXH5dqL.js";import"./index-O1OKMHE7.js";import"./generateUUID-M57HTP56.js";import"./index-a6atPfH0.js";import"./index-CJ0P9QWF.js";import"./index-C0HVwN-3.js";import"./index-CMXyo3hS.js";import"./index-BtSZsOQg.js";import"./sizesMapping-D8QavrGc.js";import"./index-Dm_4FQsV.js";import"./index-DBTaE3lf.js";import"./index-BRCIRZAT.js";import"./index-nAxxouUh.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-D3QhWgUH.js";import"./index-MUMe13Dy.js";import"./index-DaO1itJJ.js";import"./index-CjTJUjbJ.js";import"./index-BalXHbeC.js";import"./index-CStYGPjx.js";import"./index-CmeXreyM.js";import"./index-BPA3mrsq.js";import"./index-dM4Tg3nn.js";import"./index-CcSlx8rc.js";import"./index-DheK_T4s.js";import"./index-BVerwnUP.js";import"./index-FapY1ROb.js";import"./index-CkPb9iDR.js";import"./index-DK1NU5-u.js";import"./index-B3HmNYla.js";import"./index-DYyFBAKS.js";import"./index-DuGk7kI2.js";import"./index-a189saEz.js";import"./index-BELbf3Q-.js";import"./index-C_TYsr4Y.js";import"./index-DPawrLW8.js";import"./index-v0Q0Iav8.js";import"./index-BscQW9l0.js";import"./index-CtQMbUOI.js";import"./index-cuNpqYDb.js";import"./index-z35XAp2f.js";import"./index-DfoBd-6L.js";import"./index-W294-UF7.js";import"./index-Bf_dHNbx.js";import"./index-CgAEe9L5.js";import"./index-Osk0gETt.js";import"./index-hB-B0nXK.js";import"./useThemeSwitcher-Cwmlxg15.js";import"./index-BIVMZlcs.js";import"./index-jvFJ4PJJ.js";import"./index-DPLdIrws.js";import"./ComboBox-ClAOCpXm.js";import"./index-BHQnFJn7.js";import"./index-7W2FBXP2.js";import"./TreeList-B6Tj82Kv.js";import"./constants-sQ2XHT_7.js";import"./index-DNxtMgyl.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301",h=`import { Box, Grid, Typography } from '@nlmk/ds-2.0';

const metrics = [
  { label: 'План смены', value: '1 200 т' },
  { label: 'Выпущено', value: '960 т' },
  { label: 'До конца смены', value: '240 т' }
];

export default () => (
  <Grid container gap={16}>
    {metrics.map(({ label, value }) => (
      <Grid key={label} size={{ xs: 12, sm: 4 }}>
        <Box p={16} flexDirection="column" gap={8} background="var(--steel-20)" borderRadius={4}>
          <Typography variant="Body2-Medium">{label}</Typography>
          <Typography variant="Heading3">{value}</Typography>
        </Box>
      </Grid>
    ))}
  </Grid>
)`,T=`import { Box, Grid, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Grid container gap={16}>
    <Grid size={{ xs: 12, md: 8 }}>
      <Box p={16} flexDirection="column" gap={8} background="var(--steel-20)" borderRadius={4}>
        <Typography variant="Heading4">План отгрузки</Typography>
        <Typography>До 14:00 подготовить рулоны к погрузке на второй путь.</Typography>
      </Box>
    </Grid>
    <Grid size={{ xs: 12, md: 4 }}>
      <Box p={16} flexDirection="column" gap={8} background="var(--steel-20)" borderRadius={4}>
        <Typography variant="Heading4">Ответственный</Typography>
        <Typography>Мастер смены</Typography>
      </Box>
    </Grid>
  </Grid>
)`,v=`import { useState } from 'react';
import { Box, Grid, ToggleButtonGroup } from '@nlmk/ds-2.0';

const stations = ['Резка', 'Прокатка', 'Отделка', 'Упаковка'];

export default () => {
  const [columns, setColumns] = useState(2);

  return (
    <Box width="100%" flexDirection="column" gap={16}>
      <div role="group" aria-label="Колонок в строке">
        <ToggleButtonGroup size="s">
          {[1, 2, 3].map(count => (
            <ToggleButtonGroup.Button key={count} active={columns === count} onClick={() => setColumns(count)}>
              <ToggleButtonGroup.Button.Label>{count}</ToggleButtonGroup.Button.Label>
            </ToggleButtonGroup.Button>
          ))}
        </ToggleButtonGroup>
      </div>
      <Grid container gap={12}>
        {stations.map(station => (
          <Grid key={station} size={columns === 1 ? 12 : columns === 2 ? 6 : 4}>
            <Box p={8} background="var(--steel-20)" borderRadius={4}>{station}</Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}`,j=`import { Grid, Typography } from '@nlmk/ds-2.0';

export default () => (
  <Grid width="100%" flexDirection="column" gap={12}>
    {['Утренняя', 'Вечерняя'].map((shift, index) => (
      <Grid.Row key={shift} justifyContent="space-between" alignItems="center" gap={8}
        p={16} background="var(--steel-20)" borderRadius={4} st={{ boxSizing: 'border-box' }}>
        <Grid.Column gap={4}>
          <Typography variant="Heading4">{shift} смена</Typography>
          <Typography variant="Body2-Medium">{index === 0 ? '07:00 — 15:00' : '15:00 — 23:00'}</Typography>
        </Grid.Column>
        <Grid.Column>
          <Typography>{index === 0 ? '18 сотрудников' : '16 сотрудников'}</Typography>
        </Grid.Column>
      </Grid.Row>
    ))}
  </Grid>
)`,B=()=>{const[r,t]=c.useState(0);return o.jsxs("div",{className:a.wrapper,children:[o.jsx(b,{title:"Grid",description:"Grid используется для построения адаптивной раскладки на основе строк и колонок. Компонент поддерживает управление шириной, выравниванием, переносом и брейкпоинтами.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Grid",figmaLink:n}),o.jsx("div",{className:a.tabs,children:o.jsxs(e,{children:[o.jsx(e.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>t(0)}),o.jsx(e.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>t(1)}),o.jsx(e.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>t(2)})]})}),Number(r)===0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{stacked:!0,description:"Сводка смены. При ширине окна от 600 px три показателя стоят в ряд, на телефоне — друг под другом.",code:h}),o.jsx(i,{stacked:!0,description:"Основной блок и боковая колонка. От 960 px они занимают 8 и 4 доли сетки из 12. Ниже этого порога каждый блок занимает всю строку.",code:T}),o.jsx(i,{stacked:!0,description:"Перенос ячеек. Выберите, сколько участков помещать в строку, и проследите, куда переместится упаковка.",code:v}),o.jsx(i,{stacked:!0,description:"Строки и вложенные колонки. Название смены и время сгруппированы слева, численность выровнена по правому краю.",code:j}),o.jsx(x,{argsTypes:G})]}),Number(r)==1&&o.jsx(f,{url:n}),Number(r)===2&&o.jsx(y,{componentName:"Grid"})]})};function s(r){return p||d("ComponentReference",!1),p.Provider||d("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(u,{title:"Components/Grid/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301"},jest:["Grid.test.tsx"]}}),`
`,o.jsx(g,{children:o.jsx(p.Provider,{value:m,children:o.jsx(B,{})})})]})}function Sr(r={}){const{wrapper:t}={...l(),...r.components};return t?o.jsx(t,{...r,children:o.jsx(s,{...r})}):s()}function d(r,t){throw new Error("Expected "+(t?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Sr as default};
