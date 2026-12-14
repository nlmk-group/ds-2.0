import{j as e}from"./icons-BBmS8kV3.js";import{u as C,M as v,U as k}from"./blocks-KjokNA_c.js";import{P as N,T as O,C as m}from"./Tests-nYmf37QA.js";import{I as d}from"./index-C2lrAaNz.js";import{r as T,R as y}from"./iframe-BKmc9y2H.js";import{u as A,H as B,t as w,l as E,P}from"./usePreviewTheme-dlrDYzvm.js";import{C as M}from"./index-Ddj_tNFM.js";import{s as u,H as R,E as n}from"./Header-Bnd9vDEc.js";/* empty css               */import{T as s}from"./index-C5FkhLuA.js";import{T as D}from"./types-CpBSVUgC.js";import{s as i,I as F,a as q}from"./IconCatalog-C85cGa_A.js";import"./index-DyPDRlVi.js";import"./index-BY-F36Sb.js";import"./index-BKAk75dW.js";import"./index-Dlu4TChw.js";import"./index-8q0030lK.js";import"./useSwipeToClose-DEo2UaxB.js";import"./useDialogFocus-BbCMoqOZ.js";import"./floating-ui.react-o45Qoj-G.js";import"./IconFrame-VQdVOthk.js";import"./index-CIe-hiO6.js";import"./index-DPS_CbRT.js";import"./generateUUID-M57HTP56.js";import"./copyToClipboard-BdIhqO8F.js";import"./StaticIcon-DsLzs5ST.js";import"./index-BV7irbLT.js";import"./index-Dw-yKEuZ.js";import"./index-D4G6WTK3.js";import"./index-BOaJBi47.js";import"./index-PJ_-OMvF.js";import"./index-3Be1n6zf.js";import"./index-CUN-8Rhf.js";import"./colorsMapping-C6bFIk14.js";import"./index-D41EM2V7.js";import"./index-DvpFdfnw.js";import"./useFloatingReferenceSync-DsVuxd_1.js";import"./index-BOQvLtwE.js";import"./index-Cs-T6Slm.js";import"./types-TdnjS80C.js";import"./index-D6rQDQaP.js";import"./index-Dg2Kz7fe.js";import"./index-CdtDvPT7.js";import"./index-B91T6x3M.js";import"./index-JI399wyC.js";import"./sizesMapping-D8QavrGc.js";import"./index-6duUNc0Z.js";import"./index-CenDJBvR.js";import"./index-D0ZupASL.js";import"./index-xHVxbugd.js";import"./index-DH6TAKsE.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-B_q8gLKF.js";import"./usePresentation--fc4i0iU.js";import"./index-CT-jhm8M.js";import"./index-BPdaOjRW.js";import"./DensityProvider-C2_82yHR.js";import"./index-CS_ojMR8.js";import"./index-Dtx3W33b.js";import"./index-_39K_qZp.js";import"./index-Tk8n9P-r.js";import"./index--Hozkncw.js";import"./index-CyWFjO5s.js";import"./index-DDxxqArI.js";import"./index-DYAu8IXQ.js";import"./index-Cv0PacZv.js";import"./index-4L37AADA.js";import"./index-CNO1qzpO.js";import"./index-CKj825sx.js";import"./index-DUy27cQh.js";import"./index-6u_LSBPk.js";import"./index-D0HwcZ_j.js";import"./index-D0N7uijz.js";import"./index-DxEnPePE.js";import"./index-CjA9Ys0j.js";import"./index-DYzl6N5I.js";import"./index-DGSNYDvP.js";import"./index-DmLp3x5l.js";import"./index-I75ek0Qb.js";import"./index-CxujVF9P.js";import"./index-Dg1cxMGY.js";import"./index-Dvfa4Uul.js";import"./index-CItrkSE1.js";import"./index-CZWsan5I.js";import"./index-DUtc2BX9.js";import"./index-gcCpF2qp.js";import"./index-Bh6sg2S7.js";import"./useThemeSwitcher-BM5HXRrx.js";import"./index-BN43nfdd.js";import"./index-Ch2_mrWT.js";import"./index-CRsxoB6k.js";import"./ComboBox-8zrprE3L.js";import"./index-lejs459W.js";import"./index-BoTWr_kA.js";import"./TreeList-BLhx7R5a.js";import"./constants-OC4IGwVf.js";P.languages["shell-command"]={function:/^\S+/m,keyword:/\binstall\b/,variable:/-D\b/,string:/[^\s]+/};function p({code:o,shell:t=!1}){const r=A();return e.jsx(B,{code:o,language:t?"shell-command":"javascript",theme:r===D.DARK?w.vsDark:E,children:({tokens:c,style:f,getTokenProps:b})=>e.jsx("pre",{className:t?void 0:i.buildSource,style:f,children:e.jsx("code",{children:c.map((I,a)=>e.jsxs(y.Fragment,{children:[a>0&&`
`,e.jsx("span",{className:t?void 0:i.buildLine,children:I.map((g,S)=>e.jsx("span",{...b({token:g})},S))})]},a))})})})}const l="Icon",L=`import { Icon, OptionItem, SimpleSelect } from '@nlmk/ds-2.0';
import { useState } from 'react';

const App = () => {
  const [equipment, setEquipment] = useState('crane');
  const name = equipment === 'crane' ? 'IconTackleCrane24' : 'IconSearchOutlined24';
  return (
    <>
      <SimpleSelect
        label="Иконка каталога"
        value={equipment}
        onChange={value => setEquipment(String(value))}
        style={{ width: 220 }}
      >
        <OptionItem value="crane" label="Кран">Кран</OptionItem>
        <OptionItem value="search" label="Поиск">Поиск</OptionItem>
      </SimpleSelect>
      <Icon name={name} color="primary" containerSize={32} />
    </>
  );
};

export default App;
`,h=`import { build } from 'esbuild';

await build({
  entryPoints: ['src/main.tsx'],
  outfile: 'dist/app.js',
  bundle: true,
  minify: true,
  jsx: 'automatic',
  splitting: false,
  conditions: ['module', 'nlmk-single-file']
});`,H=`import { Icon } from '@nlmk/ds-2.0';

const App = () => (
  <Icon
    name="IconSearchOutlined24"
    color="inherit"
    htmlColor="#0B74DE"
  />
)

export default App;
`,U=`import { Badge, Icon } from '@nlmk/ds-2.0';

const App = () => (
  <Icon
    name="IconAddPlusCircleFilled32"
    badge={<Badge size="s" color="error">9</Badge>}
  />
)

export default App;
`,_=`import { Button, IconSearchOutlined24 } from '@nlmk/ds-2.0';

const App = () => <Button startIcon={<IconSearchOutlined24 />}>Поиск</Button>;

export default App;
`,z=`import { Button, IconSearchOutlined24, IconCloseOutlined24 } from '@nlmk/ds-2.0';
import { createIconSet } from '@nlmk/ds-2.0/createIconSet';
import { useState } from 'react';

const SearchIcon = createIconSet({ search: IconSearchOutlined24, close: IconCloseOutlined24 });

const App = () => {
  const [open, setOpen] = useState(false);
  return (
    <Button startIcon={<SearchIcon name={open ? 'close' : 'search'} />} onClick={() => setOpen(!open)}>
      {open ? 'Закрыть поиск' : 'Открыть поиск'}
    </Button>
  );
};

export default App;
`,G=()=>{const[o,t]=T.useState(1),r=c=>o===c;return e.jsxs("div",{className:u.wrapper,children:[e.jsx(R,{title:l,description:e.jsxs("span",{className:i.iconIntro,children:["Для кнопки поиска импортируйте ",e.jsx("code",{children:"IconSearchOutlined24"})," и используйте"," ",e.jsx("code",{children:"<IconSearchOutlined24 />"}),". Если название иконки хранится в переменной ",e.jsx("code",{children:"iconName"}),", передайте его так: ",e.jsx("code",{children:"<Icon name={iconName} />"}),". В примере с кнопкой поиска прямой импорт уменьшил размер JS-файла после сжатия с ",e.jsx("code",{children:"482 кБ"})," до ",e.jsx("code",{children:"77 кБ"}),"."]}),isStable:!0,codeLink:`https://github.com/nlmk-group/ds-2.0/tree/main/src/components/${l}`}),e.jsx("div",{className:u.tabs,children:e.jsxs(s,{children:[e.jsx(s.Tab,{label:"Каталог",active:r(1),onClick:()=>t(1)}),e.jsx(s.Tab,{label:"Примеры кода",active:r(0),onClick:()=>t(0)}),e.jsx(s.Tab,{label:"Тестирование",active:r(2),onClick:()=>t(2)})]})}),r(1)&&e.jsx(F,{}),o==0&&e.jsxs(e.Fragment,{children:[e.jsx(n,{description:"Иконка в кнопке: передайте её в startIcon или endIcon.",code:_}),e.jsx(n,{description:"Используйте createIconSet, когда заранее известны все варианты. Нажмите кнопку, чтобы сменить иконку.",code:z}),e.jsx(n,{description:"Если имя приходит из данных, передайте его в Icon. Выберите иконку в списке.",code:L}),e.jsx(n,{description:"Пользовательский цвет через color=inherit и htmlColor.",code:H}),e.jsx(n,{description:"Отображение бейджа поверх иконки через prop badge.",code:U}),e.jsxs("section",{className:i.buildGuide,"aria-labelledby":"icon-esbuild-heading",children:[e.jsx("h3",{id:"icon-esbuild-heading",children:"Весь каталог иконок в одном JS-файле"}),e.jsxs("p",{children:["Для приложения, где пользователь может выбрать любую иконку, включите ",e.jsx("code",{children:"nlmk-single-file"})," в esbuild. Тогда ",e.jsx("code",{children:"Icon"})," по имени и именованные импорты используют одну копию каждого SVG."]}),e.jsxs("div",{className:i.buildLayout,children:[e.jsxs("div",{className:i.buildSteps,children:[e.jsx("h4",{children:"Установите зависимости"}),e.jsx(p,{shell:!0,code:`npm install @nlmk/ds-2.0@2.33.4
npm install -D esbuild`}),e.jsx("h4",{children:"Настройте сборку"}),e.jsxs("p",{children:["Сохраните ",e.jsx("code",{children:"build.mjs"})," в корне проекта. Замените ",e.jsx("code",{children:"src/main.tsx"})," на свой входной файл. Если сборка уже настроена, добавьте ",e.jsx("code",{children:"nlmk-single-file"})," к существующим условиям и укажите ",e.jsx("code",{children:"splitting: false"}),"."]}),e.jsx("h4",{children:"Запустите сборку"}),e.jsx(p,{shell:!0,code:"node build.mjs"}),e.jsxs("p",{children:["Результат появится в ",e.jsx("code",{children:"dist/app.js"}),"."]})]}),e.jsxs("div",{className:i.buildFile,children:[e.jsxs("div",{className:i.buildToolbar,children:[e.jsx("strong",{children:"build.mjs"}),e.jsx(M,{code:h,label:"Копировать build.mjs"})]}),e.jsx(p,{code:h})]})]}),e.jsxs("p",{className:i.buildResult,children:[e.jsx("strong",{children:"На 400 кБ меньше после gzip."})," Полный каталог в контрольной сборке занимает 819 кБ вместо 1 219 кБ. В файл вошли все 1 807 иконок по одному разу."]})]})]}),o!==2&&e.jsx(N,{argsTypes:q}),o==2&&e.jsx(O,{componentName:l})]})};function x(o){return m||j("ComponentReference",!1),m.Provider||j("ComponentReference.Provider",!0),e.jsxs(e.Fragment,{children:[e.jsx(v,{title:"Components/Icon/Info",component:d,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=521-25487"}}}),`
`,e.jsx(k,{children:e.jsx(m.Provider,{value:d,children:e.jsx(G,{})})})]})}function Mo(o={}){const{wrapper:t}={...C(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(x,{...o})}):x()}function j(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Mo as default};
