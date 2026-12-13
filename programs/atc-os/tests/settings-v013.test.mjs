/* AtC/OS v0.13.0 · Selection, preferences, existing saves, interface and PDF stress. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=file=>fs.readFileSync(new URL(file,root),'utf8');
const values=new Map();
const localStorage={getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>{values.set(k,String(v))},removeItem:k=>values.delete(k)};
const dom={querySelectorAll:()=>[],createElement:tag=>tag==='canvas'?{getContext:()=>({measureText:value=>({width:String(value).length*4.8})})}:{}};
const fakeUrl={createObjectURL:()=> 'blob:atcos-test',revokeObjectURL:()=>{}};
const window={};
const env={window,localStorage,console,Date,Math,Blob,TextEncoder,URL:fakeUrl,document:dom};
env.AtCOS=window.AtCOS={};
const run=path=>vm.runInNewContext(read(path),env,{filename:path});
const html=read('index.html');
const paths=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
for(const path of paths.filter(p=>p.startsWith('data/')))run(path);
for(const path of ['js/preferences.js','js/state.js','js/scenario-selector.js','js/engine.js','js/vfs.js','js/pdf.js'])run(path);
const {Data:D,Preferences:P,Engine:E,ScenarioSelector:Selector,Store:S,VFS:F,PDF}=env.AtCOS;
const create=()=>E.create({student:'Alumna de prueba',company:'Gráfica Norte',lang:'es',theme:'multi',mode:'dark'});
const byId=new Map(D.cases.map(c=>[c.id,c]));
test('100-case bank is preserved, new options default to the old normal experience',()=>{
 assert.equal(D.cases.length,100);
 assert.equal(P.get().duration,12);
 assert.equal(P.get().challenge,'balanced');
 assert.equal(P.get().topic,'all');
 assert.equal(P.get().sounds,'off');
 assert.equal(P.get().sortCases,'arrival');
 const s=create();
 assert.equal(s.cases.length,12);
 assert.equal(s.dayOptions.duration,12);
 assert.equal(s.wallpaper,'aurora');
 assert.equal(s.version,2);
});
test('preferences are validated, persistent, and independent from the current session',()=>{
 const original=JSON.stringify(E.get().cases);
 let x=P.save({duration:'100',challenge:'hard',topic:'RA4',wallpaper:'cmyk',sounds:'soft',density:'compact',unknown:'ignored'});
 assert.equal(x.ok,true);
 assert.equal(P.get().duration,100);
 assert.equal(P.get().wallpaper,'cmyk');
 assert.equal(Object.keys(P.get()).length,11);
 assert.equal(JSON.stringify(E.get().cases),original,'settings must never reallocate an existing session');
 x=P.save({duration:2,challenge:'broken',topic:'RA7',wallpaper:'javascript:bad'});
 assert.equal(P.get().duration,100,'invalid values cannot overwrite validated options');
 assert.equal(P.get().topic,'RA4');
 assert.equal(P.get().challenge,'hard');
 assert.equal(P.get().wallpaper,'cmyk');
});
test('100-case extra-long mode allocates every unique case and preserves all prerequisites',()=>{
 const s=create();
 assert.equal(s.cases.length,100);
 assert.equal(s.dayOptions.duration,100);
 assert.equal(s.dayOptions.challenge,'hard');
 assert.equal(s.dayOptions.topic,'RA4');
 assert.equal(new Set(s.cases.map(c=>c.id)).size,100);
 assert.equal(s.scenarioIds.length,100);
 assert.equal(new Set(s.cases.map(c=>byId.get(c.id).channel)).size,4);
 assert.ok(s.cases.filter(c=>c.revealed).length>=85);
 const selected=new Set(s.scenarioIds);
 for(const id of s.scenarioIds){
  const c=byId.get(id);
  assert.ok(c,id);
  if(typeof c.arrival==='string')assert.ok(selected.has(c.arrival),'orphan '+id);
  if(typeof c.arrival==='string')assert.equal(E.caseState(id).revealed,false,'follow-up not yet available');
 }
 assert.ok(S.status());
 // 100 cases do not force-load hundreds of unrelated document copies.
 F.init();
 const received=F.list(F.RECEIVED);
 assert.ok(received.length<=D.receivedFiles.length);
 assert.ok(received.length>20);
 F.init();assert.equal(F.list(F.RECEIVED).length,received.length);
});
test('previous-day save is not replaced when selecting different new-day options',()=>{
 const s=E.get();
 const first=s.cases[0];
 first.messages.push({role:'student',text:'Respuesta conservada sin modificación',at:'09:45'});
 E.save();
 const snapshot=JSON.parse(JSON.stringify(s));
 P.save({duration:6,challenge:'gentle',topic:'RA1'});
 E.restore(snapshot);
 assert.equal(E.get().cases.length,100);
 assert.equal(E.get().cases[0].messages.at(-1).text,'Respuesta conservada sin modificación');
 assert.equal(E.get().dayOptions.duration,100);
 assert.equal(E.get().wallpaper,'cmyk');
});
test('short, medium and ordinary days obey quotas and preserve saga chains',()=>{
 for(const size of [6,9,12]){
  P.save({duration:size});
  const day=create();
  assert.equal(day.cases.length,size);
  assert.equal(day.dayOptions.duration,size);
  let seeds=new Set();
  for(let seed=1;seed<=250;seed++){
   const ids=Array.from(Selector.choose(D.cases,{limit:size,seed,topic:'RA4',challenge:'gentle'}));
   assert.equal(ids.length,size,'size '+size+' seed '+seed);
   assert.equal(new Set(ids).size,size);
   assert.equal(new Set(ids.map(id=>byId.get(id).channel)).size,4,'missing channel for '+size);
   for(const id of ids){const c=byId.get(id);if(typeof c.arrival==='string')assert.ok(ids.includes(c.arrival),id)}
   seeds.add(ids.join('/'));
  }
  assert.ok(seeds.size>100,'not varied '+size);
 }
});
test('saving settings updates visuals, but next-day controls never mutate an existing day',()=>{
 const calls={appearance:0,sync:0,toasts:[]};
 env.AtCOS.App={applyAppearance:()=>calls.appearance++,toast:t=>calls.toasts.push(t)};
 env.AtCOS.Desktop={sync:()=>calls.sync++};
 env.AtCOS.Icons={svg:()=>'<svg></svg>'};
 env.AtCOS.Views={escape:s=>String(s??'').replaceAll('&','&amp;').replaceAll('"','&quot;')};
 run('js/settings-app.js');
 const panel=env.AtCOS.SettingsApp.render();
 for(const key of Object.keys(P.defaults))assert.ok(panel.includes('data-os-pref="'+key+'"'),key);
 assert.match(panel,/value="100"/);
 assert.match(panel,/TODA|TODOS|TOTS/);
 const saved=E.get(),initialCases=saved.cases.length;
 dom.querySelectorAll=sel=>sel==='[data-os-setting]'?[
  {dataset:{osSetting:'company'},value:'Nueva Imprenta'},
  {dataset:{osSetting:'lang'},value:'ca'}
 ]:[
  {dataset:{osPref:'duration'},value:'100'},
  {dataset:{osPref:'wallpaper'},value:'riso'},
  {dataset:{osPref:'density'},value:'spacious'},
  {dataset:{osPref:'notifications'},value:'silent'},
  {dataset:{osPref:'sortCases'},value:'client'}
 ];
 env.AtCOS.SettingsApp.save();
 assert.equal(saved.company,'Nueva Imprenta');
 assert.equal(saved.lang,'ca');
 assert.equal(saved.wallpaper,'riso');
 assert.equal(saved.cases.length,initialCases);
 assert.equal(P.get().duration,100);
 assert.equal(P.get().sortCases,'client');
 assert.equal(calls.appearance,1);
 assert.equal(calls.sync,1);
 env.AtCOS.SettingsApp.reset();
 assert.equal(P.get().duration,12);
 assert.equal(saved.cases.length,initialCases);
 assert.equal(saved.wallpaper,'aurora');
 assert.equal(calls.appearance,2);
});
test('new display options can render a 100-case dashboard and channel recap',()=>{
 env.AtCOS.Icons={svg:()=>'<svg></svg>',app:()=>'<svg></svg>'};
 env.AtCOS.FileApp={render:()=>''};
 env.AtCOS.TasksApp={render:()=>''};
 run('js/views.js');
 // Render settings after Views so SettingsApp keeps a safe escaping interface.
 env.AtCOS.PDF.prepare=()=>({url:'blob:atcos-test',name:'Informe.pdf'});
 P.save({duration:100,sortCases:'arrival',challenge:'balanced',topic:'all'});
 E.create({student:'Alumna',company:'Taller Gràfic',lang:'ca',theme:'multi',mode:'dark'});
 F.init();
 let ui=env.AtCOS.Views.windowContent('dashboard');
 assert.match(ui,/data-dashboard-expand/,'very long dashboard must offer expansion');
 assert.ok((ui.match(/data-case="/g)||[]).length<=20,'initial list should stay small');
 env.AtCOS.Views.toggleDashboardExpanded();
 ui=env.AtCOS.Views.windowContent('dashboard');
 assert.ok((ui.match(/data-case="/g)||[]).length>=80,'expanded list must expose all active cases');
 const report=env.AtCOS.Views.windowContent('report');
 assert.match(report,/report-recap/);
 assert.match(report,/report-channel-recap/);
 assert.match(report,/100/);
});
test('PDF generator produces a valid non-empty multi-page document for 100 cases',async()=>{
 const state=E.get();
 const pdf=PDF.build(state);
 assert.ok(pdf.size>15000,'PDF too small for 100 cases');
 const output=await pdf.text();
 assert.ok(output.startsWith('%PDF-1.4'),'not a PDF');
 assert.ok(output.includes('/Count '),'missing page count');
 assert.ok((output.match(/\/Type \/Page \/Parent/g)||[]).length>10,'long report should have many pages');
 assert.ok(output.includes('%%EOF'),'PDF is not terminated');
});
test('sound is opt-in and does not play in browsers without WebAudio',()=>{
 P.save({sounds:'off'});
 assert.equal(P.sound('send'),false);
 P.save({sounds:'soft'});
 assert.equal(P.sound('send'),false);
 P.save({sounds:'off'});
});
test('all scripts parse, CSS is limited to explicit opt-in settings, and UI remains bilingual',()=>{
 const newFiles=['js/preferences.js','js/settings-app.js','js/scenario-selector.js','js/engine.js','js/views.js','js/app.js'];
 for(const file of newFiles)assert.doesNotThrow(()=>new vm.Script(read(file),{filename:file}),file);
 const css=read('css/preferences-v013.css');
 for(const key of ['data-wallpaper','data-ui-size','data-density','data-taskbar-align','data-notifications','data-highlight-new'])assert.ok(css.includes(key),key);
 assert.ok(html.includes('js/preferences.js'));
 assert.ok(html.includes('css/preferences-v013.css'));
 assert.match(read('js/app.js'),/data-os-settings-reset/);
 assert.match(read('js/app.js'),/data-dashboard-expand/);
 assert.match(read('js/settings-app.js'),/Corta · 6 casos/);
 assert.match(read('js/settings-app.js'),/Extra larga · TODOS los 100 casos/);
 assert.match(read('js/settings-app.js'),/Extra llarga · TOTS els 100 casos/);
});