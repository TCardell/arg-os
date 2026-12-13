/* AtC/OS · Regression + pedagogical quality checks for collection B. */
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
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
for(const path of scripts.filter(p=>p.startsWith('data/')))run(path);
const D=sandbox.AtCOS.Data;
const cases=D.cases.filter(c=>c.pack.startsWith('coleccion-b-'));
const lookup=new Map(D.cases.map(c=>[c.id,c]));
const channels=['email','messages','phone','social'];
const packs=['coleccion-b-asesoramiento','coleccion-b-control','coleccion-b-experiencias'];
const clientIds=new Set(['neus','berta','guillem','rosa','biel','salma','xisca','nil','gemma','adil','elia','bernatB']);

test('Collection B adds thirty cases with no changes to original pilots or collection A',()=>{
 assert.equal(D.cases.length,100);
 assert.equal(D.cases.filter(c=>c.pack==='pilot').length,5);
 assert.equal(D.cases.filter(c=>c.pack.startsWith('coleccion-a-')).length,30);
 assert.equal(cases.length,30);
 assert.equal(D.packs.length,11);
 assert.deepEqual(Array.from(D.audit()),[]);
 assert.equal(new Set(D.cases.map(c=>c.id)).size,100);
 for(const p of packs)assert.equal(cases.filter(c=>c.pack===p).length,10,p);
 for(const id of ['email01','messages01','phone01','phone02','social01','a01-cartells-acabat','a21-unitats-no-conformes'])assert.ok(lookup.has(id),id);
});

test('Technical coverage: four channels, difficulties and broader RA1 experience',()=>{
 assert.deepEqual(Object.fromEntries(channels.map(ch=>[ch,cases.filter(c=>c.channel===ch).length])),{email:8,messages:7,phone:8,social:7});
 assert.equal(cases.reduce((n,c)=>n+c.steps.length,0),54);
 for(const d of [1,2,3])assert.ok(cases.some(c=>c.difficulty===d));
 assert.ok(cases.filter(c=>c.ra==='RA1').length>=6,'requires welcoming and positive scenarios');
 assert.ok(cases.filter(c=>c.difficulty===1).length>=6,'requires beginner cases');
 assert.ok(cases.some(c=>c.id==='b11-agraiment-clienta'),'positive phone');
 assert.ok(cases.some(c=>c.id==='b20-ressenya-positiva'),'positive public response');
 assert.ok(cases.some(c=>c.id==='b22-repartiment-postals'),'quantitative reasoning');
 assert.ok(cases.some(c=>c.id==='b17-prova-accessibilitat'),'legibility test');
});

test('Bilingual completeness of dialogue, objective, and action hints',()=>{
 const validActions=new Set(['consultOrder','consultFile','consultProduction','viewClient','catalog','logIncident','openPrivate']);
 for(const c of cases){
  assert.match(c.id,/^b(?:0[1-9]|[12][0-9]|30)-[a-z0-9-]+$/,c.id);
  for(const key of ['title','objective'])for(const lang of ['es','ca'])assert.ok(c[key]?.[lang]?.length>=15,c.id+' '+key+' '+lang);
  assert.ok(c.tags.length>=2,c.id);
  assert.ok(Array.isArray(c.evidence),c.id);
  assert.ok(c.evidence.every(x=>validActions.has(x)),c.id);
  if(c.channel==='email')assert.ok(c.subject?.es?.length&&c.subject?.ca?.length,c.id);
  for(const [i,s] of c.steps.entries())for(const lang of ['es','ca']){
   assert.ok(s.incoming?.[lang]?.length>=50,c.id+' message '+i+' '+lang);
   assert.ok(s.prompt?.[lang]?.length>=25,c.id+' question '+i+' '+lang);
  }
  assert.ok(c.steps.length>=1&&c.steps.length<=3,c.id);
 }
});

test('Twelve independent fictional dossiers and internally readable evidence',()=>{
 const clients=Object.keys(D.clients).filter(id=>clientIds.has(id));
 const orders=Object.entries(D.orders).filter(([id])=>/^B-42\d{2}$/.test(id));
 const docs=D.receivedFiles.filter(f=>f.id.startsWith('received-B-'));
 assert.equal(clients.length,12);
 assert.equal(orders.length,12);
 assert.equal(docs.length,12);
 assert.equal(new Set(docs.map(x=>x.orderId)).size,12);
 for(const [id,order] of orders){
  assert.ok(clientIds.has(order.client),id);
  const doc=docs.find(f=>f.orderId===id);
  assert.ok(doc,id);
  assert.equal(doc.clientId,order.client,id);
  assert.equal(doc.name,order.file,id);
  for(const lang of ['es','ca']){
   assert.ok(doc.content[lang].includes(id),id+' doc '+lang);
   assert.ok(doc.content[lang].length>500,id+' detail '+lang);
   for(const key of ['title','spec','status','due','fileInfo','production'])assert.ok(order[key]?.[lang]?.length>16,id+' '+key+' '+lang);
  }
 }
 for(const c of cases)assert.equal(D.orders[c.order]?.client,c.client,c.id);
});

test('Artwork is safe, physically present and belongs to a topic',()=>{
 for(const c of cases.filter(c=>c.channel==='social')){
  assert.match(c.post,/^post-[a-z0-9-]+\.svg$/);
  assert.ok(fs.existsSync(new URL('assets/'+c.post,root)),c.id+' '+c.post);
 }
 assert.ok(new Set(cases.filter(c=>c.channel==='social').map(c=>c.post)).size>=3);
 assert.match(read('js/views.js'),/postAsset\(d\.post\)/);
 assert.ok(D.catalog.length>=10,'internal technical guidance exists');
});

test('Studio-quality consistency checks and numerical task are substantive',()=>{
 const distribution=cases.find(x=>x.id==='b22-repartiment-postals');
 assert.ok(distribution);
 assert.match(distribution.steps[0].incoming.es,/150/);
 assert.match(distribution.steps[0].incoming.es,/110/);
 assert.match(distribution.steps[0].incoming.es,/70/);
 assert.notEqual(150+110+70,300);
 assert.ok(D.orders['B-4206'].fileInfo.es.includes('Bons festes'));
 assert.ok(cases.find(x=>x.id==='b14-destinacio-qr').steps[0].incoming.ca.includes('enllaç'));
 assert.equal(D.orders['B-4208'].client,'nil');
 assert.equal(D.orders['B-4212'].client,'bernatB');
});

test('Saga B follows complete dependency closure and optional private continuation',()=>{
 const first=lookup.get('b28-saga-guia-accessible'),second=lookup.get('b29-saga-prova-lectors'),third=lookup.get('b30-saga-comunicacio-publica');
 assert.ok(first&&second&&third);
 assert.equal(first.arrival,0);
 assert.equal(second.arrival,first.id);
 assert.equal(third.arrival,second.id);
 assert.deepEqual([first.channel,second.channel,third.channel],['email','phone','social']);
 assert.deepEqual([first.order,second.order,third.order],['B-4212','B-4212','B-4212']);
 assert.deepEqual([first.client,second.client,third.client],['bernatB','bernatB','bernatB']);
 assert.equal(third.steps[1].requiresFlag,'openPrivate');
});

test('Seeded sessions select 12 cases with all prerequisites and useful diversity',()=>{
 run('js/scenario-selector.js');
 const pick=sandbox.AtCOS.ScenarioSelector.choose;
 const seen=new Set(),signatures=new Set();
 for(let seed=1;seed<=700;seed++){
  const chosen=Array.from(pick(D.cases,{limit:12,seed}));
  assert.equal(chosen.length,12,'seed '+seed);
  assert.equal(new Set(chosen).size,12,'duplicate '+seed);
  assert.equal(new Set(chosen.map(id=>lookup.get(id)?.channel)).size,4,'channel '+seed);
  assert.ok(chosen.some(id=>lookup.get(id).arrival===0),'starter '+seed);
  for(const id of chosen){
   const c=lookup.get(id);
   assert.ok(c,'unknown '+id);
   if(typeof c.arrival==='string')assert.ok(chosen.includes(c.arrival),'orphan '+id+' seed '+seed);
   seen.add(id);
  }
  signatures.add(chosen.join(','));
 }
 assert.ok(signatures.size>100,'journals insufficiently variable');
 assert.ok(cases.every(c=>seen.has(c.id)),'unseen B cases: '+cases.filter(c=>!seen.has(c.id)).map(c=>c.id).join(', '));
});

test('Fresh VFS shows relevant cases only; saved pilot sessions are not expanded',()=>{
 if(!sandbox.AtCOS.ScenarioSelector)run('js/scenario-selector.js');
 sandbox.AtCOS.Store={save:()=>true,validate:()=>true};
 run('js/engine.js');run('js/vfs.js');
 const E=sandbox.AtCOS.Engine,V=sandbox.AtCOS.VFS;
 const session=E.create({student:'Alumna de control',company:'Taller fictici',lang:'ca',theme:'multi',mode:'dark'});
 V.init();
 const expected=new Set(session.cases.filter(c=>c.revealed).map(c=>E.caseData(c.id)?.order).filter(Boolean));
 const docs=V.list(V.RECEIVED);
 assert.ok(docs.length>0&&docs.length<27);
 assert.equal(docs.length,expected.size);
 assert.ok(docs.every(doc=>expected.has(doc.orderId)));
 assert.ok(docs.every(doc=>V.fileContent(doc).includes(doc.orderId)));
 V.init();assert.equal(V.list(V.RECEIVED).length,docs.length);
 const old={...session,scenarioIds:['email01'],cases:[{id:'email01',messages:[{role:'student',text:'Respuesta previa intacta',at:'09:06'}],actions:[],step:1,draft:'',complete:false,revealed:true}],bankPacks:[{id:'pilot',version:4}],vfs:session.vfs};
 const restored=E.restore(old);
 assert.deepEqual(Array.from(restored.scenarioIds),['email01']);
 assert.equal(restored.cases.length,1);
 assert.equal(restored.cases[0].messages[0].text,'Respuesta previa intacta');
});
