/* AtC/OS · Regression tests for realistic incoming documents and in-world wording. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');

function office(){
 const env={window:{},console,Date,Math};
 env.AtCOS=env.window.AtCOS={};
 const exec=path=>runInNewContext(read(path),env,{filename:path});
 const html=read('index.html');
 const paths=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
 for(const path of paths.filter(p=>p.startsWith('data/')))exec(path);
 exec('js/scenario-selector.js');
 env.AtCOS.Store={save:()=>true,validate:()=>true};
 exec('js/engine.js');exec('js/vfs.js');
 return {...env.AtCOS,D:env.AtCOS.Data,E:env.AtCOS.Engine,F:env.AtCOS.VFS};
}
function create(o){
 const s=o.E.create({student:'Alumna de prueba',company:'Gráfica Norte',lang:'es',theme:'multi',mode:'dark'});
 o.F.init();return s;
}
function visibleOrders(o){
 return new Set(o.E.get().cases.filter(c=>c.revealed).map(c=>o.E.caseData(c.id)?.order).filter(Boolean));
}

test('A new workday only receives documents for currently active orders',()=>{
 const o=office(),s=create(o),allowed=visibleOrders(o);
 assert.equal(s.cases.length,12);
 assert.equal(s.vfs.receivedSeedVersion,2);
 assert.ok(o.D.receivedFiles.length>=27);
 const docs=o.F.list(o.F.RECEIVED);
 assert.ok(docs.length>0&&docs.length<=12);
 assert.equal(docs.length,[...allowed].filter(order=>o.D.receivedFiles.some(x=>x.orderId===order)).length);
 assert.ok(docs.every(doc=>allowed.has(doc.orderId)), 'unassigned customer document in inbox');
 assert.equal(new Set(docs.map(x=>x.orderId)).size,docs.length);
 const oldIds=docs.map(d=>d.id);
 o.F.init();o.F.syncIncoming();assert.deepEqual(o.F.list(o.F.RECEIVED).map(d=>d.id),oldIds);
 // A student's own file is still visible even though it has no order.
 const note=o.F.createFile(o.F.RECEIVED,'instrucciones.txt','Nota interna');
 assert.ok(o.F.list(o.F.RECEIVED).some(x=>x.id===note.id));
});

test('Dependency unlock delivers its evidence exactly once, never before arrival',()=>{
 const o=office(),s=o.E.create({student:'Alumna',company:'Estudi',lang:'ca',theme:'multi',mode:'dark'});
 const base=o.D.cases.find(x=>x.id==='email01');
 const follower={...o.D.cases.find(x=>x.id==='b02-qr-llegibilitat'),id:'later-document-qa',arrival:'email01'};
 assert.ok(base&&follower.order==='B-4202');
 o.D.cases.push(follower);
 const caseState=(d,revealed)=>({id:d.id,revealed,read:false,complete:false,step:0,messages:[{role:'client',text:d.steps[0].incoming,at:'09:00'}],draft:'',actions:[],note:'',flags:{}});
 s.cases=[caseState(base,true),caseState(follower,false)];s.scenarioIds=s.cases.map(x=>x.id);
 o.F.init();
 assert.equal(o.F.list(o.F.RECEIVED).length,1);
 assert.ok(o.F.receivedForOrder('P-1847'));
 assert.equal(o.F.receivedForOrder('B-4202'),null);
 const original=o.F.list(o.F.RECEIVED)[0];
 assert.equal(o.E.send('email01','Buenos días, revisaremos el expediente y confirmaremos la siguiente gestión.').ok,true);
 assert.equal(s.cases[1].revealed,false);
 assert.equal(o.E.send('email01','Hemos recibido sus datos; verificaremos las condiciones antes de dar respuesta.').ok,true);
 assert.equal(s.cases[1].revealed,true);
 const next=o.F.receivedForOrder('B-4202');
 assert.ok(next&&next.name==='etiquetes_qr_saljub_v1.pdf');
 assert.equal(o.F.list(o.F.RECEIVED).length,2);
 o.F.init();o.F.syncIncoming();
 assert.equal(o.F.list(o.F.RECEIVED).length,2);
 assert.ok(o.F.node(original.id));
 // Never replace a document intentionally removed from the virtual file system.
 s.vfs.nodes=s.vfs.nodes.filter(x=>x.id!==next.id);
 o.F.init();o.F.syncIncoming();
 assert.equal(o.F.receivedForOrder('B-4202'),null);
});

test('Historical bulk-loaded workdays are filtered without destroying saved documents',()=>{
 const o=office(),s=create(o);
 s.cases=[s.cases.find(c=>c.revealed)];
 assert.ok(s.cases[0]);
 const d=o.E.caseData(s.cases[0].id),allowed=d.order;
 const other=o.D.receivedFiles.find(file=>file.orderId!==allowed);
 assert.ok(other);
 const legacy={id:other.id,parent:o.F.RECEIVED,type:'file',name:other.name,mime:other.mime,source:'customer-received',
   orderId:other.orderId,clientId:other.clientId,contentLocales:other.content,content:other.content.es};
 s.vfs.nodes.push(legacy);s.vfs.receivedSeedVersion=1;
 o.F.init();
 assert.ok(o.F.node(other.id),'the old document is not destructively removed');
 assert.ok(!o.F.list(o.F.RECEIVED).some(file=>file.id===other.id),'unrelated document hidden');
 assert.equal(o.F.receivedForOrder(other.orderId),null,'unrelated document is not a valid attachment');
 s.cases.push({id:o.D.cases.find(c=>c.order===other.orderId).id,revealed:true});
 o.F.init();
 assert.ok(o.F.list(o.F.RECEIVED).some(file=>file.id===other.id),'document appears when case arrives');
});

test('Legacy documents are displayed without meta-disclaimers in ES and CA',()=>{
 const o=office(),s=create(o);
 const item=o.D.receivedFiles[0],stored={source:'customer-received',contentLocales:{
  es:'EXPEDIENTE DIDÁCTICO DE IMPRESIÓN / ARXIU DIDÀCTIC D\u0027IMPRESSIÓ\n\nPedido P-1847\n\nFicha didáctica de revisión, no un folleto real.',
  ca:'EXPEDIENTE DIDÁCTICO DE IMPRESIÓN / ARXIU DIDÀCTIC D\u0027IMPRESSIÓ\n\nComanda P-1847\n\nFitxa didàctica de revisió, no un fullet real.'
 }};
 for(const lang of ['es','ca']){
  s.lang=lang;
  const text=o.F.fileContent(stored);
  assert.match(text,/P-1847/);
  assert.doesNotMatch(text,/did[aà]ctic|simulad[oa]|no un fullet real/i);
 }
 for(const source of o.D.receivedFiles)for(const lang of ['es','ca']){
  assert.ok(source.content[lang].length>70,source.id+' '+lang);
  assert.doesNotMatch(source.content[lang],/Ficha didáctica|Fitxa didàctica|Documento simulado|Document simulat|EXPEDIENTE DIDÁCTICO|ARXIU DIDÀCTIC/i,source.id+' '+lang);
 }
 assert.equal(o.D.receivedFiles.length,43);
});

test('In-world language and regression contracts remain valid',()=>{
 for(const file of ['js/vfs.js','js/engine.js','js/file-app.js','js/app.js','data/i18n.js','data/received-files.js','data/received-files-casebank-a.js','data/received-files-casebank-b.js']){
  assert.doesNotThrow(()=>new Script(read(file),{filename:file}),file);
 }
 const viewer=read('js/file-app.js'),labels=read('data/i18n.js');
 assert.doesNotMatch(viewer,/Documento de práctica|PDF de práctica|Document de pràctica|PDF de pràctica/);
 assert.doesNotMatch(labels,/SIMULADOR PROFESIONAL|SIMULADOR PROFESSIONAL|Versión piloto: cinco/);
 assert.match(viewer,/Vista previa del documento recibido/);
 assert.match(read('js/engine.js'),/VFS\?\.syncIncoming\?\.\(\)/);
 assert.match(read('js/vfs.js'),/receivedSeedVersion:2/);
});
