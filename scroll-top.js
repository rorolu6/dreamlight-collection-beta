(()=>{
 const button=document.createElement('button');button.type='button';button.id='ddvScrollTop';button.hidden=true;button.setAttribute('aria-label','Revenir en haut de la page');button.title='Revenir en haut de la page';button.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';document.body.append(button);
 const root=()=>document.scrollingElement||document.documentElement;
 const update=()=>{const r=root(),range=r.scrollHeight-r.clientHeight;const hide=range<=0||r.scrollTop<range/3||!!document.querySelector('dialog[open]');if(button.hidden!==hide)button.hidden=hide};
 const reduced=()=>document.body.classList.contains('noanim')||document.documentElement.classList.contains('noanim')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 button.addEventListener('click',()=>{let parentReduced=false;try{parentReduced=parent!==window&&parent.document.body.classList.contains('noanim')}catch{};const behavior=reduced()||parentReduced?'instant':'smooth';window.scrollTo({top:0,behavior});if(parent!==window){try{parent.scrollTo({top:0,behavior})}catch{}}});
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);if(window.ResizeObserver)new ResizeObserver(update).observe(document.body);if(window.MutationObserver)new MutationObserver(update).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','hidden']});update();
})();
