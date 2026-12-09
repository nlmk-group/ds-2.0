import{j as e}from"./icons-Bxu0fHTk.js";import{u as C,M as v,U as k}from"./blocks-BVi8fu1i.js";import{P as N,T as O,C as m}from"./Tests-B9Lz38xR.js";import{I as d}from"./index-DVxCwWzN.js";import{r as T,R as y}from"./iframe-CnslZqWi.js";import{u as A,H as B,t as w,l as E,P}from"./usePreviewTheme-Dy_9z-QE.js";import{C as M}from"./index-D7jFdI1y.js";import{s as u,H as R,E as n}from"./Header-B-iapbzz.js";/* empty css               */import{T as s}from"./index-COjEWgVk.js";import{T as D}from"./types-CpBSVUgC.js";import{s as i,I as F,a as q}from"./IconCatalog-C8lsE01U.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./IconFrame-DhQHX0SH.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./copyToClipboard-BdIhqO8F.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";P.languages["shell-command"]={function:/^\S+/m,keyword:/\binstall\b/,variable:/-D\b/,string:/[^\s]+/};function p({code:o,shell:t=!1}){const r=A();return e.jsx(B,{code:o,language:t?"shell-command":"javascript",theme:r===D.DARK?w.vsDark:E,children:({tokens:c,style:f,getTokenProps:b})=>e.jsx("pre",{className:t?void 0:i.buildSource,style:f,children:e.jsx("code",{children:c.map((I,a)=>e.jsxs(y.Fragment,{children:[a>0&&`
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
`,e.jsx(k,{children:e.jsx(m.Provider,{value:d,children:e.jsx(G,{})})})]})}function wo(o={}){const{wrapper:t}={...C(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(x,{...o})}):x()}function j(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{wo as default};
