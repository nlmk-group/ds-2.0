import{r as c,j as o}from"./iframe-CnbExXEm.js";import{u as l,M as u,U as g}from"./blocks-BQ4GJeGn.js";import{P as x,T as y,C as e}from"./Tests-DjBssjzi.js";import{G as m}from"./index-Bb29aTdi.js";import{s as a,H as b,E as i}from"./Header-BkzIC0pl.js";import{F as f}from"./FigmaEmbed-Be5kIx0w.js";/* empty css               */import{T as p}from"./index-CaUuVdz3.js";import{a as G}from"./argsTypes-DTfnYKdw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BJlOFzpm.js";import"./index-CwzBj-RV.js";import"./index-Da0eRnPl.js";import"./index-DcjALOaf.js";import"./index-DlshhsEK.js";import"./useDialogFocus-BKlGhuKg.js";import"./floating-ui.react-Ghpctf6x.js";import"./24-V08JSANy.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./index-Wc9x1H7S.js";import"./usePreviewTheme-C8hfmGRh.js";import"./index-CxZGDFdS.js";import"./32-DCboeng7.js";import"./32-Ipn7NBrD.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-CHRYvrBC.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DrOVZrx8.js";import"./24-DW7L_wZT.js";import"./24-DtjA_3aY.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-BRC24ipo.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";import"./types-CpBSVUgC.js";import"./index-Cr7kRVwr.js";import"./index-D3NThPvT.js";import"./index-CQyrKO20.js";import"./index-dnsaLNjv.js";import"./index-rOzHn3Hs.js";import"./index-CAHxBedr.js";import"./index-eECb8PDs.js";import"./colorsMapping-C6bFIk14.js";import"./index-u_CVoPMy.js";import"./index-CxLVTAYE.js";import"./useFloatingReferenceSync-e2RDMWsI.js";import"./index-BVk-n30J.js";import"./types-TdnjS80C.js";import"./index-Ddfqw5XZ.js";import"./index-CibKnx1v.js";import"./generateUUID-M57HTP56.js";import"./index-Bw2lc_C9.js";import"./index-BKTC6N8m.js";import"./index-CjUZ4Uuo.js";import"./index-pJ9yYn0-.js";import"./index-DguIn8v6.js";import"./sizesMapping-D8QavrGc.js";import"./index-5Z772TgI.js";import"./index-DK3hoK2H.js";import"./index-DU5Ir8fZ.js";import"./index-CzsND2au.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CruUrhJd.js";import"./index-yq6Tt7Ez.js";import"./index-CLXllQbg.js";import"./index-BM6_mbpa.js";import"./index-QAo-H_-O.js";import"./index-Bp29gNT5.js";import"./index-C9vPvNiS.js";import"./index-BkWMB79u.js";import"./index-46LX3OUT.js";import"./index-CslRzKr3.js";import"./index-B4-3u-Yz.js";import"./index-DOjIV6lB.js";import"./index-CuUl5YD-.js";import"./index-Cn6-_PN-.js";import"./index-Du7h3b6k.js";import"./index-Cycfw2mX.js";import"./index-C7Nnv-SW.js";import"./index-BYKWbqv2.js";import"./index-DpClrCVi.js";import"./index-qahXRtG0.js";import"./index-C55tzSSw.js";import"./index-CjtfHEly.js";import"./index-Cel-Hsrx.js";import"./index-xYSxKuQQ.js";import"./index-CPB16lFF.js";import"./index-C6MxCb5_.js";import"./index-C5akzpmM.js";import"./index-BlhaSg7g.js";import"./index-Du_07zKq.js";import"./index-D1hmap8r.js";import"./index-Bz0McECb.js";import"./index-CjnDZ_FC.js";import"./index-BydYRxaa.js";import"./useThemeSwitcher-2SbVfcDN.js";import"./index-tbPs4kbd.js";import"./index-Cx2LDDHe.js";import"./index-DXjBFiqW.js";import"./ComboBox-CN3UXS_v.js";import"./index-CH5xkVLp.js";import"./index-C4wZGXCs.js";import"./TreeList-CYvt0b6M.js";import"./constants-h1Ku1gCB.js";import"./index-B5JSZaji.js";import"./copyToClipboard-BdIhqO8F.js";const n="https://www.figma.com/design/UrNaiI72SjVg0aHW6NYVCi/NLMK-Grid?node-id=207-40301",h=`import { Box, Grid, Typography } from '@nlmk/ds-2.0';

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
