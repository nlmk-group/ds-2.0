import{r as c,j as o}from"./iframe-B8UwkBhu.js";import{u as l,M as u,U as g}from"./blocks-CgqJJTSQ.js";import{P as x,T as y,C as p}from"./Tests-myMetKXQ.js";import{G as m}from"./index-C9u0jPof.js";import{s as a,H as b,E as i}from"./Header-Qa-BxPo6.js";import{F as f}from"./FigmaEmbed-D3ybe_zn.js";/* empty css               */import{T as e}from"./index-omBAwLuc.js";import{a as G}from"./argsTypes-DTfnYKdw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DTqC-YfO.js";import"./index-Dwmkdfur.js";import"./index-DxLSnP6g.js";import"./index-Bcsk_bT0.js";import"./index-DNazQjpp.js";import"./useDialogFocus-CE_7x2qr.js";import"./floating-ui.react-DgF3wMGg.js";import"./24-BJxulpq6.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-DzuZQzCD.js";import"./usePreviewTheme-J8enOv7O.js";import"./index-C0cT703i.js";import"./32-DNhQrXTR.js";import"./32-CLSCBuO-.js";import"./24-Cq-jBBKL.js";import"./24-CRxPfL9N.js";import"./24-Ldhk1lK3.js";import"./24-CJvwds1E.js";import"./24-_4iaTk8R.js";import"./24-DELM8bpe.js";import"./24-DYIPEwFS.js";import"./24-CnzNG_Ua.js";import"./24-7QrXg6_b.js";import"./24-_CNHeHyf.js";import"./16-BKBDHG10.js";import"./24-C5pYQRLP.js";import"./24-r1GuUipa.js";import"./24-DzkyUHoy.js";import"./16-C_GSc2OV.js";import"./16-ipfdsITW.js";import"./16-C1wf1f35.js";import"./16-CfuSgdEk.js";import"./16-DmjCjq6H.js";import"./16-BPYvl1nG.js";import"./types-CpBSVUgC.js";import"./index-D5HNQRjx.js";import"./index-CHuL9mWI.js";import"./index-hqoFTx49.js";import"./index-BwCjOY9_.js";import"./index-DBpw6wBy.js";import"./index-BNwM-UVL.js";import"./index-wRzj2BH5.js";import"./colorsMapping-C6bFIk14.js";import"./index-DZS8aCgb.js";import"./index-Bqr2oSI3.js";import"./useFloatingReferenceSync-CJrJYfW0.js";import"./index-BFJDUT9c.js";import"./types-TdnjS80C.js";import"./index-mzJ5CjE4.js";import"./index-CEGeqjig.js";import"./generateUUID-M57HTP56.js";import"./index-m5YgcPzJ.js";import"./index-DNFwd7FN.js";import"./index-Mhqex42x.js";import"./index-i3xmnCUL.js";import"./index-D5xOunre.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_C_ThNv.js";import"./index-BxcJasn9.js";import"./index-B0d7Kd_1.js";import"./index-DTUjDxTR.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CaSt4jGd.js";import"./index-jEMQKbdc.js";import"./index-CvlOFb2D.js";import"./index-DGnYvTV-.js";import"./index-CUegzU2L.js";import"./index-ZKsFU1c3.js";import"./index-BsTDvKxI.js";import"./index-DP7FPAKQ.js";import"./index-CCrfHyzY.js";import"./index-Conz3hVJ.js";import"./index-CHbVoXhk.js";import"./index-D74MAxAi.js";import"./index-B9vTbpt7.js";import"./index-BUh5636A.js";import"./index-BXlPdLaP.js";import"./index-Bu270XTk.js";import"./index-C1vKy_p_.js";import"./index-DvDbdApr.js";import"./index-BY5a5q3b.js";import"./index-CIunv2L8.js";import"./index-BZYEh9qa.js";import"./index-BflUegLX.js";import"./index-688l2_Sy.js";import"./index-Cx5lTFEt.js";import"./index-zV57HRSG.js";import"./index-C4LlUVEh.js";import"./index-D5-_o_PD.js";import"./index-BS7K7Khn.js";import"./index-DC4Q9M_T.js";import"./index-Dw7nXUY6.js";import"./index-yIiPP4Xc.js";import"./index-CPbO-m4y.js";import"./index-TcT4ocJD.js";import"./useThemeSwitcher-C-qUbtj-.js";import"./index-R-Zd6uZD.js";import"./index-D8S7bqCK.js";import"./index-jXZjZcZp.js";import"./ComboBox-SEci0w36.js";import"./index-CAECeW5p.js";import"./index-ChNV0Y3l.js";import"./TreeList-DCOfi4Ai.js";import"./constants-Dwhky2cl.js";import"./index-40PUXq11.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301",h=`import { Box, Grid, Typography } from '@nlmk/ds-2.0';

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
