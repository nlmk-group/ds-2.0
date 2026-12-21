import{j as e}from"./iframe-Ck4Gbl0L.js";import{u as c,M as r,C as i}from"./blocks-rXsv7AX6.js";import{D as t,a as o,b as l,c as h}from"./Density.stories-_rjGla9z.js";import"./preload-helper-PPVm8Dsz.js";import"./index-lLQtHwYX.js";import"./index-HRl3pzl6.js";import"./index-B_kLj5F2.js";import"./index-AbuWGOmL.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./index-BycpSs2U.js";import"./index-B_jgpl5Z.js";import"./index-C-Eanut1.js";import"./16-M-lAmKAY.js";import"./16-Bb4LK7s4.js";import"./DensityProvider-UjQuHWLM.js";import"./index-DzkNiD90.js";import"./colorsMapping-C6bFIk14.js";import"./16-CU3_1Je5.js";import"./StaticIcon-B7YP3__2.js";import"./IconFrame-CHyyB3dG.js";import"./index-DYZ0SIN3.js";import"./index-DYZY862L.js";import"./usePresentation-BqTHpCCA.js";import"./24-D96VWq2b.js";import"./useDialogFocus-BGAGMMuh.js";import"./floating-ui.react-fKuxwpPd.js";import"./useSwipeToClose-BPQZTxKN.js";import"./index-t2bI77_m.js";import"./useFloatingReferenceSync-BCFNHH69.js";import"./16-B9HCKPVy.js";import"./generateUUID-M57HTP56.js";import"./index-CALsYDW9.js";import"./index-DxnTh_8p.js";import"./index-B8M7GG67.js";import"./index-B_SA9IgH.js";import"./index-Dq0Ir8Fv.js";import"./24-DB30eFyM.js";import"./sizesMapping-D8QavrGc.js";function s(n){const d={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...c(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:t}),`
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
`,e.jsxs(d.p,{children:["По умолчанию ",e.jsx(d.code,{children:"container-type"})," не задан, чтобы сохранить раскладку существующих экранов."]})]})}function Y(n={}){const{wrapper:d}={...c(),...n.components};return d?e.jsx(d,{...n,children:e.jsx(s,{...n})}):s(n)}export{Y as default};
