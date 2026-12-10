import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'),cat=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8'));
test('four educational folders',()=>assert.deepEqual(cat.folders.map(x=>x.id),['fpgb','fpgm','serigrafia','altres']));
test('AtC/OS is an independent app',()=>{
 const app=cat.folders.flatMap(x=>x.items).find(x=>x.id==='atc-os');assert.equal(app.entry,'programs/atc-os/index.html');
 const html=fs.readFileSync(path.join(root,app.entry),'utf8');assert.match(html,/AtC\/OS/);assert.match(html,/data\/registry.js/);
 assert.ok(fs.existsSync(path.join(root,'programs/atc-os/package.json')));
});
test('all catalog entries exist',()=>{for(const a of cat.folders.flatMap(x=>x.items)){assert.ok(!a.entry.startsWith('/')&&!a.entry.includes('..'));assert.ok(fs.existsSync(path.join(root,a.entry)));}});
