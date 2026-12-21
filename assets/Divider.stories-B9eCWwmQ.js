import{j as e}from"./iframe-Ck4Gbl0L.js";import"./index-lLQtHwYX.js";import"./index-B_jgpl5Z.js";import{D as s}from"./index-B8M7GG67.js";import{k as m}from"./index-CLasVnjv.js";import"./index-BycpSs2U.js";import{T as a}from"./index-B_kLj5F2.js";import{a as l}from"./argsTypes-CEwGTCul.js";import"./preload-helper-PPVm8Dsz.js";import"./index-HRl3pzl6.js";import"./index-AbuWGOmL.js";import"./24-Cs5G3W5j.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./localeMapping-Cf4j9Ek8.js";import"./getIcon-lKcvsspS.js";const v="Divider-module__example___ONw5e",y="Divider-module__caption___-o05d",D="Divider-module__metadata___IDWJP",h="Divider-module__section___1Hl2a",i={example:v,caption:y,metadata:D,section:h},O={title:"Components/Divider/Stories",component:s,argTypes:l},n=r=>e.jsxs("div",{className:i.example,children:[e.jsx(a,{children:"План на смену · 180 т"}),e.jsx(s,{...r}),e.jsx(a,{children:"Выпуск за смену · 186 т"})]});n.storyName="Сплошная линия";const u=r=>e.jsxs("div",{className:i.example,children:[e.jsx(a,{children:"Первая партия · 96 т"}),e.jsx(a,{children:"Вторая партия · 90 т"}),e.jsx(s,{...r}),e.jsx(a,{children:"Итого · 186 т"})]});u.storyName="Пунктир перед итогом";u.args={dashed:!0};const d=r=>e.jsxs("div",{className:i.example,children:[e.jsx(s,{...r,orientation:"left",children:"Начало смены"}),e.jsx(s,{...r,orientation:"center",children:"Перерыв"}),e.jsx(s,{...r,orientation:"right",children:"Конец смены"})]});d.storyName="Положение подписи";const o=r=>e.jsxs("div",{className:i.example,children:[e.jsx(s,{orientation:"left",...r,children:"Приёмка"}),e.jsx(s,{orientation:"right",...r,children:"Отгрузка"})]});o.storyName="Отступ подписи от края";o.args={orientationSpace:64};const t=r=>e.jsx("div",{className:i.example,children:e.jsxs("div",{className:i.metadata,children:[e.jsx(a,{children:"Цех № 2"}),e.jsx(s,{...r}),e.jsx(a,{children:"Смена А"})]})});t.storyName="Вертикальная линия между реквизитами";t.args={type:"vertical"};const p=r=>e.jsxs("div",{className:i.example,children:[e.jsx(s,{orientation:"left",className:i.section,...r,children:e.jsxs("span",{className:i.caption,children:[e.jsx(m,{}),"Лаборатория"]})}),e.jsx(a,{children:"Проба № 24 передана на анализ."})]});p.storyName="Подпись с иконкой и дополнительным отступом";const c=r=>e.jsxs("div",{className:i.example,children:[e.jsx(s,{orientation:"left",...r,children:"Контроль качества"}),e.jsxs("div",{className:i.metadata,children:[e.jsx(a,{children:"Проба № 24"}),e.jsx(s,{type:"vertical"}),e.jsx(a,{children:"Цех № 2"})]}),e.jsx(s,{dashed:!0}),e.jsx(a,{children:"Результат передан в лабораторию."})]});c.storyName="Горизонтальный и вертикальный разделители вместе";const W=["DividerDefault","DividerDashed","DividerOrientation","DividerOrientationWithCustomSpace","DividerVertical","DividerCustomClassName","DividerType"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Typography>План на смену · 180 т</Typography>
    <Divider {...args} />
    <Typography>Выпуск за смену · 186 т</Typography>
  </div>`,...n.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Typography>Первая партия · 96 т</Typography>
    <Typography>Вторая партия · 90 т</Typography>
    <Divider {...args} />
    <Typography>Итого · 186 т</Typography>
  </div>`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Divider {...args} orientation="left">
      Начало смены
    </Divider>
    <Divider {...args} orientation="center">
      Перерыв
    </Divider>
    <Divider {...args} orientation="right">
      Конец смены
    </Divider>
  </div>`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Divider orientation="left" {...args}>
      Приёмка
    </Divider>
    <Divider orientation="right" {...args}>
      Отгрузка
    </Divider>
  </div>`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <div className={styles.metadata}>
      <Typography>Цех № 2</Typography>
      <Divider {...args} />
      <Typography>Смена А</Typography>
    </div>
  </div>`,...t.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Divider orientation="left" className={styles.section} {...args}>
      <span className={styles.caption}>
        <IconChemical24 />
        Лаборатория
      </span>
    </Divider>
    <Typography>Проба № 24 передана на анализ.</Typography>
  </div>`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Divider orientation="left" {...args}>
      Контроль качества
    </Divider>
    <div className={styles.metadata}>
      <Typography>Проба № 24</Typography>
      <Divider type="vertical" />
      <Typography>Цех № 2</Typography>
    </div>
    <Divider dashed />
    <Typography>Результат передан в лабораторию.</Typography>
  </div>`,...c.parameters?.docs?.source}}};export{p as DividerCustomClassName,u as DividerDashed,n as DividerDefault,d as DividerOrientation,o as DividerOrientationWithCustomSpace,c as DividerType,t as DividerVertical,W as __namedExportsOrder,O as default};
