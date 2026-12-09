import{j as e,M as l}from"./icons-Bxu0fHTk.js";import{D as s}from"./index-DhWBFelq.js";import{T as a}from"./index-DWNCB1kg.js";import{a as m}from"./argsTypes-5K1PjxQP.js";const v="Divider-module__example___ONw5e",y="Divider-module__caption___-o05d",D="Divider-module__metadata___IDWJP",h="Divider-module__section___1Hl2a",u={example:v,caption:y,metadata:D,section:h},T={title:"Components/Divider/Stories",component:s,argTypes:m},n=r=>e.jsxs("div",{className:u.example,children:[e.jsx(a,{children:"План на смену · 180 т"}),e.jsx(s,{...r}),e.jsx(a,{children:"Выпуск за смену · 186 т"})]});n.storyName="Сплошная линия";const i=r=>e.jsxs("div",{className:u.example,children:[e.jsx(a,{children:"Первая партия · 96 т"}),e.jsx(a,{children:"Вторая партия · 90 т"}),e.jsx(s,{...r}),e.jsx(a,{children:"Итого · 186 т"})]});i.storyName="Пунктир перед итогом";i.args={dashed:!0};const d=r=>e.jsxs("div",{className:u.example,children:[e.jsx(s,{...r,orientation:"left",children:"Начало смены"}),e.jsx(s,{...r,orientation:"center",children:"Перерыв"}),e.jsx(s,{...r,orientation:"right",children:"Конец смены"})]});d.storyName="Положение подписи";const o=r=>e.jsxs("div",{className:u.example,children:[e.jsx(s,{orientation:"left",...r,children:"Приёмка"}),e.jsx(s,{orientation:"right",...r,children:"Отгрузка"})]});o.storyName="Отступ подписи от края";o.args={orientationSpace:64};const t=r=>e.jsx("div",{className:u.example,children:e.jsxs("div",{className:u.metadata,children:[e.jsx(a,{children:"Цех № 2"}),e.jsx(s,{...r}),e.jsx(a,{children:"Смена А"})]})});t.storyName="Вертикальная линия между реквизитами";t.args={type:"vertical"};const c=r=>e.jsxs("div",{className:u.example,children:[e.jsx(s,{orientation:"left",className:u.section,...r,children:e.jsxs("span",{className:u.caption,children:[e.jsx(l,{}),"Лаборатория"]})}),e.jsx(a,{children:"Проба № 24 передана на анализ."})]});c.storyName="Подпись с иконкой и дополнительным отступом";const p=r=>e.jsxs("div",{className:u.example,children:[e.jsx(s,{orientation:"left",...r,children:"Контроль качества"}),e.jsxs("div",{className:u.metadata,children:[e.jsx(a,{children:"Проба № 24"}),e.jsx(s,{type:"vertical"}),e.jsx(a,{children:"Цех № 2"})]}),e.jsx(s,{dashed:!0}),e.jsx(a,{children:"Результат передан в лабораторию."})]});p.storyName="Горизонтальный и вертикальный разделители вместе";const _=["DividerDefault","DividerDashed","DividerOrientation","DividerOrientationWithCustomSpace","DividerVertical","DividerCustomClassName","DividerType"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Typography>План на смену · 180 т</Typography>
    <Divider {...args} />
    <Typography>Выпуск за смену · 186 т</Typography>
  </div>`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Typography>Первая партия · 96 т</Typography>
    <Typography>Вторая партия · 90 т</Typography>
    <Divider {...args} />
    <Typography>Итого · 186 т</Typography>
  </div>`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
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
  </div>`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
    <Divider orientation="left" className={styles.section} {...args}>
      <span className={styles.caption}>
        <IconChemical24 />
        Лаборатория
      </span>
    </Divider>
    <Typography>Проба № 24 передана на анализ.</Typography>
  </div>`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: IDividerProps) => <div className={styles.example}>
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
  </div>`,...p.parameters?.docs?.source}}};export{c as DividerCustomClassName,i as DividerDashed,n as DividerDefault,d as DividerOrientation,o as DividerOrientationWithCustomSpace,p as DividerType,t as DividerVertical,_ as __namedExportsOrder,T as default};
