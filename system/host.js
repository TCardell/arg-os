/* ARG/OS desktop. Static HTML/CSS/JS for GitHub Pages and Neocities.
   Window/taskbar interactions follow the established TC/OS model.
   Applications retain their autonomous HTML and storage. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const mk=(tag,cls,content)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(content!==undefined)n.textContent=content;return n};
const copy={
ca:{
bootLead:"Mini apps d'idees per als alumnes.",bootStep1:"Inicialitzant el taller digital...",bootStep2:"Calibrant les tintes CMYK...",bootStep3:"Preparant les aplicacions...",skipBoot:"OMETRE →",edition:"EDICIÓ 2026 / TC",labelDesktop:"01 / ESCRIPTORI",heading:"LA TEVA TAULA DE TREBALL",intro:"Aplicacions, experiments i recursos per a l'alumnat d'Arts Gràfiques.",desktopHint:"SELECCIONA UN PROGRAMA PER VEURE LA SEVA FITXA ↗",start:"INICI",showDesktop:"▣",searchLabel:"Cerca un programa",searchPlaceholder:"Nom del programa…",library:"▤ Biblioteca completa",teacher:"↓ Recursos per al professorat",about:"ⓘ Sobre ARG/OS",restart:"↻ Reiniciar escriptori",all:"TOTS",empty:"Encara no hi ha programes en aquesta categoria.",searchEmpty:"No s'han trobat programes.",loadError:"No s'ha pogut carregar programs.json. Comprova que el fitxer s'ha pujat al costat d'index.html.",description:"FITXA DE L'APLICACIÓ",launch:"▶ EXECUTAR",download:"↓ DESCARREGAR HTML",openLink:"↗ OBRIR EN UNA PESTANYA",visit:"↗ VISITAR L'ENLLAÇ",back:"← TORNAR A LA FITXA",full:"▣ MAXIMITZAR",close:"Tancar",min:"Minimitzar",max:"Maximitzar / Restaurar",noDownload:"Aquesta aplicació té diversos fitxers. S'ofereix l'accés directe, no una descàrrega HTML incompleta.",sisfqNote:"Aquest HTML fa servir biblioteques i fonts externes; cal connexió a Internet per visualitzar-lo correctament.",libraryTitle:"BIBLIOTECA DE RECURSOS",libraryText:"Explora les aplicacions agrupades per especialitat. Cada programa disposa d'una fitxa, execució i enllaç directe.",teacherTitle:"RECURSOS PER AL PROFESSORAT",teacherText:"Les aplicacions es poden executar aquí mateix o obrir-se directament. Els HTML individuals disposen de descàrrega; les aplicacions de múltiples fitxers poden requerir una distribució completa.",teacherNote:"La descàrrega del fitxer HTML no garanteix el funcionament fora de línia quan el programa utilitza biblioteques externes. Els materials docents reservats no formen part d'aquesta biblioteca pública.",aboutTitle:"SOBRE ARG/OS",aboutText:"ARG/OS és un espai de recursos i experiments per aprendre arts gràfiques. Aplicacions creades per TC, professor del departament d'Arts Gràfiques de l'IES Llompart.",aboutSecond:"Interfície inspirada en els ordinadors clàssics, la impressió i el disseny editorial. Selecciona una icona per explorar una aplicació.",standard:"▶ VERSIÓ ESTÀNDARD",hard:"⚠ VERSIÓ DIFÍCIL · CAOS",chooseDifficulty:"TRIA LA DIFICULTAT",hardExplain:"Modalitat de dificultat elevada amb més tràmits i incidències.",version:"VERSIÓ",category:"ÀREA",ready:"Escriptori llest",direct:"Enllaç directe",noDescription:"Recurs educatiu interactiu d'arts gràfiques."
},
es:{
bootLead:"Miniapps e ideas para el alumnado.",bootStep1:"Inicializando el taller digital...",bootStep2:"Calibrando las tintas CMYK...",bootStep3:"Preparando las aplicaciones...",skipBoot:"OMITIR →",edition:"EDICIÓN 2026 / TC",labelDesktop:"01 / ESCRITORIO",heading:"TU MESA DE TRABAJO",intro:"Aplicaciones, experimentos y recursos para el alumnado de Artes Gráficas.",desktopHint:"SELECCIONA UN PROGRAMA PARA VER SU FICHA ↗",start:"INICIO",showDesktop:"▣",searchLabel:"Busca un programa",searchPlaceholder:"Nombre del programa…",library:"▤ Biblioteca completa",teacher:"↓ Recursos para el profesorado",about:"ⓘ Acerca de ARG/OS",restart:"↻ Reiniciar escritorio",all:"TODOS",empty:"Todavía no hay programas en esta categoría.",searchEmpty:"No se han encontrado programas.",loadError:"No se ha podido cargar programs.json. Comprueba que se ha subido junto a index.html.",description:"FICHA DE LA APLICACIÓN",launch:"▶ EJECUTAR",download:"↓ DESCARGAR HTML",openLink:"↗ ABRIR EN OTRA PESTAÑA",visit:"↗ VISITAR EL ENLACE",back:"← VOLVER A LA FICHA",full:"▣ MAXIMIZAR",close:"Cerrar",min:"Minimizar",max:"Maximizar / Restaurar",noDownload:"Esta aplicación tiene varios archivos. Se ofrece el acceso directo, no una descarga HTML incompleta.",sisfqNote:"Este HTML utiliza bibliotecas y fuentes externas; necesita conexión a Internet para visualizarse correctamente.",libraryTitle:"BIBLIOTECA DE RECURSOS",libraryText:"Explora las aplicaciones agrupadas por especialidad. Cada programa dispone de ficha, ejecución y enlace directo.",teacherTitle:"RECURSOS PARA EL PROFESORADO",teacherText:"Las aplicaciones pueden ejecutarse aquí o abrirse directamente. Los HTML individuales se pueden descargar; las aplicaciones de varios archivos pueden requerir una distribución completa.",teacherNote:"Descargar el archivo HTML no garantiza su funcionamiento sin conexión si el programa usa bibliotecas externas. Los materiales docentes reservados no forman parte de esta biblioteca pública.",aboutTitle:"ACERCA DE ARG/OS",aboutText:"ARG/OS es un espacio de recursos y experimentos para aprender artes gráficas. Aplicaciones creadas por TC, profesor del departamento de Artes Gráficas del IES Llompart.",aboutSecond:"Interfaz inspirada en los ordenadores clásicos, la impresión y el diseño editorial. Selecciona un icono para explorar una aplicación.",standard:"▶ VERSIÓN ESTÁNDAR",hard:"⚠ VERSIÓN DIFÍCIL · CAOS",chooseDifficulty:"ELIGE LA DIFICULTAD",hardExplain:"Modalidad de dificultad elevada con más trámites e incidencias.",version:"VERSIÓN",category:"ÁREA",ready:"Escritorio preparado",direct:"Enlace directo",noDescription:"Recurso educativo interactivo de artes gráficas."
}};
const glyphs={'repte-seguretat-acabats':'CSA','munta-embalatge':'BOX','repte-seguretat-magatzem':'CSM','atc-os':'AtC','central-clients':'CCl','oficina-reclamaciones':'REC','oficina-reclamaciones-caos':'CAO','prisma':'PRI','triada':'TRI','sisfq':'SFQ','serigrafia-ruta':'SRG'};
const safePath=path=>typeof path==='string'&&/^programs\/[a-zA-Z0-9_./-]+$/.test(path)&&!path.split('/').includes('..')&&!path.split('/').includes('.')&&!path.includes('//');
const safeURL=url=>typeof url==='string'&&/^https:\/\//i.test(url)&&!/\s/.test(url);
let lang='ca',catalog=null,filter='all',bootTimer=null,selected=null;
try{lang=localStorage.getItem('argos.language')==='es'?'es':'ca'}catch{}
const t=key=>copy[lang][key]||key;
const local=value=>typeof value==='string'?value:(value?.[lang]??value?.ca??value?.es??'');
const folders=()=>catalog?.folders||[];
const allItems=()=>folders().flatMap(folder=>(folder.items||[]).map(item=>({...item,folderId:folder.id,folderName:folder.name,folderColor:folder.color})));
const flat=()=>allItems().filter(item=>!item.variantOf);
const variantsFor=id=>allItems().filter(item=>item.variantOf===id);
const findItem=id=>allItems().find(item=>item.id===id);
const color=folder=>['cyan','magenta','yellow','violet','lavender','blue','brown'].includes(folder)?folder:'cyan';
const accent=item=>color(item.accent||item.folderColor);
const symbols={
'repte-seguretat-acabats':'<path d="M32 5 51 13v17c0 15-9 24-19 29C22 54 13 45 13 30V13Z"/><path d="m21 31 8 8 15-17"/><path d="M24 13v-5M40 13v-5"/>',
'munta-embalatge':'<path d="m11 20 21-10 21 10-21 11Z"/><path d="M11 20v24l21 11 21-11V20M32 31v24M22 15l21 11"/><path d="m43 26 0 10"/>',
'repte-seguretat-magatzem':'<path d="M7 25 32 9l25 16v30H7Z"/><path d="M17 25h30M17 34h30M17 43h30"/><rect x="21" y="27" width="9" height="7"/><rect x="33" y="36" width="9" height="7"/><path d="M25 51h14"/>',
'atc-os':'<path d="M12 32v-5a20 20 0 0 1 40 0v5"/><rect x="8" y="29" width="11" height="19" rx="4"/><rect x="45" y="29" width="11" height="19" rx="4"/><path d="M50 49c-2 8-8 9-16 9h-5"/><rect x="23" y="53" width="10" height="6" rx="2"/>',
'central-clients':'<circle cx="23" cy="21" r="8"/><circle cx="44" cy="24" r="7"/><path d="M9 49v-7c0-10 28-10 28 0v7ZM37 39c12-5 19 0 19 9"/><path d="M18 54h24"/>',
'oficina-reclamaciones':'<path d="M17 6h25l9 9v43H17Z"/><path d="M42 6v11h9M23 27h20M23 34h13"/><path d="m29 41 5 6 6-10"/><path d="M23 53h21"/>',
'oficina-reclamaciones-caos':'<path d="M16 6h30v50H16Z"/><path d="M22 16h18M22 24h18"/><path d="M32 32v11M32 49v1"/><path d="M14 58h36"/>',
'prisma':'<path d="M16 7h32v50H16Z"/><path d="M21 13h22v11H21Z"/><path d="M21 33h6M34 33h6M21 41h6M34 41h6M21 49h6M34 49h6"/>',
' triada':'',
'triada':'<path d="m31 8 24 44H7Z"/><circle cx="31" cy="23" r="4"/><circle cx="21" cy="43" r="4"/><circle cx="42" cy="43" r="4"/><path d="M31 27 23 39M35 26l5 13M25 43h13"/>',
'serigrafia-ruta':'<rect x="8" y="12" width="48" height="37" rx="3"/><path d="M12 19h40M12 26h40M12 33h40M12 40h40M20 15v31M30 15v31M40 15v31M50 15v31"/><path d="M17 7h30M22 7l7 6M45 51l9 8M38 52l9 8"/>',
'sisfq':'<rect x="9" y="11" width="46" height="41" rx="2"/><circle cx="22" cy="25" r="5"/><path d="m14 43 13-13 9 10 8-8 7 11"/><path d="M27 58h12"/> '
};
function picture(item){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 64 64');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
 svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','3.2');
 svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
 svg.innerHTML=symbols[item.id]||symbols['sisfq'];return svg;
}
const wm=window.ArgWindows.createWindowManager({workspace:$('workspace'),layer:$('windowLayer'),tasks:$('tasks'),labels:action=>t(action)});
function announce(text){$('liveStatus').textContent=text}
function add(parent,...nodes){for(const node of nodes)parent.append(node);return parent}
function action(text,fn,kind=''){const b=mk('button','action-btn '+kind,text);b.type='button';b.addEventListener('click',fn);return b}
function link(text,href,kind='external',download=false){
 const a=mk('a','action-btn '+kind,text);a.href=href;
 if(download){a.download=href.split('/').pop()}else{a.target='_blank';a.rel='noopener noreferrer'}
 return a;
}
function downloadLink(item){return safePath(item.download)?link(t('download'),item.download,'download',true):null}
function directLink(item){
 if(safePath(item.entry))return link(t('openLink'),item.entry,'external');
 if(safeURL(item.link))return link(t('visit'),item.link,'external');
 return null;
}
function icon(item){
 const box=mk('span','program-art '+accent(item));
 box.append(picture(item),mk('b','program-code',item.glyph||glyphs[item.id]||item.id.substring(0,3).toUpperCase()));
 return box;
}
function renderNav(){
 const nav=$('categoryNav');nav.replaceChildren();
 const options=[{id:'all',name:{ca:'Tots',es:'Todos'},count:flat().length},...folders().map(f=>({id:f.id,name:f.name,count:flat().filter(item=>item.folderId===f.id).length}))];
 for(const option of options){
  let name=option.id==='all'?t('all'):local(option.name);
  name=name.replace(/^FPGB · |^FPGM · /,'').replace(/^Certificat Professional en |^Certificado Profesional en /,'');
  const b=mk('button','category-filter',name);b.type='button';b.dataset.active=String(filter===option.id);
  b.append(mk('sup','',String(option.count)));
  b.addEventListener('click',()=>{filter=option.id;renderNav();renderDesktop()});nav.append(b);
 }
}
function renderDesktop(){
 const panel=$('desktopIcons');panel.replaceChildren();
 const entries=flat().filter(item=>filter==='all'||item.folderId===filter);
 if(!entries.length){panel.append(mk('div','empty-state',t('empty')));return}
 for(const item of entries){
  const b=mk('button','program-shortcut');b.type='button';b.title=local(item.name);
  b.setAttribute('aria-label',local(item.name));
  if(selected===item.id)b.dataset.selected='true';
  add(b,icon(item),mk('span','program-name',local(item.name)));
  b.addEventListener('click',()=>{selected=item.id;openDetails(item.id);renderDesktop()});
  panel.append(b);
 }
}
function category(item){return local(item.folderName)||''}
function openDetails(id){
 const item=findItem(id);if(!item)return;
 hideStart();
 const w=wm.open('app:'+id,{title:local(item.name),glyph:item.glyph||glyphs[item.id]||'✳',width:670,height:510});
 if(!w.running)renderDetails(w,item);
 return w;
}
function renderDetails(w,item){
 w.running=false;w.body.replaceChildren();
 const view=mk('article','info-layout'),head=mk('div','info-header');
 const logo=icon(item);logo.classList.add('info-art');
 const headings=mk('div');
 const meta=t('version')+': '+(item.version||'1.0')+' · '+t('category')+': '+category(item);
 add(headings,mk('h2','',local(item.name)),mk('div','info-meta',meta));
 add(head,logo,headings);
 add(view,mk('div','info-eyebrow',t('description')+' / '+String(item.id).toUpperCase()),head);
 view.append(mk('p','info-description',local(item.description)||t('noDescription')));
 const variants=variantsFor(item.id);
 if(variants.length){
  const block=mk('section','variant-chooser');
  block.append(mk('div','info-eyebrow',t('chooseDifficulty')));
  const choices=mk('div','variant-buttons');
  choices.append(action(t('standard'),()=>runApp(w,item,item),'primary'));
  for(const v of variants)choices.append(action(t('hard'),()=>runApp(w,v,item),'hard'));
  block.append(choices,mk('p','variant-help',t('hardExplain')));
  view.append(block);
 }else if(safePath(item.entry)){
  const launch=mk('div','action-grid');
  launch.append(action(t('launch'),()=>runApp(w,item,item),'primary'));view.append(launch);
 }
 const actions=mk('div','action-grid');
 const dl=downloadLink(item);if(dl)actions.append(dl);
 const ext=directLink(item);if(ext)actions.append(ext);
 view.append(actions);
 if(variants.length){
  const variantLinks=mk('div','variant-downloads');
  for(const v of variants){
   const links=mk('div','variant-download-item');
   links.append(mk('strong','',local(v.name)));
   const d=downloadLink(v);if(d)links.append(d);
   const external=directLink(v);if(external)links.append(external);
   variantLinks.append(links);
  }
  view.append(variantLinks);
 }
 if(!dl&&safePath(item.entry))view.append(mk('p','info-footnote',t('noDownload')));
 if(item.id==='sisfq')view.append(mk('p','info-footnote',t('sisfqNote')));
 w.body.append(view);
}
function runApp(w,item,backTo=item){
 if(!safePath(item.entry))return;
 w.running=true;w.body.replaceChildren();
 const view=mk('div','run-view');
 const tools=mk('div','run-toolbar');
 const back=mk('button','',t('back'));back.type='button';back.addEventListener('click',()=>renderDetails(w,backTo));
 const full=mk('button','',t('full'));full.type='button';full.addEventListener('click',()=>{if(!w.maximized)wm.maximize(w.id)});
 const ext=mk('a','',t('openLink'));ext.href=item.entry;ext.target='_blank';ext.rel='noopener noreferrer';
 add(tools,back,full,ext);
 const frame=mk('iframe','run-frame');frame.src=item.entry;frame.title=local(item.name);frame.setAttribute('allowfullscreen','');
 add(view,tools,frame);w.body.append(view);
 if(item.id==='atc-os'&&!w.maximized)wm.maximize(w.id);
}
function populateStart(query=''){
 const results=$('startResults');results.replaceChildren();
 const q=query.toLocaleLowerCase().trim();
 const matches=flat().filter(item=>!q||[local(item.name),local(item.description),category(item),item.id,...variantsFor(item.id).map(v=>local(v.name)+' '+local(v.description))].join(' ').toLocaleLowerCase().includes(q));
 if(!matches.length){results.append(mk('p','empty-state',t('searchEmpty')));return}
 for(const item of matches){
  const btn=mk('button','start-result');btn.type='button';
  const badge=mk('span','start-result-badge '+accent(item),glyphs[item.id]||item.id.slice(0,3).toUpperCase());
  add(btn,badge,mk('span','',local(item.name)));
  btn.addEventListener('click',()=>{selected=item.id;openDetails(item.id);renderDesktop()});
  results.append(btn);
 }
}
function hideStart(){$('startMenu').hidden=true;$('startButton').setAttribute('aria-expanded','false')}
function showStart(){const show=$('startMenu').hidden;$('startMenu').hidden=!show;$('startButton').setAttribute('aria-expanded',String(show));if(show){populateStart($('startSearch').value);$('startSearch').focus()}}
function utility(id,title,draw,{width=760,height=580}={}){
 hideStart();const w=wm.open('utility:'+id,{title,glyph:'▤',width,height});draw(w);return w;
}
function resourceCard(item,teacher=false){
 const row=mk('div','resource-card');
 const badge=mk('span','mini-icon '+accent(item),glyphs[item.id]||item.id.slice(0,3).toUpperCase());
 const text=mk('div','resource-body');
 text.append(mk('b','',local(item.name)),mk('small','',category(item)+' · '+(item.version||'HTML')),mk('p','',local(item.description)||t('noDescription')));
 const actions=mk('div','resource-actions');
 const info=mk('button','',t('description'));info.type='button';info.addEventListener('click',()=>openDetails(item.id));actions.append(info);
 if(safePath(item.entry)){const run=mk('button','',t('launch'));run.type='button';run.addEventListener('click',()=>{const win=openDetails(item.id);runApp(win,item)});actions.append(run)}
 if(teacher&&safePath(item.download)){const dl=mk('a','',t('download'));dl.href=item.download;dl.download=item.download.split('/').pop();actions.append(dl)}
 if(teacher&&(!item.download)&&safePath(item.entry)){const a=mk('a','',t('direct'));a.href=item.entry;a.target='_blank';a.rel='noopener noreferrer';actions.append(a)}
 if(variantsFor(item.id).length){
  const variant=variantsFor(item.id)[0];
  const challenge=mk('button','',t('hard'));challenge.type='button';
  challenge.addEventListener('click',()=>{const win=openDetails(item.id);runApp(win,variant,item)});
  actions.append(challenge);
  if(teacher&&safePath(variant.download)){
   const dl=mk('a','',t('download')+' · CAOS');dl.href=variant.download;
   dl.download=variant.download.split('/').pop();actions.append(dl);
  }
 }
 text.append(actions);add(row,badge,text);return row;
}
function renderLibrary(w,teacher){
 const page=mk('section','utility-page');
 const heading=teacher?'teacherTitle':'libraryTitle',intro=teacher?'teacherText':'libraryText';
 add(page,mk('span','info-eyebrow','ARG/OS · '+(teacher?'DOCENT':'CATÀLEG')),mk('h2','',t(heading)),mk('p','',t(intro)));
 for(const folder of folders()){
  const section=mk('section','category-section');section.append(mk('h3','',local(folder.name)));
  if(!folder.items?.length)section.append(mk('p','',t('empty')));
  for(const item of flat().filter(i=>i.folderId===folder.id))section.append(resourceCard(item,teacher));
  page.append(section);
 }
 if(teacher)page.append(mk('div','warning-note',t('teacherNote')));
 w.body.replaceChildren(page);w.utilityDraw=()=>renderLibrary(w,teacher);
}
function showLibrary(teacher=false){
 const id=teacher?'teacher':'library';return utility(id,t(teacher?'teacherTitle':'libraryTitle'),win=>renderLibrary(win,teacher),{width:790,height:600});
}
function renderAbout(w){
 const page=mk('section','utility-page');
 page.append(mk('span','info-eyebrow','ARG/OS — 2026'),mk('h2','',t('aboutTitle')),mk('p','',t('aboutText')),mk('p','',t('aboutSecond')));
 const art=mk('div','info-logo magenta','✳');art.style.marginTop='30px';page.append(art);
 w.body.replaceChildren(page);w.utilityDraw=()=>renderAbout(w);
}
function showAbout(){utility('about',t('aboutTitle'),renderAbout,{width:560,height:420})}
function translate(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-i18n]').forEach(node=>{
  const key=node.dataset.i18n;node.textContent=t(key);
  if(key==='heading')node.append(mk('span','','.'));
 });
 $('language').textContent=lang==='ca'?'ES':'CA';
 $('startSearch').placeholder=t('searchPlaceholder');
 renderNav();renderDesktop();populateStart($('startSearch').value);
 for(const w of wm.entries()){
  if(w.id.startsWith('app:')){
   const item=findItem(w.id.slice(4));if(item){wm.rename(w.id,local(item.name));if(!w.running)renderDetails(w,item)}
  }else if(w.id.startsWith('utility:')){
   const kind=w.id.slice(8);wm.rename(w.id,t(kind==='teacher'?'teacherTitle':kind==='about'?'aboutTitle':'libraryTitle'));
   if(w.utilityDraw)w.utilityDraw();
  }
 }
}
function normalizeCatalog(raw){
 if(raw?.schemaVersion!==1||!Array.isArray(raw?.folders))throw Error('Schema incompatible');
 const ids=new Set();
 for(const folder of raw.folders){
  if(!Array.isArray(folder.items)||!folder.name?.ca||!folder.name?.es)throw Error('Carpeta incorrecta');
  for(const item of folder.items){
   if(ids.has(item.id)||!item.name?.ca||!item.name?.es)throw Error('Aplicació duplicada/incompleta');
   ids.add(item.id);
   if(item.entry&&!safePath(item.entry)&&!safeURL(item.entry))throw Error('Ruta insegura');
   if(item.download&&!safePath(item.download))throw Error('Descàrrega insegura');
  }
 }
 for(const folder of raw.folders)for(const item of folder.items){
  if(item.variantOf&&(!ids.has(item.variantOf)||item.variantOf===item.id))throw Error('Variant sense programa principal');
 }
 return raw;
}
function startBoot(){
 const boot=$('boot');clearTimeout(bootTimer);boot.hidden=false;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 bootTimer=setTimeout(()=>{boot.hidden=true;announce(t('ready'))},reduce?50:4300);
}
$('skipBoot').addEventListener('click',()=>{clearTimeout(bootTimer);$('boot').hidden=true;announce(t('ready'))});
$('language').addEventListener('click',()=>{
 lang=lang==='ca'?'es':'ca';try{localStorage.setItem('argos.language',lang)}catch{}
 translate();
});
$('startButton').addEventListener('click',showStart);
$('startSearch').addEventListener('input',e=>populateStart(e.target.value));
$('startLibrary').addEventListener('click',()=>showLibrary(false));
$('startTeacher').addEventListener('click',()=>showLibrary(true));
$('startAbout').addEventListener('click',showAbout);
$('restartBoot').addEventListener('click',()=>{hideStart();wm.closeAll();startBoot()});
$('showDesktop').addEventListener('click',()=>{hideStart();wm.showDesktop()});
$('workspace').addEventListener('pointerdown',e=>{if(!e.target.closest('.os-window'))hideStart()});
$('startMenu').addEventListener('keydown',e=>{if(e.key==='Escape'){hideStart();$('startButton').focus()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('startMenu').hidden){hideStart();return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  if(e.target.closest('iframe'))return;
  e.preventDefault();$('startMenu').hidden=false;$('startButton').setAttribute('aria-expanded','true');$('startSearch').focus();
 }
});
function updateClock(){$('clock').textContent=new Date().toLocaleTimeString(lang==='ca'?'ca-ES':'es-ES',{hour:'2-digit',minute:'2-digit'})}
updateClock();setInterval(updateClock,30000);
fetch('programs.json',{cache:'no-store'}).then(response=>{if(!response.ok)throw Error('HTTP '+response.status);return response.json()})
 .then(data=>{catalog=normalizeCatalog(data);translate()})
 .catch(error=>{console.error('ARG/OS catalog error',error);$('desktopIcons').replaceChildren(mk('p','empty-state',t('loadError')))});
translate();startBoot();
})();
