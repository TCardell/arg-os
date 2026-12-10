import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const dist=path.join(root,'dist');
fs.rmSync(dist,{recursive:true,force:true});
fs.mkdirSync(path.join(dist,'programs'),{recursive:true});
for(const f of ['index.html','programs.json'])fs.cpSync(path.join(root,f),path.join(dist,f));
fs.cpSync(path.join(root,'system'),path.join(dist,'system'),{recursive:true});
const app=path.join(root,'programs/atc-os/dist');
if(!fs.existsSync(path.join(app,'index.html')))throw Error('Build AtC/OS before building ARG/OS');
fs.cpSync(app,path.join(dist,'programs/atc-os'),{recursive:true});
const catalog=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8'));
for(const folder of catalog.folders)for(const item of folder.items){
 if(item.id==='atc-os')continue;
 if(!item.entry||!item.entry.startsWith('programs/')||item.entry.includes('..'))throw Error('Unsafe path '+item.id);
 const from=path.join(root,item.entry),to=path.join(dist,item.entry);
 if(!fs.existsSync(from)||!fs.statSync(from).isFile())throw Error('Missing entry '+item.entry);
 fs.mkdirSync(path.dirname(to),{recursive:true});
 fs.cpSync(from,to);
}
fs.writeFileSync(path.join(dist,'.nojekyll'),'');
console.log('ARG/OS static build ready:',dist);
