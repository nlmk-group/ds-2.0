import{j as e}from"./iframe-CnbExXEm.js";import{S as r}from"./index-Bz0McECb.js";import{a as u}from"./argsTypes-CQB4JRfh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CxZGDFdS.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-DCboeng7.js";import"./32-Ipn7NBrD.js";import"./24-DiT1Fbfc.js";import"./24-C9uKsx4X.js";import"./24-CHRYvrBC.js";import"./24-duYg_z8f.js";import"./24-DZsQNs_y.js";import"./24-DZyU6iOT.js";import"./24-DrOVZrx8.js";import"./24-DW7L_wZT.js";import"./24-DtjA_3aY.js";import"./24-qMd5LOx6.js";import"./16-564kYITG.js";import"./24-V08JSANy.js";import"./24-BRC24ipo.js";import"./24-BQtJxlrt.js";import"./24-CDeo6Tgh.js";import"./16-BhMJfC2C.js";import"./16-EXSNXBVJ.js";import"./16-8Cw0aY-M.js";import"./16-BUHlk6we.js";import"./16-DhbVJgep.js";import"./16-DbpjxELR.js";import"./16-43xEjGVh.js";import"./index-Da0eRnPl.js";const p="Status-module__wrapper___wJ-zD",l={wrapper:p},i=({htmlColor:s="var(--spectrum-yellow-60)"})=>e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"16",fill:s,children:e.jsx("path",{d:"M12.047.002c-1.473.004-2.945.02-4.418.023a5.562 5.562 0 0 0-1.085.112C2.437.97-.353 4.657.036 8.72c.401 4.18 3.823 7.262 8.086 7.276 1.85.006 3.699 0 5.621 0 1.335-.05 2.62.034 3.854-.175 3.997-.675 6.682-4.378 6.38-8.65C23.713 3.4 20.32.13 16.464.037c-1.472-.035-2.944-.04-4.416-.035zm-.103 1.02a461.3 461.3 0 0 1 4.594.018c.162.002.322.01.48.027 1.107.112 2.115.569 3.043 1.214l.028.023.014.009c1.701 1.333 2.707 3.056 2.842 4.822 0 .013.003.026.004.04.009.127.013.254.013.382v.014c-.001.123-.005.246-.014.368H1.027a8.496 8.496 0 0 1 .057-.82 7.205 7.205 0 0 1 .234-1.154 6.577 6.577 0 0 1 .255-.718 6.48 6.48 0 0 1 .744-1.315c.225-.31.48-.604.763-.883a8.158 8.158 0 0 1 1.01-.846c.276-.196.562-.371.857-.523.296-.151.602-.279.917-.378a5.2 5.2 0 0 1 1.485-.243c1.531-.024 3.062-.035 4.594-.037Z"})});try{i.displayName="CustomIcon",i.__docgenInfo={description:"",displayName:"CustomIcon",filePath:"/home/runner/work/ds-2.0/ds-2.0/src/components/Status/_stories/CustomIcon.tsx",methods:[],props:{htmlColor:{defaultValue:{value:"var(--spectrum-yellow-60)"},declarations:[{fileName:"ds-2.0/src/components/Status/_stories/CustomIcon.tsx",name:"ICustomIconProps"}],description:"",name:"htmlColor",parent:{fileName:"ds-2.0/src/components/Status/_stories/CustomIcon.tsx",name:"ICustomIconProps"},required:!1,tags:{},type:{name:"string"}}},tags:{}}}catch{}const H={title:"Components/Status/Stories",component:r,argTypes:u},t=s=>e.jsx("div",{className:l.wrapper,children:e.jsx(r,{...s,children:s.children})});t.storyName="Статус · Status";t.args={children:"Published",icon:"IconCloudDoneOutlined24"};const c=s=>e.jsxs("div",{className:l.wrapper,children:[e.jsx(r,{...s,icon:"IconCloudDoneOutlined24",color:"default",children:"Published"}),e.jsx(r,{...s,icon:"IconBlockCloseOutlined24",color:"error",children:"Cancelled"}),e.jsx(r,{...s,icon:"IconAllDoneDoubleCheckOutlined24",color:"success",children:"Pinned"}),e.jsx(r,{...s,icon:"IconPeopleCheckDoneOutlined24",color:"warning",children:"In progress"}),e.jsx(r,{...s,icon:"IconEditPenOutlined24",color:"grey",children:"Draft"})]});c.storyName="Status с разными цветами";const o=s=>e.jsxs("div",{className:l.wrapper,children:[e.jsx(r,{...s,fill:"solid",children:s.children}),e.jsx(r,{...s,fill:"clear",children:s.children})]});o.storyName="Status с разными заливками фона";o.args={children:"Pinned",icon:"IconAllDoneDoubleCheckOutlined24",color:"success"};const n=s=>e.jsxs("div",{className:l.wrapper,children:[e.jsx(r,{...s,size:"s",icon:"IconBlockCloseOutlined16",children:"Small"}),e.jsx(r,{...s,size:"m",icon:"IconBlockCloseOutlined24",children:"Medium"}),e.jsx(r,{...s,size:"l",icon:"IconBlockCloseOutlined24",children:"Large"})]});n.storyName="Status с разными размерами";n.args={color:"error"};const a=s=>e.jsx("div",{className:l.wrapper,children:e.jsx(r,{...s,icon:e.jsx(i,{htmlColor:"var(--spectrum-yellow-60)"}),children:s.children})});a.storyName="Status с нестандартной иконкой";a.args={children:"Partial drain",color:"warning",fill:"clear"};const R=["StatusDefault","StatusColors","StatusFills","StatusSizes","StatusCustomIcon"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`(props: IStatusProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Status {...props}>{props.children}</Status>
    </div>;
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(props: IStatusProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Status {...props} icon="IconCloudDoneOutlined24" color="default">
        Published
      </Status>
      <Status {...props} icon="IconBlockCloseOutlined24" color="error">
        Cancelled
      </Status>
      <Status {...props} icon="IconAllDoneDoubleCheckOutlined24" color="success">
        Pinned
      </Status>
      <Status {...props} icon="IconPeopleCheckDoneOutlined24" color="warning">
        In progress
      </Status>
      <Status {...props} icon="IconEditPenOutlined24" color="grey">
        Draft
      </Status>
    </div>;
}`,...c.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(props: IStatusProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Status {...props} fill="solid">
        {props.children}
      </Status>
      <Status {...props} fill="clear">
        {props.children}
      </Status>
    </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(props: IStatusProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Status {...props} size="s" icon="IconBlockCloseOutlined16">
        Small
      </Status>
      <Status {...props} size="m" icon="IconBlockCloseOutlined24">
        Medium
      </Status>
      <Status {...props} size="l" icon="IconBlockCloseOutlined24">
        Large
      </Status>
    </div>;
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(props: IStatusProps): JSX.Element => {
  return <div className={styles.wrapper}>
      <Status {...props} icon={<CustomIcon htmlColor="var(--spectrum-yellow-60)" />}>
        {props.children}
      </Status>
    </div>;
}`,...a.parameters?.docs?.source}}};export{c as StatusColors,a as StatusCustomIcon,t as StatusDefault,o as StatusFills,n as StatusSizes,R as __namedExportsOrder,H as default};
