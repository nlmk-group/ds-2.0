import{j as r,L as i}from"./iframe-srdgy1f4.js";import{B as t}from"./index-BHa2-jYG.js";import{g as o}from"./styles.module-G7Q0mNs_.js";import{a as c}from"./argsTypes-doZKUlml.js";import{b as d,t as p,B as u,D as l}from"./constants-B2HphWJD.js";import"./preload-helper-PPVm8Dsz.js";import"./24-DTepsm7V.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./StaticIcon-Bc-6y-XC.js";import"./IconFrame-DnMKpDzh.js";import"./index-i7HhK9vZ.js";import"./types-TdnjS80C.js";import"./index-QYjVQLRj.js";import"./index-B-jx1fO3.js";import"./index-CPXBLSDi.js";const w={title:"Components/Breadcrumbs/Stories",component:t,argTypes:c},s=m=>r.jsx("div",{className:o.wrapper,children:r.jsx(t,{...m,children:d.map((e,n)=>r.jsx(t.Crumb,{children:r.jsx(i,{to:e.href,children:e.label})},n))})});s.storyName=u;s.args={width:"100%"};const a=m=>r.jsx("div",{className:o.wrapper,children:r.jsx(t,{...m,children:p.map((e,n)=>r.jsx(t.Crumb,{children:r.jsx("a",{href:e.href,target:e.target,children:e.label})},n))})});a.storyName=l;a.args={width:"100%"};const S=["BreadcrumbsDefault","BreadcrumbsTarget"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argsTypes: IBreadcrumbsProps): ReactNode => {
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
