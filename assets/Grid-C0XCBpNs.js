import{r as c,j as o}from"./iframe-B4O91zr2.js";import{u as l,M as u,U as g}from"./blocks-BlakCDcR.js";import{P as x,T as y,C as p}from"./Tests-proyYKg2.js";import{G as m}from"./index-ayMkNiMm.js";import{s as a,H as b,E as i}from"./Header-Bg6HIfeO.js";import{F as f}from"./FigmaEmbed-C4EjNGg4.js";/* empty css               */import{T as e}from"./index-DLViZt-g.js";import{a as G}from"./argsTypes-DTfnYKdw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-k28FMukM.js";import"./index-DFe19ajf.js";import"./index-CDazR1YD.js";import"./index-BOM_YDKN.js";import"./index-Cqcp9Js6.js";import"./useDialogFocus-B1al8-fy.js";import"./floating-ui.react-8Stg3hCF.js";import"./24-BobznWj5.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-DT1MK_7e.js";import"./usePreviewTheme-A5KeviS8.js";import"./index-OSOoiXIJ.js";import"./32-Db6L6z2r.js";import"./32-D94jt1lC.js";import"./24-DUYPWYVF.js";import"./24-BXVE6HVR.js";import"./24-Dwi2z0Wd.js";import"./24-At_qEZPV.js";import"./24-HH1e4UBx.js";import"./24-BpEtLLL8.js";import"./24-C5F9Y4vL.js";import"./24-BkP3DK1p.js";import"./24-CfgKu4GZ.js";import"./24-BQjfBwdk.js";import"./16-B7JiEiZm.js";import"./24-DHAjWUtc.js";import"./24-vBsfzmuq.js";import"./24-BeFEq-pe.js";import"./16-CKfWeBtZ.js";import"./16-f9__Y45n.js";import"./16-DvglqSBi.js";import"./16-DlF0hgAb.js";import"./16-CgHqJ2I2.js";import"./16-BapwAJFK.js";import"./types-CpBSVUgC.js";import"./index-D5vPXfOi.js";import"./index-CFgAk7J1.js";import"./index-fIZ9-v3y.js";import"./index-DywcMK3q.js";import"./index-DB7HniA4.js";import"./index-Q7K9NGei.js";import"./index-0GBtD3Ks.js";import"./colorsMapping-C6bFIk14.js";import"./index-C48z0OF0.js";import"./index-DEEMPWAj.js";import"./useFloatingReferenceSync-CX2M6TTQ.js";import"./index-CGEPKUFo.js";import"./types-TdnjS80C.js";import"./index-Dp7Zd5GY.js";import"./index-U6kB9wWh.js";import"./generateUUID-M57HTP56.js";import"./index-wWGmIw00.js";import"./index-CG05T3U-.js";import"./index-D6kH1P6i.js";import"./index-EIoPYT_e.js";import"./index-DfSe7asj.js";import"./sizesMapping-D8QavrGc.js";import"./index-DNJZ7VZw.js";import"./index-Q-rFXn8c.js";import"./index-BwAO-mjJ.js";import"./index-HcBmh2hC.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-J-5FkFf_.js";import"./index-D6r_BwFK.js";import"./index-Dbi5vVUH.js";import"./index-Buhn9Zzc.js";import"./index-Dm0GYntO.js";import"./index-MZwdgeQ2.js";import"./index-BU8ZNxap.js";import"./index--gVovWTi.js";import"./index-BJAV3znw.js";import"./index-BJoGyzUC.js";import"./index-DD4syyH2.js";import"./index-Iq-JzcNg.js";import"./index-Bug1wPVl.js";import"./index-DfLGGCVU.js";import"./index-vdyhFz_M.js";import"./index-Dr8xxrbl.js";import"./index-BNANap45.js";import"./index-CCcCj-k5.js";import"./index-NRD1_3me.js";import"./index-wUvKUyEp.js";import"./index-DY2mjRrB.js";import"./index-UTTBj7tt.js";import"./index-BnzhTJN0.js";import"./index-DZ9PvMQp.js";import"./index-BdJ5zvzO.js";import"./index-C2tDGo-g.js";import"./index-Bvmab587.js";import"./index-B1PRMwjv.js";import"./index-DGdy9gY9.js";import"./index-D6ydYwAn.js";import"./index-oiHT3dIB.js";import"./index-cJr5yBuA.js";import"./index-BepYlbTz.js";import"./useThemeSwitcher-CTtnynh6.js";import"./index-D0TMe-jK.js";import"./index-CgnB3pzy.js";import"./index-QigxaKoP.js";import"./ComboBox-nZK_itNE.js";import"./index-BBTFnmz3.js";import"./index-DVmpTKSl.js";import"./TreeList-GKeCFNmQ.js";import"./constants-DLdej6I3.js";import"./index-Di5LZCF8.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301",h=`import { Box, Grid, Typography } from '@nlmk/ds-2.0';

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
