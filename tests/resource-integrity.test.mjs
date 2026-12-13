import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8'));
test('educational catalog holds eleven independent apps with unique IDs',()=>{
 const items=catalog.folders.flatMap(x=>x.items);
 assert.equal(items.length,11);
 assert.equal(new Set(items.map(x=>x.id)).size,items.length);
 for(const item of items){assert.ok(item.name.ca&&item.name.es);assert.ok(fs.existsSync(path.join(root,item.entry)),item.entry);}
});
test('private teacher verifier never enters the public source tree',()=>{
 const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(p,x.name)):[path.join(p,x.name)]);
 const files=walk(path.join(root,'programs')).map(x=>x.replaceAll('\\','/'));
 assert.ok(!files.some(f=>f.endsWith('/Verificador_Codis_Seguretat_Acabats_v8_PRIVAT.html')));
 assert.ok(!files.some(f=>f.endsWith('/README_TECNIC_Repte_Seguretat_Acabats_v8.md')));
});
