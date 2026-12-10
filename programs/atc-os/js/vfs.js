/* Virtual filesystem: session-scoped, deterministic, no access to the host filesystem.
   A single metadata API keeps clients independent from the persistence backend. */
window.AtCOS=window.AtCOS||{};
AtCOS.VFS=(()=>{
 const E=AtCOS.Engine;
 const ROOT='root',DESKTOP='desktop',DOCS='documents',ORDERS='orders',CLIENTS='clients',DOWNLOADS='downloads',RECEIVED='received',TRASH='trash';
 const roots=[{id:ROOT,parent:null,name:'Este equipo',type:'folder'},{id:DESKTOP,parent:ROOT,name:'Escritorio',type:'folder'},{id:DOCS,parent:ROOT,name:'Documentos',type:'folder'},{id:ORDERS,parent:ROOT,name:'Pedidos',type:'folder'},{id:CLIENTS,parent:ROOT,name:'Clientes',type:'folder'},{id:DOWNLOADS,parent:ROOT,name:'Descargas',type:'folder'},{id:RECEIVED,parent:ROOT,name:'Archivos recibidos',type:'folder'},{id:TRASH,parent:ROOT,name:'Papelera',type:'folder'}];
 const get=()=>E.get()?.vfs;
 const node=id=>get()?.nodes?.find(n=>n.id===id)||null;
 // Received mail belongs to a customer's active case, not to the entire content bank.
 const visibleOrders=()=>new Set((E.get()?.cases||[]).filter(c=>c.revealed).map(c=>E.caseData(c.id)?.order).filter(Boolean));
 const list=(parent=ROOT)=>get()?.nodes?.filter(n=>n.parent===parent&&
  (parent!==RECEIVED||n.source!=='customer-received'||visibleOrders().has(n.orderId)))
  .sort((a,b)=>(b.type==='folder')-(a.type==='folder')||a.name.localeCompare(b.name))||[];
 const uid=()=>`vf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
 const persist=()=>E.save();
 const log=(type,name)=>{const s=E.get();if(!s)return;s.fileActions=s.fileActions||[];s.fileActions.push({type,name,at:E.stamp()});s.fileActions=s.fileActions.slice(-150);E.save()};
 // New workdays receive only files for cases already in the inbox.
 // Once received, an ID is recorded forever in that workday, even after trashing it.
 // Existing v1 workdays are not rewritten or reseeded; their old bulk inventory is
 // merely filtered by the current cases when viewing the Received folder.
 function syncIncoming(){
  const session=E.get(),vfs=session?.vfs;
  if(!vfs||vfs.receivedSeedVersion!==2)return [];
  const permitted=visibleOrders(),seen=new Set(vfs.receivedHistory||[]),arrived=[];
  for(const item of AtCOS.Data.receivedFiles||[]){
   if(!permitted.has(item.orderId)||seen.has(item.id))continue;
   seen.add(item.id);
   if(vfs.nodes.some(n=>n.id===item.id))continue; // moved/trashed existing files must stay moved/trashed
   vfs.nodes.push({id:item.id,parent:RECEIVED,type:'file',name:item.name,mime:item.mime||'application/pdf',
    content:item.content?.es||'',contentLocales:item.content,createdAt:new Date().toISOString(),
    receivedAt:item.receivedAt,orderId:item.orderId,clientId:item.clientId,source:'customer-received'});
   arrived.push(item.id);
  }
  if(seen.size!==(vfs.receivedHistory||[]).length||arrived.length){
   vfs.receivedHistory=[...seen];persist();
  }
  return arrived;
 }
 function init(){
  const session=E.get();if(!session)return;
  let changed=false;
  if(!session.vfs){
   session.vfs={version:3,receivedSeedVersion:2,receivedHistory:[],
    nodes:roots.map(n=>({...n,createdAt:new Date().toISOString()}))};
   changed=true;
  }else{
   for(const root of roots)if(!node(root.id)){
    session.vfs.nodes.push({...root,createdAt:new Date().toISOString()});changed=true;
   }
   if(!session.vfs.receivedSeedVersion){
    // Historical inventories must never be repopulated after a move/deletion.
    session.vfs.receivedSeedVersion=1;changed=true;
   }
   if(session.vfs.receivedSeedVersion===2&&!Array.isArray(session.vfs.receivedHistory)){
    session.vfs.receivedHistory=session.vfs.nodes.filter(n=>n.source==='customer-received').map(n=>n.id);
    changed=true;
   }
  }
  if(changed)persist();
  syncIncoming();
 }
 function validName(s){const n=String(s||'').trim().replace(/[\\/:*?"<>|]/g,'-');if(!n||n.length>80)throw Error('Escribe un nombre de 1 a 80 caracteres');return n}
 function siblings(parent){return list(parent)}
 function unique(name,parent,ignore){const existing=siblings(parent).filter(n=>n.id!==ignore).map(n=>n.name.toLowerCase());if(!existing.includes(name.toLowerCase()))return name;
 const dot=name.lastIndexOf('.');const ext=dot>0?name.slice(dot):'',base=dot>0?name.slice(0,dot):name;
 for(let i=2;i<10000;i++){const candidate=`${base} (${i})${ext}`;if(!existing.includes(candidate.toLowerCase()))return candidate}throw Error('No se puede generar un nombre único')}
 function checkParent(id){const p=node(id);if(!p||p.type!=='folder')throw Error('Carpeta de destino no válida');return p}
 function createFolder(parent,name){checkParent(parent);const n={id:uid(),parent,type:'folder',name:unique(validName(name),parent),createdAt:new Date().toISOString()};get().nodes.push(n);log('create',n.name);persist();return n}
 function createFile(parent,name,content='',mime='text/plain',meta={}){checkParent(parent);const n={id:uid(),parent,type:'file',name:unique(validName(name),parent),mime,content:String(content).slice(0,120000),createdAt:new Date().toISOString(),...meta};get().nodes.push(n);log('create',n.name);persist();return n}
 function isProtected(id){return [ROOT,DESKTOP,DOCS,ORDERS,CLIENTS,DOWNLOADS,RECEIVED,TRASH].includes(id)}
 function rename(id,name){const n=node(id);if(!n||isProtected(id))throw Error('Esta carpeta del sistema no puede renombrarse');n.name=unique(validName(name),n.parent,id);log('rename',n.name);persist();return n}
 function descendant(parent,target){for(let p=node(target);p;p=node(p.parent)){if(p.id===parent)return true}return false}
 function move(id,parent){const n=node(id);checkParent(parent);if(!n||isProtected(id)||id===parent||descendant(id,parent))throw Error('No se puede mover aquí');if(n.parent===TRASH&&parent!==TRASH)delete n.originalParent;if(parent===TRASH&&n.parent!==TRASH)n.originalParent=n.parent;n.parent=parent;n.name=unique(n.name,parent,id);log(parent===TRASH?'trash':'move',n.name+' → '+path(parent));persist();return n}
 function restore(id){const n=node(id);if(!n||n.parent!==TRASH)throw Error('El archivo no está en la papelera');return move(id,node(n.originalParent)?.type==='folder'?n.originalParent:DOCS)}
 function copy(id,parent){const n=node(id);checkParent(parent);if(!n||isProtected(id))throw Error('No se puede copiar este elemento');
  // Evita ciclos y recursión infinita al pegar una carpeta dentro de sí misma.
  if(n.type==='folder'&&descendant(id,parent))throw Error('No se puede copiar una carpeta dentro de sí misma');const c={...n,id:uid(),parent,name:unique(n.name,parent),createdAt:new Date().toISOString()};delete c.originalParent;get().nodes.push(c);if(n.type==='folder'){for(const child of list(id))copy(child.id,c.id)}persist();return c}
 function removeForever(id){if(isProtected(id))throw Error('No se puede eliminar una carpeta del sistema');for(const child of list(id))removeForever(child.id);const i=get().nodes.findIndex(n=>n.id===id);if(i>=0)get().nodes.splice(i,1);persist()}
 function path(id){const parts=[];let p=node(id);let limit=0;while(p&&p.id!==ROOT&&limit++<100){parts.unshift(p.name);p=node(p.parent)}return '/'+parts.join('/')}
 function inTrash(id){let p=node(id),count=0;while(p&&count++<120){if(p.id===TRASH)return true;p=node(p.parent)}return false}
 function receivedForOrder(orderId){if(!visibleOrders().has(orderId))return null;return get()?.nodes?.find(n=>n.type==='file'&&n.orderId===orderId&&n.source==='customer-received'&&!inTrash(n.id))||null}
 // Render legacy saved documents without instructional boilerplate; preserve the
 // student's actual file contents in storage and only clean received-company text.
 function fileContent(n){
  const raw=n?.contentLocales?E.loc(n.contentLocales):n?.content||'';
  if(n?.source!=='customer-received'&&!n?.receivedSource)return raw;
  return String(raw)
   .replace(/^EXPEDIENTE DIDÁCTICO DE IMPRESIÓN \/ ARXIU DIDÀCTIC D'IMPRESSIÓ/gm,
    E.get()?.lang==='ca'?'EXPEDIENT DE PRODUCCIÓ':'EXPEDIENTE DE PRODUCCIÓN')
   .split('\n').filter(line=>!/^(?:Ficha didáctica|Fitxa didàctica|Documento PDF didáctico|Document PDF didàctic|Documento simulado del sistema interno|Document simulat del sistema intern)\b/i.test(line.trim()))
   .join('\n').trim();
 }
 function saveAttachment(orderId){const original=receivedForOrder(orderId);if(!original)throw Error('No hay un archivo recibido disponible para este pedido');
  const duplicate=copy(original.id,DOWNLOADS);duplicate.source='download-copy';duplicate.receivedSource=original.id;log('download-copy',duplicate.name);persist();return duplicate}

 function attach(caseId,fileId){const s=E.caseState(caseId),n=node(fileId),d=E.caseData(caseId);if(!s||!n||n.type!=='file'||inTrash(n.id)||d?.channel!=='email'||s.complete||s.revealed===false||E.get()?.finalized)throw Error('Selecciona un correo pendiente y un archivo');s.attachments=s.attachments||[];if(!s.attachments.includes(fileId))s.attachments.push(fileId);log('attach',n.name+' → '+caseId);persist();return n}
 function detach(caseId,fileId){const s=E.caseState(caseId);if(s){s.attachments=(s.attachments||[]).filter(x=>x!==fileId);persist()}}
 function attachments(caseId){return (E.caseState(caseId)?.attachments||[]).map(node).filter(n=>n?.type==='file'&&!inTrash(n.id))}
 return {init,syncIncoming,get,node,list,createFolder,createFile,rename,move,copy,restore,removeForever,path,saveAttachment,receivedForOrder,fileContent,inTrash,attach,detach,attachments,ROOT,DESKTOP,DOCS,ORDERS,CLIENTS,DOWNLOADS,RECEIVED,TRASH};
})();
