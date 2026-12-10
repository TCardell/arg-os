/* AtC/OS · Regression: readable daily workload and report → shutdown flow. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');
const env={window:{},console,Date,Math};
env.AtCOS=env.window.AtCOS={};
const run=path=>runInNewContext(read(path),env,{filename:path});
const html=read('index.html');
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
for(const path of scripts.filter(p=>p.startsWith('data/')))run(path);
run('js/scenario-selector.js');
env.AtCOS.Store={get:()=>null,save:()=>true,clear:()=>{},validate:()=>true,status:()=>true};
env.AtCOS.Icons={svg:()=>'<svg aria-hidden="true"></svg>',colors:{}};
env.AtCOS.VFS={receivedForOrder:()=>null};
env.AtCOS.PDF={prepare:()=>({url:'blob:fake-report',name:'ATCOS_Test.pdf'})};
env.AtCOS.TasksApp={render:()=>''};
env.AtCOS.SettingsApp={render:()=>''};
env.AtCOS.Desktop={sync:()=>{}};
run('js/engine.js');
run('js/views.js');
const E=env.AtCOS.Engine,V=env.AtCOS.Views,byId=new Map(env.AtCOS.Data.cases.map(c=>[c.id,c]));

test('the 65-case catalogue produces 12 assigned cases with >=10 initially active',()=>{
 const sel=env.AtCOS.ScenarioSelector;
 for(let seed=1;seed<=700;seed++){
  const picked=Array.from(sel.choose(env.AtCOS.Data.cases,{limit:12,seed}));
  assert.equal(picked.length,12,'seed '+seed);
  assert.equal(new Set(picked).size,12,'duplicates seed '+seed);
  assert.ok(picked.filter(id=>byId.get(id).arrival===0).length>=10,'too few active seed '+seed);
  assert.equal(new Set(picked.map(id=>byId.get(id).channel)).size,4,'missing channel seed '+seed);
  for(const id of picked){
   const dep=byId.get(id).arrival;
   if(typeof dep==='string')assert.ok(picked.includes(dep),'missing prerequisite '+dep+' seed '+seed);
  }
 }
});

test('dashboard renders EVERY active case instead of showing only five',()=>{
 E.create({student:'Alumna de prueba',company:'Taller ficticio',lang:'es',theme:'multi',mode:'dark'});
 const s=E.get(),counts=E.counts(),markup=V.windowContent('dashboard');
 assert.equal(counts.total,12);
 assert.ok(counts.open>=10,'expected at least ten initial cases');
 assert.equal(counts.hidden+counts.open,12);
 const rendered=(markup.match(/data-case="/g)||[]).length;
 assert.equal(rendered,counts.open,'the full initial inbox must be visible from the dashboard');
 assert.match(markup,/Casos asignados/);
 assert.match(markup,/Llegarán después/);
 assert.doesNotMatch(read('js/views.js'),/visibleCases\(\)\.filter\(c=>!c\.complete\)\.slice\(0,5\)/);
});

test('finishing freezes the workday and exposes the report shutdown action only after download',()=>{
 const s=E.get(),id=s.cases.find(c=>c.revealed&&!c.complete).id;
 E.draft(id,'Borrador por conservar');
 E.finish();
 assert.equal(s.finalized,true);
 assert.equal(s.reportDownloadRequested,false);
 assert.ok(s.endedAt);
 E.finish();assert.equal(s.events.filter(e=>e.type==='finish').length,1,'finish should be idempotent');
 E.draft(id,'Cambio prohibido');
 E.note(id,'Nota tardía');
 assert.equal(E.caseState(id).draft,'Borrador por conservar');
 assert.equal(E.caseState(id).note,'');
 const first=V.windowContent('report');
 assert.match(first,/pdfDownloadLink/);
 assert.match(first,/data-close-finished hidden/);
 assert.match(first,/Descarga el informe PDF/);
 assert.doesNotMatch(first,/data-unfinish/);
 assert.doesNotMatch(first,/data-view="dashboard"/);
 s.reportDownloadRequested=true;E.save();
 const ready=V.windowContent('report');
 assert.match(ready,/data-close-finished/);
 assert.doesNotMatch(ready,/data-close-finished hidden/);
 assert.match(ready,/Apagar y volver al inicio/);
});

test('restoring an older day preserves its original allocation and responses',()=>{
 const old=JSON.parse(JSON.stringify(E.get()));
 old.scenarioIds=['email01'];
 old.cases=[{id:'email01',revealed:true,read:true,complete:false,step:1,messages:[{role:'student',text:'Respuesta de una jornada anterior',at:'09:15'}],draft:'',actions:[],note:'',flags:{}}];
 old.finalized=false;
 delete old.reportDownloadRequested;
 E.restore(old);
 assert.equal(E.get().cases.length,1);
 assert.equal(E.get().scenarioIds.length,1);
 assert.equal(E.get().cases[0].messages[0].text,'Respuesta de una jornada anterior');
 assert.equal(E.get().reportDownloadRequested,false);
});

test('shutdown implementation requires explicit confirmation after the PDF is requested',()=>{
 const app=read('js/app.js');
 for(const path of ['js/engine.js','js/views.js','js/app.js','js/scenario-selector.js'])
  assert.doesNotThrow(()=>new Script(read(path),{filename:path}),path);
 assert.match(app,/if\(el\.id==='pdfDownloadLink'\)/);
 assert.match(app,/s\.reportDownloadRequested=true;E\.save\(\)/);
 assert.match(app,/if\(!s\?\.finalized\|\|!s\.reportDownloadRequested\)return/);
 assert.match(app,/S\.clear\(\);location\.reload\(\)/);
 assert.match(app,/OS\.start\(\);\$\('powerMenu'\)\.hidden=true;OS\.open\('report'\)/);
 assert.match(app,/if\(el\.hasAttribute\('data-finish'\)\)\{shutdown\(\);return\}/);
 assert.match(app,/if\(s\.finalized\)\{OS\.open\('report'\)/);
 assert.match(read('css/app.css'),/\.report-close-panel \[hidden\]/);
});
