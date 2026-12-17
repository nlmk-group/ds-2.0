import{j as e}from"./icons-BVTK_0fk.js";import{u as C,M as v,U as k}from"./blocks-BVZXo54B.js";import{P as N,T as O,C as m}from"./Tests-6hm_MZZJ.js";import{I as d}from"./index-stI1vMI5.js";import{r as T,R as y}from"./iframe-CWxoAwKP.js";import{u as A,H as B,t as w,l as E,P}from"./usePreviewTheme-6A-8qGA2.js";import{C as M}from"./index-DR8OOgm5.js";import{s as u,H as R,E as n}from"./Header-BZNi_Na9.js";/* empty css               */import{T as s}from"./index-3GPezEHN.js";import{T as D}from"./types-CpBSVUgC.js";import{s as i,I as F,a as q}from"./IconCatalog-CTY52CVN.js";import"./index-CGnD2UQj.js";import"./index-BgY4PkTG.js";import"./index-Ct0C4eys.js";import"./index-BdWzvDyD.js";import"./index-wAawFWVb.js";import"./useSwipeToClose-DYjFzIDf.js";import"./useDialogFocus-CVSrt5Rc.js";import"./floating-ui.react-CIKejUTv.js";import"./IconFrame-CzrjDn7i.js";import"./index-BPglQAYM.js";import"./index-mV7yBM59.js";import"./generateUUID-M57HTP56.js";import"./copyToClipboard-BdIhqO8F.js";import"./StaticIcon-CiSCxXGY.js";import"./index-C4WtmCrI.js";import"./index-DgV61OC9.js";import"./index-BTBmGZw0.js";import"./index-C6CLn-qN.js";import"./index-BZMHXrPf.js";import"./index-CTM0uotH.js";import"./index-C_jNUwkt.js";import"./colorsMapping-C6bFIk14.js";import"./index-iVOMVOaX.js";import"./index-srW8AnuV.js";import"./useFloatingReferenceSync-ChzV_e4R.js";import"./index-Cw4DtkDV.js";import"./index-Dhxfr74C.js";import"./types-TdnjS80C.js";import"./index-Cfl-MaiH.js";import"./index-CibVL6EW.js";import"./index-Ddq3vpNA.js";import"./index-GlRDMW7K.js";import"./index-DPlqXYRm.js";import"./sizesMapping-D8QavrGc.js";import"./index-BBdfzI3G.js";import"./index-DDu47UJp.js";import"./index-NRcsKAfL.js";import"./index-D395StUB.js";import"./index-Cu1k3bU2.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-CVAl4uoc.js";import"./usePresentation-vVQKMggN.js";import"./index-D_yUn7Bx.js";import"./index-G7Na61HI.js";import"./DensityProvider-DtSqRFvD.js";import"./index-o4N1j84A.js";import"./index-DQrkHVCl.js";import"./index-DIdT0DU5.js";import"./index-Db6KUmYi.js";import"./index-CiyBaZUe.js";import"./index-B9YvP2KV.js";import"./index-cJ0ZjySX.js";import"./index-BsPr4fyN.js";import"./index-Bply1RPt.js";import"./index-BnvGm6GV.js";import"./index-CEsbEVlZ.js";import"./index-C-chd-a9.js";import"./index-DibARx3n.js";import"./index-DeQELX2h.js";import"./index-CZeyJipb.js";import"./index-BxQPXdmE.js";import"./index-Cpi22zzT.js";import"./index-CV7_s14r.js";import"./index-C70Mdphr.js";import"./index-DCPHt0I3.js";import"./index-phedcb3F.js";import"./index-CizqrwTi.js";import"./index-DyX-Kusz.js";import"./index-BRYqqX4V.js";import"./index-CspsDNO8.js";import"./index-DlGvqKTs.js";import"./index-D-8BdUJS.js";import"./index-B8kSBxxd.js";import"./index-Bbhh9QDz.js";import"./index-CKqNRPb0.js";import"./useThemeSwitcher-BP-RssgW.js";import"./index-DJ44FvcL.js";import"./index-OnVN42xR.js";import"./index-B-_I9n_G.js";import"./ComboBox-DqJGOGWi.js";import"./index-Dz_5XJTT.js";import"./index-PIvqcd86.js";import"./TreeList-DOiMgbyN.js";import"./constants-DmqWww27.js";import"./useExamplePalette-BFeyzOrK.js";P.languages["shell-command"]={function:/^\S+/m,keyword:/\binstall\b/,variable:/-D\b/,string:/[^\s]+/};function p({code:o,shell:t=!1}){const r=A();return e.jsx(B,{code:o,language:t?"shell-command":"javascript",theme:r===D.DARK?w.vsDark:E,children:({tokens:c,style:f,getTokenProps:b})=>e.jsx("pre",{className:t?void 0:i.buildSource,style:f,children:e.jsx("code",{children:c.map((I,a)=>e.jsxs(y.Fragment,{children:[a>0&&`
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
`,e.jsx(k,{children:e.jsx(m.Provider,{value:d,children:e.jsx(G,{})})})]})}function Ro(o={}){const{wrapper:t}={...C(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(x,{...o})}):x()}function j(o,t){throw new Error("Expected "+(t?"component":"object")+" `"+o+"` to be defined: you likely forgot to import, pass, or provide it.")}export{Ro as default};
