import{j as r,L as p}from"./iframe-CPNYF8eR.js";import{B as t}from"./index-5rUKwWwi.js";import{g as i}from"./styles.module-G7Q0mNs_.js";import{a as n}from"./argsTypes-doZKUlml.js";import{b as c,t as d,B as u,D as l}from"./constants-B2HphWJD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Cn-XUdL0.js";import"./types-TdnjS80C.js";import"./index-B1vuFiZr.js";import"./IconsDirectory.module-CEwWgW3i.js";import"./32-ClQ4j-Xc.js";import"./32-bGtojuxu.js";import"./24-ODUubFsm.js";import"./24-BmfVhfQb.js";import"./24-CmOvdwhJ.js";import"./24-DzABqaDg.js";import"./24-oNy0ESSC.js";import"./24-DyL5v4_4.js";import"./24-DfmsQgzK.js";import"./24-BGL5bJWI.js";import"./24-DXaCe7uN.js";import"./24-C94vt82G.js";import"./16-1O-dCv1L.js";import"./24-DaVgx-WW.js";import"./24-BBW2MCHg.js";import"./24-DDPda2Fx.js";import"./24-BwmeyaBc.js";import"./16-CqMZCXZ4.js";import"./16-CpCdgKe9.js";import"./16-DLjOFB-G.js";import"./16-C1c2vT71.js";import"./16-CulM-63N.js";import"./16-BDIDj2b6.js";import"./index-BYDd4KGB.js";import"./index-BeAQk2Zu.js";import"./index-8qtyRiUn.js";const X={title:"Components/Breadcrumbs/Stories",component:t,argTypes:n},s=m=>r.jsx("div",{className:i.wrapper,children:r.jsx(t,{...m,children:c.map((e,o)=>r.jsx(t.Crumb,{children:r.jsx(p,{to:e.href,children:e.label})},o))})});s.storyName=u;s.args={width:"100%"};const a=m=>r.jsx("div",{className:i.wrapper,children:r.jsx(t,{...m,children:d.map((e,o)=>r.jsx(t.Crumb,{children:r.jsx("a",{href:e.href,target:e.target,children:e.label})},o))})});a.storyName=l;a.args={width:"100%"};const Y=["BreadcrumbsDefault","BreadcrumbsTarget"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(argsTypes: IBreadcrumbsProps): ReactNode => {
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
