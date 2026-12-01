import{j as e}from"./iframe-CPNYF8eR.js";import{D as s,a as t,E as v}from"./index-_Slqhjac.js";import{m as y}from"./index-B1vuFiZr.js";import{T as i}from"./index-BJQM5OjX.js";import{g as p}from"./styles.module-G7Q0mNs_.js";import{a as D}from"./argsTypes-DbEWKQyY.js";import"./preload-helper-PPVm8Dsz.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-ClQ4j-Xc.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-DaVgx-WW.js";import"./24-BBW2MCHg.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-DLjOFB-G.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";const h="Divider-module__example___ONw5e",g="Divider-module__caption___-o05d",N="Divider-module__metadata___IDWJP",a={"divider-content":"Divider-module__divider-content___DNpTT",example:h,caption:g,metadata:N,"test-classname":"Divider-module__test-classname___w-nO0"},Y={title:"Components/Divider/Stories",component:s,argTypes:D},n=r=>e.jsx("div",{className:p.wrapper,children:e.jsx(s,{...r})});n.storyName="Разделитель · Divider";n.args={children:e.jsx(i,{children:"Divider по умолчанию"})};const o=r=>e.jsx("div",{className:p.wrapper,children:e.jsx(s,{...r})});o.storyName="Divider с пунктирной линией";o.args={children:e.jsx(i,{className:a["divider-content"],children:"Divider с пунктирной линией"}),dashed:!0};const d=r=>e.jsxs("div",{className:p.wrapper,children:[e.jsx(s,{...r,orientation:t.left,children:e.jsx(i,{className:a["divider-content"],children:"Слева"})}),e.jsx(s,{...r,orientation:t.center,children:e.jsx(i,{className:a["divider-content"],children:"По центру"})}),e.jsx(s,{...r,orientation:t.right,children:e.jsx(i,{className:a["divider-content"],children:"Справа"})})]});d.storyName="Варианты ориентаций Divider";d.args={};const c=r=>e.jsxs("div",{className:p.wrapper,children:[e.jsx(s,{...r,orientation:t.left,orientationSpace:68}),e.jsx(s,{...r,orientation:t.right,orientationSpace:72})]});c.storyName="Кастомизация размера пространства";c.args={children:e.jsx(i,{className:a["divider-content"],children:"Кастомизация размера пространства"})};const m=r=>e.jsx("div",{className:p.wrapper,children:e.jsxs("div",{className:a.metadata,children:[e.jsx(i,{className:a["divider-content"],children:"Цех №2"}),e.jsx(s,{...r,type:v.vertical}),e.jsx(i,{className:a["divider-content"],children:"Смена А"}),e.jsx(s,{...r,type:v.vertical,dashed:!0}),e.jsx(i,{className:a["divider-content"],children:"Участок 5"})]})});m.storyName="Вертикальный Divider";const l=r=>e.jsx("div",{className:p.wrapper,children:e.jsx(s,{...r,orientation:t.left,className:a["test-classname"],children:e.jsxs("span",{className:a.caption,children:[e.jsx(y,{name:"IconChemical24",containerSize:16,htmlColor:"currentColor"}),e.jsx(i,{children:"Экспертиза"})]})})});l.storyName="Divider с кастомным классом";const u=r=>e.jsxs("div",{className:a.example,children:[e.jsx(s,{...r,orientation:t.left,children:e.jsxs("span",{className:a.caption,children:[e.jsx(y,{name:"IconChemical24",containerSize:16,htmlColor:"currentColor"}),e.jsx(i,{children:"Экспертиза"})]})}),e.jsxs("div",{className:a.metadata,children:[e.jsx(i,{children:"Проба №24"}),e.jsx(s,{type:v.vertical}),e.jsx(i,{children:"Цех №2"})]}),e.jsx(s,{...r,dashed:!0}),e.jsx(i,{children:"Результат передан в лабораторию"})]});u.storyName="Типы Divider";const Z=["DividerDefault","DividerDashed","DividerOrientation","DividerOrientationWithCustomSpace","DividerVertical","DividerCustomClassName","DividerType"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Divider {...argTypes} />
    </div>;
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Divider {...argTypes} />
    </div>;
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Divider {...argTypes} orientation={EDividerOrientation.left}>
        <Typography className={style['divider-content']}>Слева</Typography>
      </Divider>
      <Divider {...argTypes} orientation={EDividerOrientation.center}>
        <Typography className={style['divider-content']}>По центру</Typography>
      </Divider>
      <Divider {...argTypes} orientation={EDividerOrientation.right}>
        <Typography className={style['divider-content']}>Справа</Typography>
      </Divider>
    </div>;
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Divider {...argTypes} orientation={EDividerOrientation.left} orientationSpace={68} />
      <Divider {...argTypes} orientation={EDividerOrientation.right} orientationSpace={72} />
    </div>;
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={styles.wrapper}>
      <div className={style.metadata}>
        <Typography className={style['divider-content']}>Цех №2</Typography>
        <Divider {...argTypes} type={EDividerType.vertical} />
        <Typography className={style['divider-content']}>Смена А</Typography>
        <Divider {...argTypes} type={EDividerType.vertical} dashed />
        <Typography className={style['divider-content']}>Участок 5</Typography>
      </div>
    </div>;
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Divider {...argTypes} orientation={EDividerOrientation.left} className={style['test-classname']}>
        <span className={style.caption}>
          <Icon name="IconChemical24" containerSize={16} htmlColor="currentColor" />
          <Typography>Экспертиза</Typography>
        </span>
      </Divider>
    </div>;
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(argTypes: IDividerProps): ReactNode => {
  return <div className={style.example}>
      <Divider {...argTypes} orientation={EDividerOrientation.left}>
        <span className={style.caption}>
          <Icon name="IconChemical24" containerSize={16} htmlColor="currentColor" />
          <Typography>Экспертиза</Typography>
        </span>
      </Divider>
      <div className={style.metadata}>
        <Typography>Проба №24</Typography>
        <Divider type={EDividerType.vertical} />
        <Typography>Цех №2</Typography>
      </div>
      <Divider {...argTypes} dashed />
      <Typography>Результат передан в лабораторию</Typography>
    </div>;
}`,...u.parameters?.docs?.source}}};export{l as DividerCustomClassName,o as DividerDashed,n as DividerDefault,d as DividerOrientation,c as DividerOrientationWithCustomSpace,u as DividerType,m as DividerVertical,Z as __namedExportsOrder,Y as default};
