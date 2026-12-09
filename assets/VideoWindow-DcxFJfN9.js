import{j as t}from"./icons-Bxu0fHTk.js";import{u as d,M as u,U as c}from"./blocks-BVi8fu1i.js";import{P as f,T as b,C as r}from"./Tests-B9Lz38xR.js";import{V as m}from"./index-Br8RG405.js";import{r as y}from"./iframe-CnslZqWi.js";import{s as p,H as g,E as s}from"./Header-B-iapbzz.js";import{F as x}from"./FigmaEmbed-BAq65vY8.js";import{T as i}from"./index-COjEWgVk.js";import"./index-C8Dxwlvb.js";import"./index-Bm-2dDh0.js";import"./index-DWNCB1kg.js";import"./index-nAHBpyLT.js";import"./index-CnCpLa1o.js";import"./useDialogFocus-gLBXDahJ.js";import"./floating-ui.react-Ef3bVfjL.js";import"./localeMapping-Cf4j9Ek8.js";import"./usePreviewTheme-Dy_9z-QE.js";import"./IconFrame-DhQHX0SH.js";import"./types-CpBSVUgC.js";import"./StaticIcon-CrtbBtfB.js";import"./index-BUUo-fUh.js";import"./index-C91T-Jhk.js";import"./index-DwlQwyYL.js";import"./index-CnPuLgkO.js";import"./index-IQUMG-jq.js";import"./index-CjsGZ7pW.js";import"./index-VuwvyZyn.js";import"./colorsMapping-C6bFIk14.js";import"./index-CevFCcTG.js";import"./index-zjGfe83f.js";import"./useFloatingReferenceSync-Be5jMyGV.js";import"./index-BdhlgwVE.js";import"./index-qRsWF5oT.js";import"./types-TdnjS80C.js";import"./index-dLPr_oGS.js";import"./index-BTs1MbMN.js";import"./generateUUID-M57HTP56.js";import"./index-CamiQXQT.js";import"./index-DkYP1hP1.js";import"./index-jIxGXURI.js";import"./index-DRAkBWYH.js";import"./index-BBzAeWoD.js";import"./sizesMapping-D8QavrGc.js";import"./index-D_V5QzZ5.js";import"./index-DubFjo0A.js";import"./index-BQCSixn0.js";import"./index-reEX8fEG.js";import"./index-DSNjC6nJ.js";import"./hook-tNaY6cSR.js";import"./index-DhWBFelq.js";import"./index-BYkS-IIt.js";import"./index-CuodTdK1.js";import"./index-DHZWxHKn.js";import"./index-ByxkeKOc.js";import"./index-CW3Rp6iJ.js";import"./index-CVBOFsa2.js";import"./index-DVxCwWzN.js";import"./index-BXVuS4B1.js";import"./index-m_ngY8aJ.js";import"./index-BIKLg1Q_.js";import"./index-BJQh7V7o.js";import"./index-DVXslc-K.js";import"./index-Bke7ReAY.js";import"./index-B6kEqTyq.js";import"./index-BCJsTLF5.js";import"./index-Ds-2XFdw.js";import"./index-DVEWrg26.js";import"./index-DT2ALmfR.js";import"./index-DCmHpve0.js";import"./index-uwkY0AHO.js";import"./index-JJ8T7kK5.js";import"./index-DgH76F88.js";import"./index-C-l58G4B.js";import"./index-BqFPqhvU.js";import"./index-CZhUPSAT.js";import"./index-DaZb65Hv.js";import"./index-DEw1YPyv.js";import"./index-Dfx0bLzR.js";import"./index-D3316kcP.js";import"./index-tlD8Y6os.js";import"./index-cQb-WhfL.js";import"./index-CeFn_H3U.js";import"./useThemeSwitcher-BS3OZiVc.js";import"./index-DdVDuWR_.js";import"./index-MBgNNl8f.js";import"./ComboBox-0OGWbk7a.js";import"./index-DF5zXu14.js";import"./index-DnWAKtKC.js";import"./TreeList-v5yaM8Eu.js";import"./constants-CzKqqBEx.js";import"./index-D7jFdI1y.js";import"./copyToClipboard-BdIhqO8F.js";const V={videoUrl:{description:"Ссылка на видеофайл или поток",table:{defaultValue:{summary:""},type:{summary:"string"}},required:!0},id:{description:"Уникальный идентификатор видео элемента",table:{defaultValue:{summary:""},type:{summary:"string"}}},title:{description:"Заголовок видео",table:{defaultValue:{summary:""},type:{summary:"string"}}},autoPlay:{description:"Включает автоматическое воспроизведение видео при открытии",table:{defaultValue:{summary:!1},type:{summary:"boolean"}}},resizable:{description:"Включает возможность изменения размера окна",table:{defaultValue:{summary:!1},type:{summary:"boolean"}}},draggable:{description:"Включает возможность перетаскивания окна",table:{defaultValue:{summary:!1},type:{summary:"boolean"}}},draggableStartPosition:{description:"Начальная позиция окна при перетаскивании",table:{defaultValue:{summary:"undefined"},type:{summary:"{ x: number; y: number }"}}},onClose:{description:"Callback, вызываемый для закрытия окна с видео",action:"окно закрыто",table:{type:{summary:"() => void"}},required:!0},className:{description:"Дополнительный CSS класс",table:{defaultValue:{summary:"undefined"},type:{summary:"string"}}},style:{description:"Дополнительные CSS стили",table:{defaultValue:{summary:"undefined"},type:{summary:"CSSProperties"}}}},n="https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2",w=()=>{const[e,o]=y.useState(0);return t.jsxs("div",{className:p.wrapper,children:[t.jsx(g,{title:"VideoWindow",description:"VideoWindow отображает видео в отдельном плавающем окне с управлением размером, позицией, сворачиванием, полноэкранным режимом и локализацией элементов управления.",isStable:!0,codeLink:"https://github.com/nlmk-group/ds-2.0/tree/main/src/components/VideoWindow",figmaLink:n}),t.jsx("div",{className:p.tabs,children:t.jsxs(i,{children:[t.jsx(i.Tab,{label:"Разработчику",active:Number(e)===0,onClick:()=>o(0)}),t.jsx(i.Tab,{label:"Дизайнеру",active:Number(e)===1,onClick:()=>o(1)}),t.jsx(i.Tab,{label:"Тестирование",active:Number(e)===2,onClick:()=>o(2)})]})}),Number(e)===0&&t.jsxs(t.Fragment,{children:[t.jsx(s,{minHeight:400,description:"Базовый сценарий с `autoPlay`, `draggable`, `resizable` и закрытием окна через `onClose`.",code:`import React, { useState } from 'react';
import { VideoWindow, Button } from '@nlmk/ds-2.0';

const App = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', position: 'relative', minHeight: 400 }}>
      <Button type="button" onClick={() => setIsVideoOpen(true)}>
        Открыть видео
      </Button>

      {isVideoOpen && (
        <VideoWindow
          videoUrl="https://www.w3schools.com/html/mov_bbb.mp4"
          title="Демо-видео"
          autoPlay
          draggable
          resizable
          draggableStartPosition={{ x: 20, y: 60 }}
          onClose={() => setIsVideoOpen(false)}
        />
      )}
    </div>
  );
};

export default App;`}),t.jsx(s,{minHeight:400,description:"Локализация контролов окна через `locale` (пример: `en`).",code:`import React, { useState } from 'react';
import { VideoWindow, Button } from '@nlmk/ds-2.0';

const App = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', position: 'relative', minHeight: 300 }}>
      <Button type="button" onClick={() => setIsVideoOpen(true)}>
        Открыть видео
      </Button>

      {isVideoOpen && (
        <VideoWindow
          videoUrl="https://www.w3schools.com/html/mov_bbb.mp4"
          title="Демонстрация оборудования"
          locale="en"
          autoPlay={false}
          style={{ position: 'absolute', left: 0, top: 56 }}
          onClose={() => setIsVideoOpen(false)}
        />
      )}
    </div>
  );
};

export default App;`}),t.jsx(s,{minHeight:400,description:"Кастомный ReactNode-заголовок через `title` и стартовая позиция окна через `draggableStartPosition`.",code:`import React, { useState } from 'react';
import { VideoWindow, Button, Box, Typography, Icon } from '@nlmk/ds-2.0';

const App = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', position: 'relative', minHeight: 300 }}>
      <Button type="button" onClick={() => setIsVideoOpen(true)}>
        Открыть с кастомным заголовком
      </Button>

      {isVideoOpen && (
        <VideoWindow
          videoUrl="https://www.w3schools.com/html/mov_bbb.mp4"
          title={
            <Box gap="8px" alignItems="center">
              <Icon name="IconInfoOutlined16" htmlColor="var(--unique-white)" />
              <Typography variant="Body1-Medium" color="var(--unique-white)">
                Видеоурок по компоненту
              </Typography>
            </Box>
          }
          draggable
          draggableStartPosition={{ x: 80, y: 80 }}
          style={{ position: 'absolute', left: 0, top: 56 }}
          onClose={() => setIsVideoOpen(false)}
        />
      )}
    </div>
  );
};

export default App;`}),t.jsx(f,{argsTypes:V})]}),Number(e)===1&&t.jsx(x,{url:n}),Number(e)===2&&t.jsx(b,{componentName:"VideoWindow"})]})};function a(e){return r||l("ComponentReference",!1),r.Provider||l("ComponentReference.Provider",!0),t.jsxs(t.Fragment,{children:[t.jsx(u,{title:"Components/VideoWindow/Info",component:m,parameters:{design:{type:"figma",url:"https://www.figma.com/design/kldVs3ebNRcxsgYGttpDbU/NLMK-UI?node-id=287-2"},jest:["VideoWindow.test.tsx"]}}),`
`,t.jsx(c,{children:t.jsx(r.Provider,{value:m,children:t.jsx(w,{})})})]})}function ne(e={}){const{wrapper:o}={...d(),...e.components};return o?t.jsx(o,{...e,children:t.jsx(a,{...e})}):a()}function l(e,o){throw new Error("Expected "+(o?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{ne as default};
