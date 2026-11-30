import{j as r,L as p}from"./iframe-B4O91zr2.js";import{B as t}from"./index-CG05T3U-.js";import{g as i}from"./styles.module-G7Q0mNs_.js";import{a as n}from"./argsTypes-doZKUlml.js";import{b as c,t as d,B as u,D as l}from"./constants-B2HphWJD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CGEPKUFo.js";import"./types-TdnjS80C.js";import"./index-OSOoiXIJ.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-Db6L6z2r.js";import"./32-D94jt1lC.js";import"./24-DUYPWYVF.js";import"./24-BXVE6HVR.js";import"./24-Dwi2z0Wd.js";import"./24-At_qEZPV.js";import"./24-HH1e4UBx.js";import"./24-BpEtLLL8.js";import"./24-C5F9Y4vL.js";import"./24-BkP3DK1p.js";import"./24-CfgKu4GZ.js";import"./24-BQjfBwdk.js";import"./16-B7JiEiZm.js";import"./24-BobznWj5.js";import"./24-DHAjWUtc.js";import"./24-vBsfzmuq.js";import"./24-BeFEq-pe.js";import"./16-CKfWeBtZ.js";import"./16-f9__Y45n.js";import"./16-DvglqSBi.js";import"./16-DlF0hgAb.js";import"./16-CgHqJ2I2.js";import"./16-BapwAJFK.js";import"./index-D6kH1P6i.js";import"./index-EIoPYT_e.js";import"./index-DywcMK3q.js";const X={title:"Components/Breadcrumbs/Stories",component:t,argTypes:n},s=m=>r.jsx("div",{className:i.wrapper,children:r.jsx(t,{...m,children:c.map((e,o)=>r.jsx(t.Crumb,{children:r.jsx(p,{to:e.href,children:e.label})},o))})});s.storyName=u;s.args={width:"100%"};const a=m=>r.jsx("div",{className:i.wrapper,children:r.jsx(t,{...m,children:d.map((e,o)=>r.jsx(t.Crumb,{children:r.jsx("a",{href:e.href,target:e.target,children:e.label})},o))})});a.storyName=l;a.args={width:"100%"};const Y=["BreadcrumbsDefault","BreadcrumbsTarget"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argsTypes: IBreadcrumbsProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Breadcrumbs {...argsTypes}>
        {breadcrumbsLinks.map((link, index) => <Breadcrumbs.Crumb key={index}>
            <Link to={link.href}>{link.label}</Link>
          </Breadcrumbs.Crumb>)}
      </Breadcrumbs>
    </div>;
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(argsTypes: IBreadcrumbsProps): ReactNode => {
  return <div className={styles.wrapper}>
      <Breadcrumbs {...argsTypes}>
        {targetLinks.map((link, index) => <Breadcrumbs.Crumb key={index}>
            <a href={link.href} target={link.target}>
              {link.label}
            </a>
          </Breadcrumbs.Crumb>)}
      </Breadcrumbs>
    </div>;
}`,...a.parameters?.docs?.source}}};export{s as BreadcrumbsDefault,a as BreadcrumbsTarget,Y as __namedExportsOrder,X as default};
