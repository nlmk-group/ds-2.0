import{j as t}from"./icons-Bxu0fHTk.js";import{u as c,M as v,U as y}from"./blocks-BVi8fu1i.js";import{P as f,T as D,C as p}from"./Tests-B9Lz38xR.js";import{D as n}from"./index-DhWBFelq.js";import{r as x}from"./iframe-CnslZqWi.js";import{s as a,H as u,E as r}from"./Header-B-iapbzz.js";import{F as b}from"./FigmaEmbed-BAq65vY8.js";/* empty css               */import{T as s}from"./index-COjEWgVk.js";import{a as h}from"./argsTypes-5K1PjxQP.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./localeMapping-Cf4j9Ek8.js";import"./hook-tNaY6cSR.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./index-Br8RG405.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const o=`{{
  width: '100%',
  padding: 30,
  display: 'flex',
  flexDirection: 'column',
  gap: '12px'
}}`,g=`{{
    width: '100%',
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
}}`,m="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=533-6991",j=()=>{const[i,e]=x.useState(0);return t.jsxs("div",{className:a.wrapper,children:[t.jsx(u,{title:"Divider",description:"Divider разделяет контент на логические блоки и поддерживает горизонтальный и вертикальный режим. Компонент настраивается через стиль линии, позицию контента и тип отображения.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/Divider",figmaLink:m}),t.jsx("div",{className:a.tabs,children:t.jsxs(s,{children:[t.jsx(s.Tab,{label:"Разработчику",active:Number(i)===0,onClick:()=>e(0)}),t.jsx(s.Tab,{label:"Дизайнеру",active:Number(i)===1,onClick:()=>e(1)}),t.jsx(s.Tab,{label:"Тестирование",active:Number(i)===2,onClick:()=>e(2)})]})}),Number(i)==0&&t.jsxs(t.Fragment,{children:[t.jsx(r,{description:"Базовый горизонтальный Divider с текстом.",code:`import { Divider } from '@nlmk/ds-2.0';

export default () => (
  <div style=${o}>
    <Divider>
      <span style={{color: "var(--steel-90)"}}>
        Divider по умолчанию
      </span>
    </Divider>
  </div>
)
`}),t.jsx(r,{description:"Пунктирный Divider через dashed.",code:`import { Divider } from '@nlmk/ds-2.0';

export default () => (
  <div style=${o}>
    <Divider dashed>
      <span style={{color: "var(--steel-90)"}}>
        Divider по умолчанию
      </span>
    </Divider>
  </div>
)
`}),t.jsx(r,{description:"Позиционирование контента: left, center и right.",code:`import { Divider } from '@nlmk/ds-2.0';

export default () => (
  <div style=${o}>
    <Divider orientation="left">
      <span style={{color: "var(--steel-90)"}}>
        Вариант ориентации Divider влево
      </span>
    </Divider>
    <br/>
    <Divider orientation="right">
      <span style={{color: "var(--steel-90)"}}>
        Вариант ориентации Divider вправо
      </span>
    </Divider>
    <br/>
    <Divider orientation="center">
      <span style={{color: "var(--steel-90)"}}>
        Вариант ориентации Divider по центру
      </span>
    </Divider>
  </div>
)
`}),t.jsx(r,{description:"Кастомный отступ контента через orientationSpace.",code:`import { Divider } from '@nlmk/ds-2.0';

export default () => (
  <div style=${o}>
    <Divider
      orientation="left"
      orientationSpace={68}
    >
      <span style={{color: "var(--steel-90)"}}>
        Кастомизация размера пространства
      </span>
    </Divider>
    <br/>
    <Divider
      orientation="right"
      orientationSpace={72}
    >
      <span style={{color: "var(--steel-90)"}}>
        Кастомизация размера пространства
      </span>
    </Divider>
  </div>
)
`}),t.jsx(r,{description:"Вертикальный Divider для inline/flex-контейнера.",code:`import { Divider } from '@nlmk/ds-2.0';

export default () => (
  <div style=${o}>
    <div
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <span style={{color: "var(--steel-90)"}}>
        Текст №1
      </span>
      <Divider type="vertical" />
      <span style={{color: "var(--steel-90)"}}>
        Текст №2
      </span>
      <Divider
        dashed
        type="vertical"
      />
      <span style={{color: "var(--steel-90)"}}>
        Текст №3
      </span>
    </div>
  </div>
)
`}),t.jsx(r,{minHeight:400,description:"Комбинированные сценарии с текстом, кнопками и иконками.",code:`import { Divider, Button, Icon, IconChemical24 } from '@nlmk/ds-2.0';

export default () =>(
  <div style=${g}>
    <Divider dashed />
    <div
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <span style={{color: "var(--steel-90)"}}>
        Текст №1
      </span>
      <Divider type="vertical" />
      <span style={{color: "var(--steel-90)"}}>
        Текст №2
      </span>
      <Divider
        dashed
        type="vertical"
      />
      <span style={{color: "var(--steel-90)"}}>
        Текст №3
      </span>
    </div>
    <Divider dashed>
      <Button type="button">
          Нажать
      </Button>
    </Divider>
    <div
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <div
        style={{
          alignItems: 'center',
          display: 'flex'
        }}
      >
        <span style={{color: "var(--steel-90)"}}>
          Текст №1
        </span>
      </div>
      <Divider type="vertical" />
      <Button type="button" variant="secondary">
        <span>
          Нажать
        </span>
      </Button>
      <Divider
        dashed
        type="vertical"
      />
      <Button type="button" color="ghost" variant="secondary">
        <IconChemical24 />
      </Button>
    </div>
    <Divider orientation="left">
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          gap: '8px'
        }}
      >
        <span style={{color: "var(--steel-90)"}}>
          Экспертиза
        </span>
        <Button type="button" color="ghost" variant="secondary">
          <IconChemical24 />
        </Button>
      </div>
    </Divider>
    <Divider dashed />
  </div>
)
`}),t.jsx(f,{argsTypes:h})]}),Number(i)==1&&t.jsx(b,{url:m}),Number(i)==2&&t.jsx(D,{componentName:"Divider"})]})};function d(i){return p||l("ComponentReference",!1),p.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(v,{title:"Components/Divider/Info",component:n,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=533-6991"},jest:["Divider.test.tsx"]}}),`
`,t.jsx(y,{children:t.jsx(p.Provider,{value:n,children:t.jsx(j,{})})})]})}function mi(i={}){const{wrapper:e}={...c(),...i.components};return e?t.jsx(e,{...i,children:t.jsx(d,{...i})}):d()}function l(i,e){throw new Error("Expected "+(e?"component":"object")+" `"+i+"` to be defined: you likely forgot to import, pass, or provide it.")}export{mi as default};
