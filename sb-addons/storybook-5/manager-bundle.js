try{
(()=>{var t=document.querySelector('meta[name="ds-package"]'),e=document.createElement("code");e.className="ds-package-label";var n=document.createElement("span");n.textContent=`v${t.dataset.version}`;e.append(`${t.content} \u2014 `,n);function o(){e.isConnected||document.getElementById("storybook-sidebar-region")?.append(e)}var d=new MutationObserver(o);d.observe(document.getElementById("root")??document.body,{childList:!0,subtree:!0});o();})();
}catch(e){ console.error("[Storybook] One of your manager-entries failed: " + import.meta.url, e); }
