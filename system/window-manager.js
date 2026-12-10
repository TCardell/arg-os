/* ARG/OS window manager. Adapted from the window/taskbar interaction model of TC/OS.
 * Isolated from TC-HQ globals and from the embedded applications' own desktops. */
(function(global){
'use strict';
function createWindowManager({workspace,layer,tasks,labels}){
  const windows=new Map();
  let active=null,z=30,sequence=0;
  const byId=id=>windows.get(id);
  const el=(tag,cls,content)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(content!==undefined)n.textContent=content;return n};
  const narrow=()=>window.matchMedia('(max-width:820px)').matches;
  const prefKey='argos.window-layout-v1';
  const getLayouts=()=>{try{return JSON.parse(localStorage.getItem(prefKey)||'{}')||{}}catch{return {}}};
  const saveLayout=w=>{
    if(!w||w.maximized||narrow())return;
    const rect=w.node,all=getLayouts();
    all[w.id]={left:rect.offsetLeft,top:rect.offsetTop,width:rect.offsetWidth,height:rect.offsetHeight};
    try{localStorage.setItem(prefKey,JSON.stringify(all))}catch{}
  };
  function renderTasks(){
    tasks.replaceChildren();
    for(const w of windows.values()){
      const b=el('button','task-button',w.title);b.type='button';b.title=w.title;
      b.dataset.active=String(active===w.id&&!w.minimized);
      b.dataset.minimized=String(w.minimized);
      b.addEventListener('click',()=>{if(w.minimized||active!==w.id)restore(w.id);else minimize(w.id)});
      tasks.append(b);
    }
  }
  function focus(id){
    const w=byId(id);if(!w)return;
    w.minimized=false;w.node.dataset.minimized='false';
    w.node.style.zIndex=String(++z);
    active=id;
    for(const other of windows.values())other.node.dataset.active=String(other.id===id);
    renderTasks();
  }
  function restore(id){focus(id)}
  function minimize(id){
    const w=byId(id);if(!w)return;
    w.minimized=true;w.node.dataset.minimized='true';
    if(active===id)active=null;
    renderTasks();
  }
  function close(id){
    const w=byId(id);if(!w)return;
    if(!w.maximized)saveLayout(w);
    w.node.remove();windows.delete(id);
    if(active===id){
      active=null;
      const next=[...windows.values()].reverse().find(x=>!x.minimized);
      if(next){focus(next.id);return}
    }
    renderTasks();
  }
  function maximize(id){
    const w=byId(id);if(!w)return;
    if(!w.maximized)saveLayout(w);
    w.maximized=!w.maximized;
    w.node.classList.toggle('maximized',w.maximized);
    focus(id);
  }
  function drag(bar,w){
    let pointer=null;
    bar.addEventListener('pointerdown',e=>{
      if(e.button!==0||e.target.closest('button')||w.maximized||narrow())return;
      focus(w.id);
      pointer={id:e.pointerId,x:e.clientX,y:e.clientY,left:w.node.offsetLeft,top:w.node.offsetTop};
      bar.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    bar.addEventListener('pointermove',e=>{
      if(!pointer||pointer.id!==e.pointerId)return;
      const maxX=Math.max(0,workspace.clientWidth-100);
      const maxY=Math.max(0,workspace.clientHeight-45);
      w.node.style.left=Math.max(0,Math.min(maxX,pointer.left+e.clientX-pointer.x))+'px';
      w.node.style.top=Math.max(0,Math.min(maxY,pointer.top+e.clientY-pointer.y))+'px';
    });
    const finish=e=>{
      if(!pointer||pointer.id!==e.pointerId)return;
      pointer=null;saveLayout(w);
    };
    bar.addEventListener('pointerup',finish);
    bar.addEventListener('pointercancel',finish);
  }
  function open(id,options={}){
    if(windows.has(id)){restore(id);return windows.get(id)}
    const title=String(options.title||id);
    const node=el('section','os-window');node.setAttribute('role','dialog');node.setAttribute('aria-label',title);
    node.dataset.window=id;node.dataset.minimized='false';node.dataset.active='false';
    let width=Math.min(Number(options.width)||710,Math.max(310,workspace.clientWidth-35));
    let height=Math.min(Number(options.height)||510,Math.max(210,workspace.clientHeight-30));
    const saved=getLayouts()[id];
    if(saved&&!narrow()&&Number.isFinite(saved.width)&&Number.isFinite(saved.height)){
      width=Math.min(Math.max(310,saved.width),Math.max(310,workspace.clientWidth-20));
      height=Math.min(Math.max(210,saved.height),Math.max(210,workspace.clientHeight-20));
    }
    node.style.width=width+'px';node.style.height=height+'px';
    const offset=(sequence++%5)*23;
    node.style.left=Math.max(0,Math.min(workspace.clientWidth-100,saved&&!narrow()?Number(saved.left)||0:Math.round((workspace.clientWidth-width)/2)+offset))+'px';
    node.style.top=Math.max(0,Math.min(workspace.clientHeight-45,saved&&!narrow()?Number(saved.top)||0:Math.round((workspace.clientHeight-height)/2)+offset))+'px';
    const bar=el('div','window-title');
    const badge=el('span','window-badge',options.glyph||'✳');
    const label=el('strong','window-label',title);
    const controls=el('div','window-controls');
    const actions=[['min','_'],['max','□'],['close','×']];
    for(const [action,glyph] of actions){
      const b=el('button','win-action '+(action==='close'?'close':''),glyph);
      b.type='button';b.title=labels(action);
      b.setAttribute('aria-label',labels(action));
      b.addEventListener('click',e=>{e.stopPropagation();if(action==='min')minimize(id);if(action==='max')maximize(id);if(action==='close')close(id)});
      controls.append(b);
    }
    bar.append(badge,label,controls);
    const body=el('div','window-body');node.append(bar,body,el('div','window-resize-note'));
    const record={id,node,body,label,title,glyph:options.glyph||'✳',minimized:false,maximized:false};
    windows.set(id,record);layer.append(node);
    if(options.content)body.append(options.content);
    node.addEventListener('pointerdown',()=>{if(active!==id)focus(id)});
    node.addEventListener('pointerup',e=>{if(e.target!==bar&&!(e.target.closest('.window-title')))saveLayout(record)});
    drag(bar,record);focus(id);
    if(options.maximized&&!narrow())maximize(id);
    return record;
  }
  function rename(id,title){
    const w=byId(id);if(!w)return;
    w.title=String(title);w.label.textContent=w.title;
    w.node.setAttribute('aria-label',w.title);
    renderTasks();
  }
  function showDesktop(){for(const w of windows.values())minimize(w.id)}
  function closeAll(){for(const id of [...windows.keys()])close(id)}
  return Object.freeze({open,close,closeAll,focus,restore,minimize,maximize,showDesktop,rename,has:id=>windows.has(id),get:byId,entries:()=>[...windows.values()]});
}
global.ArgWindows=Object.freeze({createWindowManager});
})(window);
