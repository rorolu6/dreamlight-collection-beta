/* 09.7.3 — explicit theme controls, existing theme handlers retained. */
(()=>{
 if(window.parent!==window)return;
 const start=()=>{
  const original=document.getElementById('theme');if(!original||original.hidden||document.getElementById('ddvThemeSwitch'))return;
  const isDark=()=>document.documentElement.classList.contains('ddv-gourmand')?!document.body.classList.contains('light'):document.documentElement.classList.contains('ddv-crafting')?document.documentElement.classList.contains('dark'):typeof state!=='undefined'?!!state.dark:document.body.classList.contains('dark');
  const control=document.createElement('span');control.id='ddvThemeSwitch';control.setAttribute('role','group');control.setAttribute('aria-label','Thème d’affichage');
  const paths={light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>',dark:'<path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>'};
  for(const mode of ['light','dark']){const b=document.createElement('button');b.type='button';b.dataset.themeChoice=mode;b.setAttribute('aria-label',mode==='dark'?'Mode sombre':'Mode clair');b.title=b.getAttribute('aria-label');b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[mode]}</svg>`;b.addEventListener('click',()=>{if(isDark()!==(mode==='dark'))original.click();sync()});control.append(b)}
  function sync(){const dark=isDark();control.classList.toggle('is-dark',dark);for(const b of control.children)b.setAttribute('aria-pressed',String((b.dataset.themeChoice==='dark')===dark));}
  original.insertAdjacentElement('afterend',control);original.classList.add('ddv-theme-legacy');original.setAttribute('aria-hidden','true');original.tabIndex=-1;sync();
  const observer=new MutationObserver(sync);observer.observe(document.body,{attributes:true,attributeFilter:['class']});observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});observer.observe(original,{childList:true,subtree:true,characterData:true});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
