import{j as e}from"./iframe-BYykZ_dh.js";import{u as s,M as c,C as i}from"./blocks-Y1dFSWQp.js";import{D as t,a as o,b as l,c as h}from"./Density.stories-CbSvOP62.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dv27tii8.js";import"./index-O0xc8eV4.js";import"./index-jd3Bo4kP.js";import"./index-C_40xzGa.js";import"./Button.module-WIfoePBn.js";import"./index-DIdCXCGA.js";import"./16-BTS0aNVV.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./16-SxOONT20.js";import"./DensityProvider-CvO7ppK4.js";import"./index-DpjaEmUG.js";import"./colorsMapping-C6bFIk14.js";import"./16-CqrGK9Wu.js";import"./StaticIcon-BLmH574y.js";import"./IconFrame-DTRoOq1P.js";import"./index-D35IBEYZ.js";import"./index-t_DGjUd6.js";import"./24-CZIGCjT3.js";import"./index-CSwkdjjC.js";import"./index-C58n-mhP.js";import"./usePresentation-DX55xszD.js";import"./24-Qf9WEe-N.js";import"./useDialogFocus-BEQ60Mni.js";import"./floating-ui.react-Dslb7_EZ.js";import"./useSwipeToClose-D_esSlVc.js";import"./useFloatingReferenceSync-CCr0yOLA.js";import"./16-BTe_hQa-.js";import"./index-B4qyLiO2.js";import"./index-cmLlE_xX.js";import"./types-TdnjS80C.js";import"./index-DfXZVRU1.js";import"./index-BS2eHLP_.js";import"./generateUUID-M57HTP56.js";import"./index-Cm8gxvPe.js";import"./index-I5k2UO8-.js";import"./index-DKrhTXPq.js";import"./index-s__FO5nI.js";import"./index-CmQXB4RW.js";import"./24-ClB2TfDX.js";import"./sizesMapping-D8QavrGc.js";function r(n){const d={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:t}),`
`,e.jsx(d.h1,{id:"плотность-интерфейса-density",children:"Плотность интерфейса (Density)"}),`
`,e.jsxs(d.p,{children:["Плотность задаёт размеры контролов, строк таблиц и зон нажатия. ",e.jsx(d.code,{children:"default"})," подходит для работы мышью в MES и учётных системах, ",e.jsx(d.code,{children:"touch"})," — для сенсорных терминалов, где нажимают пальцем."]}),`
`,e.jsxs(d.p,{children:["Плотность включается явно через ",e.jsx(d.code,{children:"DensityProvider"}),", хук ",e.jsx(d.code,{children:"useDensity()"})," или атрибут ",e.jsx(d.code,{children:'data-density="default" | "touch" | "auto"'}),". Без них существующие экраны работают как прежде."]}),`
`,e.jsx(d.h2,{id:"режимы-и-размеры",children:"Режимы и размеры"}),`
`,e.jsxs(d.p,{children:["Размеры в таблице указаны в порядке ",e.jsx(d.code,{children:"m / s / xs"}),"."]}),`
`,e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Режим"}),e.jsx("th",{children:"Контролы"}),e.jsxs("th",{children:["Строки ",e.jsx("code",{children:"Table"})]}),e.jsx("th",{children:"Зона нажатия"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"default"})}),e.jsx("td",{children:e.jsx("code",{children:"40 / 32 / 28 px"})}),e.jsx("td",{children:e.jsx("code",{children:"56 / 40 / 32 px"})}),e.jsx("td",{children:e.jsx("code",{children:"32 px"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:"touch"})}),e.jsx("td",{children:e.jsx("code",{children:"48 / 44 / 40 px"})}),e.jsx("td",{children:e.jsx("code",{children:"64 / 48 / 44 px"})}),e.jsx("td",{children:e.jsx("code",{children:"44 px"})})]})]})]}),`
`,e.jsxs(d.p,{children:["Режим ",e.jsx(d.code,{children:"auto"})," включает ",e.jsx(d.code,{children:"touch"}),", если выполняется ",e.jsx(d.code,{children:"@media (pointer: coarse)"}),". В остальных случаях он использует размеры ",e.jsx(d.code,{children:"default"}),"."]}),`
`,e.jsx(d.h3,{id:"что-происходит-на-существующих-экранах",children:"Что происходит на существующих экранах"}),`
`,e.jsxs(d.p,{children:["Без ",e.jsx(d.code,{children:"data-density"})," действует прежнее правило ",e.jsx(d.code,{children:"@include touch"}),": при ",e.jsx(d.code,{children:"any-pointer: coarse"})," зона нажатия увеличивается до ",e.jsx(d.code,{children:"44 px"}),"."]}),`
`,e.jsxs(d.p,{children:["Если явно задать ",e.jsx(d.code,{children:"data-density"})," — ",e.jsx(d.code,{children:"default"}),", ",e.jsx(d.code,{children:"touch"})," или ",e.jsx(d.code,{children:"auto"})," — прежнее правило отключается. Это позволяет, например, сохранить компактный ",e.jsx(d.code,{children:"default"})," на ноутбуке с тачскрином."]}),`
`,e.jsxs(d.h2,{id:"сравнение-default-и-touch",children:["Сравнение ",e.jsx(d.code,{children:"default"})," и ",e.jsx(d.code,{children:"touch"})]}),`
`,e.jsx(d.p,{children:"Две одинаковые формы показывают, как меняются высота элементов, отступы кнопок и зоны нажатия."}),`
`,e.jsx(i,{of:o}),`
`,e.jsx(d.h2,{id:"плотность-для-части-экрана",children:"Плотность для части экрана"}),`
`,e.jsxs(d.p,{children:[e.jsx(d.code,{children:"DensityProvider"})," задаёт плотность для всех компонентов внутри:"]}),`
`,e.jsx(d.pre,{children:e.jsx(d.code,{className:"language-tsx",children:`import { DensityProvider } from '@nlmk/ds-2.0';

<DensityProvider density="touch">
  <TerminalPanel />
</DensityProvider>
`})}),`
`,e.jsxs(d.p,{children:["Плотность наследуется вниз по дереву и переносится в порталы: ",e.jsx(d.code,{children:"SimpleSelect"}),", ",e.jsx(d.code,{children:"MultiSelect"}),", ",e.jsx(d.code,{children:"DatePicker"}),", ",e.jsx(d.code,{children:"TimePicker"}),", ",e.jsx(d.code,{children:"Dropdown"})," и ",e.jsx(d.code,{children:"Filter"}),"."]}),`
`,e.jsxs(d.p,{children:["Вложенный ",e.jsx(d.code,{children:"DensityProvider"})," позволяет изменить режим для отдельного блока. Например, внутри ",e.jsx(d.code,{children:"touch"}),"-экрана можно сделать компактный блок ",e.jsx(d.code,{children:"default"}),"."]}),`
`,e.jsx(i,{of:l}),`
`,e.jsx(d.h2,{id:"плотность-для-всего-приложения",children:"Плотность для всего приложения"}),`
`,e.jsxs(d.p,{children:["Хук ",e.jsx(d.code,{children:"useDensity()"})," управляет атрибутом ",e.jsx(d.code,{children:"data-density"})," на ",e.jsx(d.code,{children:"<html>"}),". Вызывайте его один раз на корневом уровне приложения:"]}),`
`,e.jsx(d.pre,{children:e.jsx(d.code,{className:"language-tsx",children:`import { useDensity } from '@nlmk/ds-2.0';

// Внутри корневого компонента приложения
const { density, setDensity } = useDensity();
`})}),`
`,e.jsxs(d.p,{children:[e.jsx(d.code,{children:"density"})," хранит текущий режим, а ",e.jsx(d.code,{children:"setDensity"})," переключает его. При размонтировании хук восстанавливает прежнее значение ",e.jsx(d.code,{children:"data-density"})," на ",e.jsx(d.code,{children:"<html>"}),"."]}),`
`,e.jsxs(d.p,{children:["Попробуйте переключить ",e.jsx(d.code,{children:"default"})," и ",e.jsx(d.code,{children:"touch"})," в шапке карточки."]}),`
`,e.jsx(i,{of:h,sourceState:"shown"}),`
`,e.jsx(d.h2,{id:"перестройка-по-ширине-контейнера",children:"Перестройка по ширине контейнера"}),`
`,e.jsxs(d.p,{children:[e.jsx(d.code,{children:"Card"}),", ",e.jsx(d.code,{children:"Header"})," и ",e.jsx(d.code,{children:"Pagination"})," перестраиваются при ширине контейнера ",e.jsx(d.code,{children:"< 600 px"})," через ",e.jsx(d.code,{children:"@container (max-width: 599px)"}),"."]}),`
`,e.jsxs(d.p,{children:["Чтобы это работало, задайте родительскому блоку ",e.jsx(d.code,{children:"container-type: inline-size"}),":"]}),`
`,e.jsx(d.pre,{children:e.jsx(d.code,{className:"language-tsx",children:`<div style={{ containerType: 'inline-size' }}>
  <Card orientation="horizontal">…</Card>
</div>
`})}),`
`,e.jsxs(d.p,{children:["По умолчанию ",e.jsx(d.code,{children:"container-type"})," не задан, чтобы сохранить раскладку существующих экранов."]})]})}function de(n={}){const{wrapper:d}={...s(),...n.components};return d?e.jsx(d,{...n,children:e.jsx(r,{...n})}):r(n)}export{de as default};
