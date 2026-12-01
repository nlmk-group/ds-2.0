import{r as c,j as o}from"./iframe-DD-KNQMR.js";import{u as l,M as u,U as g}from"./blocks-I25jMrgI.js";import{P as x,T as y,C as e}from"./Tests-BQH4TRjr.js";import{G as m}from"./index-CvRiYldx.js";import{s as a,H as b,E as i}from"./Header-BIHUxFMj.js";import{F as f}from"./FigmaEmbed-B06ydoit.js";/* empty css               */import{T as p}from"./index-BH6pLuzk.js";import{a as G}from"./argsTypes-DTfnYKdw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-oSx86ezw.js";import"./index-BbL7bnoe.js";import"./index-wEUvWrkx.js";import"./index-DNqTmbVA.js";import"./index-DEsRz4Ji.js";import"./useDialogFocus-CjEp0F7y.js";import"./floating-ui.react-D71ktba-.js";import"./24-2094vHXJ.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-CHjqiUR3.js";import"./usePreviewTheme-wZC8k2MS.js";import"./index-IbxHml48.js";import"./32-J3Sit_4E.js";import"./32-CSr8Xfxi.js";import"./24-BVY69Yb-.js";import"./24-CE1MXPDv.js";import"./24-BXLnJCNk.js";import"./24-CEo7y0P9.js";import"./24-BEaeMXYW.js";import"./24-Bxu2W-bf.js";import"./24-D4BvBb0A.js";import"./24-etd90OEj.js";import"./24-CTkiTRfu.js";import"./24-C_eEZ4l0.js";import"./16-BowgJrlE.js";import"./24-ClDG6Fed.js";import"./24-DONUvEWE.js";import"./24-RtnFhfDJ.js";import"./16-DNGPTThJ.js";import"./16-I08maqqe.js";import"./16-Bx5tBADq.js";import"./16-nvOSAHY7.js";import"./16-DGfunUw9.js";import"./16-DsuTT6Oy.js";import"./16-B6pNebOo.js";import"./types-CpBSVUgC.js";import"./index-4QP_kr1e.js";import"./index-DNbOCLGj.js";import"./index-W5dxY5mZ.js";import"./index-BZ3qTEqC.js";import"./index-O1bn1mBz.js";import"./index-D8xuTTVz.js";import"./index-S6WA12YC.js";import"./colorsMapping-C6bFIk14.js";import"./index-HwKKEeiy.js";import"./index-DQmGgRb6.js";import"./useFloatingReferenceSync-BbAeP0xU.js";import"./index-CirRgzhJ.js";import"./types-TdnjS80C.js";import"./index-BJ3tL48f.js";import"./index-BsIy1idt.js";import"./generateUUID-M57HTP56.js";import"./index-D47UamL1.js";import"./index-B9-8czDo.js";import"./index-BINArbbh.js";import"./index-CJvFu9Dk.js";import"./index-B_W9lZ8j.js";import"./sizesMapping-D8QavrGc.js";import"./index-CKEGh5BY.js";import"./index-QSZXlXLe.js";import"./index-B8TLO3-9.js";import"./index-CP5cshs1.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-MdF8X9xx.js";import"./index-CCfV7e1D.js";import"./index-BUxgENhR.js";import"./index-qIvWjUWa.js";import"./index-Cp1mfkCH.js";import"./index-BG-zVY4w.js";import"./index-B3P4UJHg.js";import"./index-CLIZdLvz.js";import"./index-Ce-f11lo.js";import"./index-DSJh1qSy.js";import"./index-D6bI4kOb.js";import"./index-BRnQ2SP2.js";import"./index-Drs_hHwe.js";import"./index-oxVkHGmi.js";import"./index-BLeK-dL3.js";import"./index-CxwVKtGS.js";import"./index-DR_wHqqy.js";import"./index-B0tIiSSk.js";import"./index-a7N1lKME.js";import"./index-obrdPO9W.js";import"./index-CIxIuxDl.js";import"./index-B_IcxGVl.js";import"./index-DcAtmZb4.js";import"./index-hNeN4L4X.js";import"./index-Omwn-eHb.js";import"./index-Bfjejusd.js";import"./index-TcmKbOr5.js";import"./index-ClNsMnS9.js";import"./index-B9ZKGvcr.js";import"./index-Z03fbDEg.js";import"./index-BWi2K1qb.js";import"./index-CmeZwsip.js";import"./index-Bq7W_QTK.js";import"./useThemeSwitcher-bb_zjvto.js";import"./index-QabpuOF1.js";import"./index-DF6dEYdZ.js";import"./index-D-vW5_Tx.js";import"./ComboBox-DxbJD7zG.js";import"./index-BE7xfF87.js";import"./index-D2ABXNvf.js";import"./TreeList-CBsvvHgd.js";import"./constants-BA4BEMKM.js";import"./index-D48_bd6A.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301",h=`import { Box, Grid, Typography } from '@nlmk/ds-2.0';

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
)`,B=()=>{const[r,t]=c.useState(0);return o.jsxs("div",{className:a.wrapper,children:[o.jsx(b,{title:"Grid",description:"Grid используется для построения адаптивной раскладки на основе строк и колонок. Компонент поддерживает управление шириной, выравниванием, переносом и брейкпоинтами.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Grid",figmaLink:n}),o.jsx("div",{className:a.tabs,children:o.jsxs(p,{children:[o.jsx(p.Tab,{label:"Разработчику",active:Number(r)===0,onClick:()=>t(0)}),o.jsx(p.Tab,{label:"Дизайнеру",active:Number(r)===1,onClick:()=>t(1)}),o.jsx(p.Tab,{label:"Тестирование",active:Number(r)===2,onClick:()=>t(2)})]})}),Number(r)===0&&o.jsxs(o.Fragment,{children:[o.jsx(i,{stacked:!0,description:"Сводка смены. При ширине окна от 600 px три показателя стоят в ряд, на телефоне — друг под другом.",code:h}),o.jsx(i,{stacked:!0,description:"Основной блок и боковая колонка. От 960 px они занимают 8 и 4 доли сетки из 12. Ниже этого порога каждый блок занимает всю строку.",code:T}),o.jsx(i,{stacked:!0,description:"Перенос ячеек. Выберите, сколько участков помещать в строку, и проследите, куда переместится упаковка.",code:v}),o.jsx(i,{stacked:!0,description:"Строки и вложенные колонки. Название смены и время сгруппированы слева, численность выровнена по правому краю.",code:j}),o.jsx(x,{argsTypes:G})]}),Number(r)==1&&o.jsx(f,{url:n}),Number(r)===2&&o.jsx(y,{componentName:"Grid"})]})};function s(r){return e||d("ComponentReference",!1),e.Provider||d("ComponentReference.Provider",!0),o.jsxs(o.Fragment,{children:[o.jsx(u,{title:"Components/Grid/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301"},jest:["Grid.test.tsx"]}}),`
`,o.jsx(g,{children:o.jsx(e.Provider,{value:m,children:o.jsx(B,{})})})]})}function Er(r={}){const{wrapper:t}={...l(),...r.components};return t?o.jsx(t,{...r,children:o.jsx(s,{...r})}):s()}function d(r,t){throw new Error("Expected "+(t?"component":"object")+" `"+r+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Er as default};
