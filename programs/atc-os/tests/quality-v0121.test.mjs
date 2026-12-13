/* AtC/OS · Regression of balanced workdays, scoped search and storage warnings. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=file=>fs.readFileSync(new URL(file,root),'utf8');
const env={window:{addEventListener(){}},console,Date,Math};
env.AtCOS=env.window.AtCOS={};
const run=path=>vm.runInNewContext(read(path),env,{filename:path});
const html=read('index.html');
const files=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
for(const path of files.filter(x=>x.startsWith('data/')))run(path);
run('js/scenario-selector.js');
env.AtCOS.Store={save:()=>true,validate:()=>true,status:()=>true};
run('js/engine.js');
const D=env.AtCOS.Data,E=env.AtCOS.Engine,choose=env.AtCOS.ScenarioSelector.choose;
const lookup=new Map(D.cases.map(c=>[c.id,c]));

test('balanced workdays: four curricular RAs, channels and beginner/advanced difficulty',()=>{
 assert.equal(D.cases.length,100);
 let uniqueSignatures=new Set();
 const seen=new Set();
 for(let seed=1;seed<=800;seed++){
  const ids=Array.from(choose(D.cases,{limit:12,seed}));
  const cs=ids.map(id=>lookup.get(id));
  assert.equal(cs.length,12,'seed '+seed);
  assert.equal(new Set(ids).size,12,'duplicates '+seed);
  assert.equal(new Set(cs.map(c=>c.ra)).size,4,'missing learning outcome '+seed);
  assert.equal(new Set(cs.map(c=>c.channel)).size,4,'missing channel '+seed);
  assert.ok(cs.some(c=>c.difficulty===1),'no introductory case '+seed);
  assert.ok(cs.some(c=>c.difficulty===3),'no advanced case '+seed);
  assert.ok(cs.filter(c=>c.arrival===0).length>=10,'too many hidden cases '+seed);
  assert.ok(new Set(cs.map(c=>c.client)).size>=7,'too few distinct customers '+seed);
  for(const c of cs){
   if(typeof c.arrival==='string')assert.ok(ids.includes(c.arrival),'orphan '+c.id+' seed '+seed);
   seen.add(c.id);
  }
  uniqueSignatures.add(ids.join(','));
 }
 assert.ok(uniqueSignatures.size>200,'little variation among days');
 assert.ok(D.cases.every(c=>seen.has(c.id)),'unseen: '+D.cases.filter(c=>!seen.has(c.id)).map(c=>c.id).join(', '));
});

const elements=new Map([
 ['startSearch',{value:'',hidden:false}],
 ['startResults',{hidden:true,innerHTML:''}],
 ['startMenu',{hidden:true}],
 ['taskStart',{classList:{remove(){},add(){}}}],
 ['notificationPanel',{hidden:true}],
 ['notificationDot',{hidden:true}],
 ['notificationItems',{innerHTML:''}]
]);
env.document={getElementById:id=>elements.get(id)||null,addEventListener:()=>{}};
env.AtCOS.Icons={app:()=>'<svg></svg>',svg:()=>'<svg></svg>'};
env.AtCOS.Views={escape:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')};
run('js/desktop.js');
E.create({student:'Alumna',company:'Gráfica',lang:'es',theme:'multi',mode:'dark'});
const OS=env.AtCOS.Desktop;

test('desktop search only offers customer and order data for the current session',()=>{
 const active=E.visibleCases().map(s=>E.caseData(s.id));
 const assignedClients=new Set(active.map(c=>c.client));
 const assignedOrders=new Set(active.map(c=>c.order).filter(Boolean));
 const included=active.find(c=>c.order&&D.clients[c.client]);
 const unseenId=Object.keys(D.clients).find(id=>!assignedClients.has(id));
 const unseenOrder=Object.keys(D.orders).find(id=>!assignedOrders.has(id));
 assert.ok(included&&unseenId&&unseenOrder);
 elements.get('startSearch').value=D.clients[included.client].email;
 OS.updateSearch();
 assert.ok(elements.get('startResults').innerHTML.includes(D.clients[included.client].name),'assigned customer must be searchable');
 elements.get('startSearch').value=D.clients[unseenId].email;
 OS.updateSearch();
 assert.doesNotMatch(elements.get('startResults').innerHTML,/data-os-case=/,'unassigned customer visible');
 elements.get('startSearch').value=unseenOrder;
 OS.updateSearch();
 assert.doesNotMatch(elements.get('startResults').innerHTML,/data-os-case=/,'unassigned order visible');
 elements.get('startSearch').value=included.order;
 OS.updateSearch();
 assert.match(elements.get('startResults').innerHTML,/data-os-case=/,'active order must be searchable');
});

test('notifications from missing legacy cases do not crash the restored desktop',()=>{
 const state=E.get();
 state.events.unshift({type:'arrival',title:'Antigua gestión',caseId:'removed-pack-case',at:'09:45'});
 assert.doesNotThrow(()=>OS.toggleNotes());
 assert.match(elements.get('notificationItems').innerHTML,/Antigua gestión/);
 assert.doesNotMatch(elements.get('notificationItems').innerHTML,/undefined/);
});

test('blocked storage has a visible persistent alert and stale pilot wording is gone',()=>{
 const app=read('js/app.js'),labels=read('data/i18n.js');
 assert.match(read('index.html'),/id="storageWarning" class="storage-warning" role="alert"/);
 assert.match(app,/function updateStorageWarning\(\)/);
 assert.match(app,/!E\.get\(\)\|\|S\.status\(\)/);
 assert.match(app,/updateStorageWarning\(\);if\(!changed\)/);
 assert.match(read('css/app.css'),/\.storage-warning\[hidden\]/);
 assert.doesNotMatch(app,/El simulador no interpreta|El simulador no interpreta lo escrito/);
 assert.doesNotMatch(labels,/situaciones piloto|situacions pilot/);
 assert.doesNotMatch(app,/downloadBackup|importBackup|fileReaderBackup/,'do not silently add an import/export workflow');
});
