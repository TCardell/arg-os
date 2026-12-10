import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8'));
const apps=catalog.folders.flatMap(x=>x.items);
const read=name=>fs.readFileSync(path.join(root,name),'utf8');

test('HTML starts in Catalan and uses only local resources',()=>{
 const html=read('index.html');
 assert.match(html,/<html lang="ca">/);
 assert.match(html,/system\/host.css/);
 assert.match(html,/system\/window-manager.js/);
 assert.match(html,/system\/host.js/);
 assert.doesNotMatch(html,/<(?:script|link)[^>]+(?:src|href)="https?:/);
 assert.match(html,/id="desktopIcons"/);
 assert.match(html,/id="windowLayer"/);
 assert.match(html,/id="tasks"/);
 assert.match(html,/id="startMenu"/);
});

test('Window manager supports classic desktop interactions',()=>{
 const js=read('system/window-manager.js');
 assert.doesNotThrow(()=>new vm.Script(js));
 for(const name of ['focus','minimize','maximize','restore','close','showDesktop','renderTasks','drag'])assert.match(js,new RegExp(name+'\\s*[=(]'));
 assert.match(js,/argos\.window-layout-v1/);
});

test('Desktop offers program descriptions, execution and optional HTML download',()=>{
 const js=read('system/host.js');
 assert.doesNotThrow(()=>new vm.Script(js));
 for(const marker of ['renderDesktop','renderDetails','runApp','downloadLink','directLink','showLibrary','renderLibrary','showAbout','normalizeCatalog'])assert.ok(js.includes(marker),marker);
 assert.match(js,/noopener noreferrer/);
 assert.match(js,/argos\.language/);
 assert.match(js,/programs\.json/);
});

test('All nine single HTML applications have a real downloadable source',()=>{
 assert.equal(apps.length,10);
 assert.equal(apps.filter(x=>x.download).length,9);
 for(const app of apps){
  assert.ok(app.name?.ca&&app.name?.es&&app.description?.ca&&app.description?.es,app.id);
  assert.ok(app.glyph,app.id);
  assert.ok(fs.existsSync(path.join(root,app.entry)),app.entry);
  if(app.download){
   assert.equal(app.download,app.entry);
   assert.ok(app.download.endsWith('.html'));
   assert.ok(read(app.download).toLowerCase().includes('<html'));
  }else assert.equal(app.id,'atc-os');
 }
});

test('The simulator remains independently operable as an application',()=>{
 assert.equal(apps.find(x=>x.id==='atc-os').entry,'programs/atc-os/index.html');
 const html=read('programs/atc-os/index.html');
 assert.match(html,/data\/registry.js/);
 assert.match(html,/js\/app.js/);
});

test('No confidential verifier is provided as a public download',()=>{
 for(const item of apps)assert.doesNotMatch([item.id,item.download||'',item.entry||''].join(' '),/verificador|_PRIVAT/i);
});
