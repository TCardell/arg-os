/* AtC/OS · End-of-bank quality contract: 100 scenarios, collection C, curriculum and persistence. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=file=>fs.readFileSync(new URL(file,root),'utf8');
const sandbox={window:{},console,Date,Math};
sandbox.AtCOS=sandbox.window.AtCOS={};
const run=path=>vm.runInNewContext(read(path),sandbox,{filename:path});
const html=read('index.html');
const files=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
for(const path of files.filter(p=>p.startsWith('data/')))run(path);
const D=sandbox.AtCOS.Data;
const collection=D.cases.filter(c=>c.pack.startsWith('coleccion-c-'));
const byId=new Map(D.cases.map(c=>[c.id,c]));
const cOrders=Object.entries(D.orders).filter(([id])=>/^C-43\d{2}$/.test(id));
const cDocs=D.receivedFiles.filter(f=>f.id.startsWith('received-C-'));
const knownActions=new Set(['consultOrder','consultFile','consultProduction','viewClient','catalog','logIncident','openPrivate']);

test('closed bank: exactly 100 unique cases and eleven versioned packages',()=>{
 assert.equal(D.cases.length,100);
 assert.equal(D.packs.length,11);
 assert.equal(collection.length,35);
 assert.equal(new Set(D.cases.map(c=>c.id)).size,100);
 assert.equal(D.cases.filter(c=>c.pack==='pilot').length,5);
 assert.equal(D.cases.filter(c=>c.pack.startsWith('coleccion-a-')).length,30);
 assert.equal(D.cases.filter(c=>c.pack.startsWith('coleccion-b-')).length,30);
 assert.deepEqual(Array.from(D.audit()),[]);
 for(const p of ['coleccion-c-comunicacion','coleccion-c-entrega','coleccion-c-seguimiento','coleccion-c-sagas']){
  assert.ok(D.packs.some(x=>x.id===p));
 }
 assert.deepEqual(Array.from(collection,c=>Number(c.id.slice(1,3))),Array.from({length:35},(_,i)=>i+1));
});

test('balanced channels and real curricular focus (RA1 and RA4 reinforced)',()=>{
 const channelCounts=Object.fromEntries(D.CHANNELS.map(ch=>[ch,collection.filter(c=>c.channel===ch).length]));
 assert.deepEqual(channelCounts,{email:10,messages:8,phone:8,social:9});
 const raCounts=Object.fromEntries(['RA1','RA2','RA3','RA4'].map(ra=>[ra,collection.filter(c=>c.ra===ra).length]));
 assert.deepEqual(raCounts,{RA1:11,RA2:7,RA3:8,RA4:9});
 assert.equal(collection.reduce((n,c)=>n+c.steps.length,0),64);
 for(const difficulty of [1,2,3])assert.ok(collection.filter(c=>c.difficulty===difficulty).length>=8);
 assert.ok(collection.filter(c=>c.arrival!==0).length>=3,'follow-up episodes must exist');
 assert.ok(collection.filter(c=>c.channel==='social').length>=8);
});

test('all 35 scenarios have verified bilingual narratives, prompts, outcomes and criterion references',()=>{
 const validCriteria={
  RA1:new Set('abcdefghi'.split('')),
  RA2:new Set('abcdefgh'.split('')),
  RA3:new Set('abcdefgh'.split('')),
  RA4:new Set('abcdef'.split(''))
 };
 const encountered=new Set();
 for(const c of collection){
  assert.match(c.id,/^c(?:0[1-9]|[12][0-9]|3[0-5])-[a-z0-9-]+$/);
  for(const key of ['title','objective'])for(const lang of ['es','ca'])assert.ok(c[key]?.[lang]?.length>=15,c.id+' '+key+' '+lang);
  assert.ok(Array.isArray(c.criteria)&&c.criteria.length>=1,c.id);
  for(const criterion of c.criteria){
   const [ra,letter]=criterion.split('.');
   assert.equal(ra,c.ra,c.id);
   assert.ok(validCriteria[ra]?.has(letter),criterion);
   encountered.add(criterion);
  }
  assert.ok(c.tags.length>=2,c.id);
  assert.ok(Array.isArray(c.evidence)&&c.evidence.every(x=>knownActions.has(x)),c.id);
  assert.ok(c.steps.length>=1&&c.steps.length<=3,c.id);
  if(c.channel==='email')assert.ok(c.subject.es.length>15&&c.subject.ca.length>15,c.id);
  if(c.channel==='social'){assert.match(c.post,/^post-[a-z0-9-]+\.svg$/);assert.ok(fs.existsSync(new URL('assets/'+c.post,root)),c.id);}
  for(const [i,s] of c.steps.entries())for(const lang of ['es','ca']){
   assert.ok(s.incoming?.[lang]?.length>=20,c.id+' message '+i+' '+lang);
   assert.ok(s.prompt?.[lang]?.length>=25,c.id+' prompt '+i+' '+lang);
   assert.doesNotMatch(s.incoming[lang],/simulador|ficha did[aá]ctica|fitxa did[aà]ctica|no es un (?:PDF|documento) real/i,c.id+' meta');
  }
 }
 for(const ra of ['RA1','RA2','RA3','RA4']){
  const count=[...encountered].filter(x=>x.startsWith(ra+'.')).length;
  assert.ok(count>=5,ra+' lacks criterion variety');
 }
 // RA1.g (true oral performance) and RA3.e (visual appearance) require a
 // classroom complement; written scenarios cannot prove these competences.
 assert.ok(encountered.has('RA4.e'),'formal complaint workflow covered as manual writing task');
});

test('16 consistent customer/order/evidence dossiers, with no training disclaimers',()=>{
 assert.equal(cOrders.length,16);
 assert.equal(cDocs.length,16);
 assert.equal(D.receivedFiles.length,43);
 assert.equal(new Set(cDocs.map(d=>d.orderId)).size,16);
 const cOwners=new Set(cOrders.map(([,order])=>order.client));
 assert.equal(cOwners.size,16);
 for(const [id,order] of cOrders){
  assert.ok(D.clients[order.client],id);
  const doc=cDocs.find(f=>f.orderId===id);
  assert.ok(doc,id);
  assert.equal(doc.name,order.file,id);
  assert.equal(doc.clientId,order.client,id);
  assert.equal(doc.mime,'application/pdf');
  for(const lang of ['es','ca']){
   assert.ok(doc.content[lang].includes(id),id+' doc '+lang);
   assert.ok(doc.content[lang].length>380,id+' content '+lang);
   assert.match(doc.content[lang],/EXPEDIENT/i);
   assert.doesNotMatch(doc.content[lang],/documento simulado|fitxa didàctica|ficha didáctica|no es un PDF real/i,id);
   for(const field of ['title','spec','status','due','fileInfo','production'])assert.ok(order[field]?.[lang]?.length>(field==='due'?3:16),id+' '+field+' '+lang);
  }
 }
 for(const c of collection)assert.equal(D.orders[c.order]?.client,c.client,c.id);
});

test('two sagas retain complete dependency chains and coherent single orders',()=>{
 const sage1=['c31-saga-primer-contacte','c32-saga-triar-paper','c33-saga-planificar-lliurament'];
 const sage2=['c34-saga-primer-avis','c35-saga-reclamacio-escrita'];
 for(const [chain,order,client] of [[sage1,'C-4304','juliaC'],[sage2,'C-4316','carmeC']]){
  for(let i=0;i<chain.length;i++){
   const c=byId.get(chain[i]);assert.ok(c,chain[i]);
   assert.equal(c.order,order);
   assert.equal(c.client,client);
   assert.equal(c.arrival,i===0?0:chain[i-1]);
  }
 }
 const first=byId.get(sage1[0]),last=byId.get(sage1[2]);
 assert.deepEqual([first.channel,last.channel],['email','messages']);
 assert.ok(collection.some(c=>c.steps.some(x=>x.requiresFlag==='openPrivate')));
 for(const c of collection.filter(c=>typeof c.arrival==='string')){
  assert.ok(byId.get(c.arrival),c.id);
  assert.equal(c.order,byId.get(c.arrival).order,'saga crosses a wrong order');
 }
});

test('700 deterministic workdays provide 12 assignments, 4 channels and at least 10 active cases',()=>{
 run('js/scenario-selector.js');
 const pick=sandbox.AtCOS.ScenarioSelector.choose;
 const seen=new Set(),signatures=new Set();
 for(let seed=1;seed<=700;seed++){
  const ids=Array.from(pick(D.cases,{limit:12,seed}));
  assert.equal(ids.length,12,'seed '+seed);
  assert.equal(new Set(ids).size,12,'duplicated '+seed);
  assert.equal(new Set(ids.map(id=>byId.get(id).channel)).size,4,'channel '+seed);
  assert.ok(ids.filter(id=>byId.get(id).arrival===0).length>=10,'initial '+seed);
  for(const id of ids){
   const item=byId.get(id);
   if(typeof item.arrival==='string')assert.ok(ids.includes(item.arrival),'orphan '+id+' seed '+seed);
   seen.add(id);
  }
  signatures.add(ids.join(','));
 }
 assert.ok(signatures.size>100,'too little day diversity');
 assert.ok(collection.every(c=>seen.has(c.id)),'a new case must be accessible in a seeded day');
});

test('a fresh workday loads only the selected evidence, not all 43 resources',()=>{
 if(!sandbox.AtCOS.ScenarioSelector)run('js/scenario-selector.js');
 sandbox.AtCOS.Store={save:()=>true,validate:()=>true};
 run('js/engine.js');run('js/vfs.js');
 const E=sandbox.AtCOS.Engine,V=sandbox.AtCOS.VFS;
 const session=E.create({student:'Alumna',company:'Empresa Gráfica',lang:'ca',theme:'multi',mode:'dark'});
 V.init();
 const received=V.list(V.RECEIVED);
 const available=new Set(session.cases.filter(c=>c.revealed).map(c=>E.caseData(c.id)?.order).filter(Boolean));
 assert.ok(received.length>0&&received.length<=12);
 assert.ok(received.length<43);
 assert.ok(received.every(d=>available.has(d.orderId)));
 for(const doc of received)assert.ok(V.fileContent(doc).includes(doc.orderId));
 V.init();assert.equal(V.list(V.RECEIVED).length,received.length,'duplicate document on initialization');
 const sample=received[0];
 session.vfs.nodes=session.vfs.nodes.filter(n=>n.id!==sample.id);
 V.init();assert.equal(V.receivedForOrder(sample.orderId),null,'deleted file cannot be silently reintroduced');
});

test('an earlier 65-case workday is restored without being re-selected or rewritten',()=>{
 if(!sandbox.AtCOS.ScenarioSelector)run('js/scenario-selector.js');
 if(!sandbox.AtCOS.Engine){sandbox.AtCOS.Store={save:()=>true,validate:()=>true};run('js/engine.js');}
 const E=sandbox.AtCOS.Engine;
 const old=JSON.parse(JSON.stringify(E.get()));
 const caseId='a03-recollida-cafeteria';
 old.scenarioIds=[caseId];
 old.cases=[{id:caseId,revealed:true,read:true,complete:false,step:1,messages:[{role:'student',text:'Respuesta anterior conservada',at:'09:05'}],draft:'',actions:[],note:'',flags:{}}];
 old.bankPacks=old.bankPacks.filter(x=>!x.id.startsWith('coleccion-c-'));
 old.finalized=false;
 const restored=E.restore(old);
 assert.deepEqual(Array.from(restored.scenarioIds),[caseId]);
 assert.equal(restored.cases.length,1);
 assert.equal(restored.cases[0].messages[0].text,'Respuesta anterior conservada');
});
