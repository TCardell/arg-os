(()=>{
'use strict';
let catalog=null,lang='ca',z=10,n=0;
const grid=document.getElementById('folders'),layer=document.getElementById('windowLayer');
const t={ca:{phase:'ENTORN EN PREPARACIÓ',tagline:"Els meus projectes i materials per a l'alumnat d'Arts Gràfiques.",footer:'Creativitat, tecnologia i aprenentatge.',status:'RECURSOS EDUCATIUS · ART GRÀFIC',empty:'Encara no hi ha materials en aquesta carpeta.',newTab:'Obrir en una pestanya nova ↗',error:'No es pot carregar el catàleg.'},es:{phase:'ENTORNO EN PREPARACIÓN',tagline:'Mis proyectos y materiales para el alumnado de Artes Gráficas.',footer:'Creatividad, tecnología y aprendizaje.',status:'RECURSOS EDUCATIVOS · ARTE GRÁFICO',empty:'Todavía no hay materiales en esta carpeta.',newTab:'Abrir en una pestaña nueva ↗',error:'No se puede cargar el catálogo.'}};
const name=v=>typeof v==='string'?v:(v?.[lang]??v?.ca??'');
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function makeWindow(title,content,entry){
 const win=make('section','os-window');win.setAttribute('role','dialog');win.setAttribute('aria-label',title);
 const bar=make('div','os-bar'),caption=make('strong','',title),close=make('button','','×');close.type='button';close.setAttribute('aria-label','Close');
 bar.append(caption,close);win.append(bar);n=(n+27)%140;win.style.left=(Math.max(14,window.innerWidth*.18)+n)+'px';win.style.top=(Math.max(60,window.innerHeight*.1)+n)+'px';win.style.zIndex=String(++z);
 if(entry){const toolbar=make('div','toolbar'),a=make('a','',t[lang].newTab);a.href=entry;a.target='_blank';a.rel='noopener';toolbar.append(a);win.append(toolbar);}
 const body=make('div','os-body');body.append(content);win.append(body);layer.append(win);
 close.addEventListener('click',()=>win.remove());win.addEventListener('pointerdown',()=>win.style.zIndex=String(++z));
 bar.addEventListener('pointerdown',e=>{
  if(e.target.closest('button')||e.button!==0||window.matchMedia('(max-width:850px)').matches)return;
  const x=e.clientX,y=e.clientY,left=win.offsetLeft,top=win.offsetTop;bar.setPointerCapture(e.pointerId);
  const move=ev=>{win.style.left=Math.max(0,Math.min(window.innerWidth-100,left+ev.clientX-x))+'px';win.style.top=Math.max(40,Math.min(window.innerHeight-80,top+ev.clientY-y))+'px';};
  const stop=()=>{bar.removeEventListener('pointermove',move);bar.removeEventListener('pointerup',stop);bar.removeEventListener('pointercancel',stop);};
  bar.addEventListener('pointermove',move);bar.addEventListener('pointerup',stop);bar.addEventListener('pointercancel',stop);
 });
}
function openItem(item){
 const entry=item.entry;if(!entry||entry.includes('..')||entry.startsWith('/')||/^[a-z]+:/i.test(entry))return;
 const frame=make('iframe');frame.src=entry;frame.title=name(item.name);frame.setAttribute('allowfullscreen','');
 makeWindow(name(item.name),frame,entry);
}
function openFolder(folder){
 const body=make('div');
 if(!folder.items?.length)body.append(make('p','',t[lang].empty));
 for(const item of folder.items||[]){const btn=make('button','app-item','▣   '+name(item.name));btn.addEventListener('click',()=>openItem(item));body.append(btn);}
 makeWindow(name(folder.name),body);
}
function render(){
 grid.replaceChildren();
 for(const folder of catalog?.folders||[]){
  const btn=make('button','folder '+folder.color);btn.append(make('span','folder-icon','▱'),make('strong','',name(folder.name)));
  btn.addEventListener('click',()=>openFolder(folder));grid.append(btn);
 }
}
function labels(){document.documentElement.lang=lang;document.getElementById('language').textContent=lang==='ca'?'ES':'CA';document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t[lang][e.dataset.i18n]);render();}
document.getElementById('language').addEventListener('click',()=>{lang=lang==='ca'?'es':'ca';labels();});
document.getElementById('home').addEventListener('click',()=>document.querySelectorAll('.os-window').forEach(w=>w.remove()));
window.addEventListener('keydown',e=>{if(e.key==='Escape'){const wins=[...document.querySelectorAll('.os-window')].sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex));wins[0]?.remove();}});
const boot=document.getElementById('boot');let timer;const skip=()=>{clearTimeout(timer);boot.hidden=true;};
document.getElementById('skipBoot').addEventListener('click',skip);timer=setTimeout(skip,1100);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)skip();
fetch('programs.json').then(r=>{if(!r.ok)throw Error('catalog');return r.json();}).then(data=>{catalog=data;render();}).catch(()=>grid.append(make('p','',t[lang].error)));
labels();
})();
