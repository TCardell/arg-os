/* Content and playability contract for collection A (30 new bilingual scenarios). */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=file=>fs.readFileSync(new URL(file,root),'utf8');
const sandbox={window:{},console,Date,Math};
sandbox.AtCOS=sandbox.window.AtCOS={};
const load=path=>vm.runInNewContext(read(path),sandbox,{filename:path});
const html=read('index.html');
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
for(const path of scripts.filter(p=>p.startsWith('data/')))load(path);
const D=sandbox.AtCOS.Data;
const collection=D.cases.filter(c=>c.pack.startsWith('coleccion-a-'));
const primaryOrders=Object.entries(D.orders).filter(([id])=>id.startsWith('A-'));
const newClients=Object.entries(D.clients).filter(([id])=>['lia','andreu','mar','nora','eric','aina','ot','vera','joan','iris','pau','mai'].includes(id));
const channels=['email','messages','phone','social'];

test('65 coherent cases, including 5 unchanged pilot and both collections',()=>{
 assert.equal(D.cases.length,100);
 assert.equal(D.cases.filter(c=>c.pack==='pilot').length,5);
 assert.equal(collection.length,30);
 assert.equal(D.packs.length,11);
 assert.deepEqual(Array.from(D.audit()),[]);
 assert.equal(new Set(D.cases.map(c=>c.id)).size,100);
 assert.equal(new Set(collection.map(c=>c.id)).size,30);
 for(const id of ['email01','messages01','phone01','phone02','social01'])assert.ok(D.cases.some(c=>c.id===id));
});

test('Thirty cases balanced among four existing channels, levels and results',()=>{
 const expected={email:8,messages:7,phone:8,social:7};
 for(const channel of channels)assert.equal(collection.filter(c=>c.channel===channel).length,expected[channel],channel);
 const levels=new Set(collection.map(c=>c.difficulty));
 assert.deepEqual([...levels].sort(),[1,2,3]);
 assert.ok(collection.every(c=>/^RA[1-4]$/.test(c.ra)));
 assert.ok(collection.every(c=>c.tags.length>=2));
 assert.ok(collection.every(c=>c.id.match(/^a(?:0[1-9]|[12][0-9]|30)-/)));
 assert.equal(collection.reduce((sum,c)=>sum+c.steps.length,0),55);
});

test('Bilingual editorial content is substantial, including every prompt and header',()=>{
 for(const item of collection){
  for(const key of ['ca','es'])assert.ok(item.title[key]?.length>=12,item.id+' title '+key);
  if(item.channel==='email')assert.ok(item.subject?.es?.length&&item.subject?.ca?.length,item.id+' subject');
  for(const [i,s] of item.steps.entries())for(const lang of ['ca','es']){
   assert.ok(s.incoming[lang]?.length>=55,item.id+' incoming '+i+' '+lang);
   assert.ok(s.prompt[lang]?.length>=30,item.id+' prompt '+i+' '+lang);
  }
  assert.ok(item.steps.length>=1&&item.steps.length<=3,item.id);
  if(item.channel==='social'){assert.match(item.post,/^post-[a-z0-9-]+\.svg$/);assert.ok(fs.existsSync(new URL('assets/'+item.post,root)),item.post)}
 }
});

test('Shared world: exactly 12 new customers, 12 orders and 12 real VFS evidence entries',()=>{
 assert.equal(newClients.length,12);
 assert.equal(primaryOrders.length,12);
 const newDocs=D.receivedFiles.filter(f=>f.id.startsWith('received-A-'));
 assert.equal(newDocs.length,12);
 assert.equal(new Set(newDocs.map(f=>f.orderId)).size,12);
 for(const [id,order] of primaryOrders){
  assert.ok(D.clients[order.client],id);
  const doc=newDocs.find(f=>f.orderId===id);
  assert.ok(doc,id);
  assert.equal(doc.clientId,order.client,id);
  assert.equal(doc.name,order.file,id);
  for(const lang of ['ca','es']){
   assert.ok(doc.content[lang].includes(id),id+' doc '+lang);
   for(const key of ['title','spec','status','due','fileInfo','production'])assert.ok(order[key]?.[lang]?.length>16,id+' '+key+' '+lang);
  }
 }
 for(const item of collection){
  assert.ok(D.clients[item.client],item.id);
  assert.equal(D.orders[item.order]?.client,item.client,item.id);
 }
});

test('Editorial review: correct customer/company attribution and varied social visuals',()=>{
 const complain=collection.find(c=>c.id==='a21-unitats-no-conformes');
 assert.ok(complain.steps[0].incoming.es.includes('para Taller Tramunt'));
 assert.ok(!complain.steps[0].incoming.es.includes('al Taller Tramunt'));
 assert.ok(new Set(collection.filter(c=>c.channel==='social').map(c=>c.post)).size>=4);
 assert.match(read('js/views.js'),/postAsset\(d\.post\)/);
});

test('Multichannel saga has complete prerequisite chain and identical case file',()=>{
 const first=collection.find(c=>c.id==='a28-saga-ampliacio');
 const second=collection.find(c=>c.id==='a29-saga-telefon');
 const third=collection.find(c=>c.id==='a30-saga-xarxes');
 assert.ok(first&&second&&third);
 assert.equal(first.arrival,0);
 assert.equal(second.arrival,first.id);
 assert.equal(third.arrival,second.id);
 assert.deepEqual([first.channel,second.channel,third.channel],['email','phone','social']);
 assert.deepEqual([first.client,second.client,third.client],['mai','mai','mai']);
 assert.deepEqual([first.order,second.order,third.order],['A-4112','A-4112','A-4112']);
 assert.equal(third.steps[1].requiresFlag,'openPrivate');
 assert.equal(collection.find(c=>c.id==='a24-queixa-publica-transport').steps[1].requiresFlag,'openPrivate');
});

test('Deterministic 12-case sessions start immediately, balance four channels and never orphan dependents',()=>{
 load('js/scenario-selector.js');
 const pick=sandbox.AtCOS.ScenarioSelector.choose;
 const byId=new Map(D.cases.map(c=>[c.id,c]));
 const signatures=new Set();
 for(let seed=1;seed<=160;seed++){
  const p=Array.from(pick(D.cases,{limit:12,seed}));
  assert.equal(p.length,12,'seed '+seed);
  assert.equal(new Set(p).size,12,'duplicate seed '+seed);
  assert.equal(new Set(p.map(id=>byId.get(id).channel)).size,4,'channel seed '+seed);
  assert.ok(p.some(id=>byId.get(id).arrival===0),'no starter seed '+seed);
  for(const id of p){
   const c=byId.get(id);
   if(typeof c.arrival==='string')assert.ok(p.includes(c.arrival),'orphan '+id+' seed '+seed);
  }
  signatures.add(p.join(','));
 }
 assert.ok(signatures.size>=20,'insufficient day-to-day variety');
});

test('VFS receives only documents for active cases, and never recreates deleted originals',()=>{
 if(!sandbox.AtCOS.ScenarioSelector)load('js/scenario-selector.js');
 sandbox.AtCOS.Store={save:()=>true,validate:()=>true};
 load('js/engine.js');load('js/vfs.js');
 const E=sandbox.AtCOS.Engine,V=sandbox.AtCOS.VFS;
 const session=E.create({student:'Alumna de prueba',company:'Empresa ficticia',lang:'es',theme:'multi',mode:'dark'});
 V.init();
 const expected=new Set(session.cases.filter(c=>c.revealed).map(c=>E.caseData(c.id)?.order).filter(Boolean));
 const docs=V.list(V.RECEIVED);
 assert.ok(docs.length>0&&docs.length<27);
 assert.equal(docs.length,expected.size);
 assert.ok(docs.every(d=>expected.has(d.orderId)));
 assert.equal(session.vfs.receivedSeedVersion,2);
 const doc=docs[0];assert.ok(V.fileContent(doc).includes(doc.orderId));
 V.init();assert.equal(V.list(V.RECEIVED).length,docs.length,'duplicate after second init');
 session.vfs.nodes=session.vfs.nodes.filter(n=>n.id!==doc.id);
 V.init();
 assert.equal(V.receivedForOrder(doc.orderId),null,'previous deletion should remain deleted');
});
