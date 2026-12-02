import{j as r,L as i}from"./iframe-CeDxPWe4.js";import{B as t}from"./index-x_B6gV0q.js";import{g as o}from"./styles.module-G7Q0mNs_.js";import{a as c}from"./argsTypes-doZKUlml.js";import{b as d,t as p,B as u,D as l}from"./constants-B2HphWJD.js";import"./preload-helper-PPVm8Dsz.js";import"./24-Dt5oc0Mk.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./StaticIcon-6FaHnc_N.js";import"./IconFrame-CQrd3spZ.js";import"./index-CG8IhcUp.js";import"./types-TdnjS80C.js";import"./index-BFqXfyV-.js";import"./index-Cor_bWj6.js";import"./index-SShOcUs_.js";const w={title:"Components/Breadcrumbs/Stories",component:t,argTypes:c},s=m=>r.jsx("div",{className:o.wrapper,children:r.jsx(t,{...m,children:d.map((e,n)=>r.jsx(t.Crumb,{children:r.jsx(i,{to:e.href,children:e.label})},n))})});s.storyName=u;s.args={width:"100%"};const a=m=>r.jsx("div",{className:o.wrapper,children:r.jsx(t,{...m,children:p.map((e,n)=>r.jsx(t.Crumb,{children:r.jsx("a",{href:e.href,target:e.target,children:e.label})},n))})});a.storyName=l;a.args={width:"100%"};const S=["BreadcrumbsDefault","BreadcrumbsTarget"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argsTypes: IBreadcrumbsProps): ReactNode => {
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
}`,...a.parameters?.docs?.source}}};export{s as BreadcrumbsDefault,a as BreadcrumbsTarget,S as __namedExportsOrder,w as default};
