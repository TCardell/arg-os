import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..'),cat=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8')),errors=[],ids=new Set();
if(cat.schemaVersion!==1)errors.push('Unknown catalog schema');
if(JSON.stringify(cat.folders.map(f=>f.id))!==JSON.stringify(['fpgb','fpgm','serigrafia','altres']))errors.push('Expected four folders');
for(const folder of cat.folders){if(!folder.name?.ca||!folder.name?.es)errors.push('Folder missing language: '+folder.id);
 for(const item of folder.items){if(ids.has(item.id))errors.push('Duplicate: '+item.id);ids.add(item.id);if(!item.name?.ca||!item.name?.es)errors.push('App missing language: '+item.id);
 if(!item.entry||item.entry.startsWith('/')||item.entry.includes('..')||/^[a-z]+:/i.test(item.entry))errors.push('Unsafe entry: '+item.id);
 else if(!fs.existsSync(path.join(root,item.entry)))errors.push('Missing: '+item.entry);
 }}
if(!ids.has('atc-os'))errors.push('AtC/OS not registered');
for(const f of ['index.html','system/host.css','system/host.js','programs/atc-os/package.json'])if(!fs.existsSync(path.join(root,f)))errors.push('Missing '+f);
new vm.Script(fs.readFileSync(path.join(root,'system/host.js'),'utf8'));
if(errors.length){console.error(errors.join('\n'));process.exit(1)}console.log('ARG/OS verified, apps: '+ids.size);
