/* Build a standalone static site for GitHub Pages AND Neocities.
 * Runtime has no Node/CI dependency. Upload the CONTENTS of dist/ to either host. */
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const target=path.join(root,'dist');
fs.rmSync(target,{recursive:true,force:true});
fs.mkdirSync(target,{recursive:true});
const copyPublic=relative=>{
 if(typeof relative!=='string'||!/^programs\/[a-zA-Z0-9_./-]+$/.test(relative)||relative.split('/').includes('..')||relative.split('/').includes('.'))throw Error('Unsafe public path: '+relative);
 const from=path.join(root,relative),to=path.join(target,relative);
 if(!fs.existsSync(from))throw Error('Missing public asset: '+relative);
 fs.mkdirSync(path.dirname(to),{recursive:true});
 fs.cpSync(from,to,{recursive:true});
};
for(const name of ['index.html','programs.json'])fs.cpSync(path.join(root,name),path.join(target,name));
fs.cpSync(path.join(root,'system'),path.join(target,'system'),{recursive:true});
const app=path.join(root,'programs/atc-os/dist');
if(!fs.existsSync(path.join(app,'index.html')))throw Error('Build AtC/OS before building ARG/OS');
fs.mkdirSync(path.join(target,'programs','atc-os'),{recursive:true});
fs.cpSync(app,path.join(target,'programs','atc-os'),{recursive:true});
const catalog=JSON.parse(fs.readFileSync(path.join(root,'programs.json'),'utf8'));
const copied=new Set();
for(const folder of catalog.folders)for(const item of folder.items){
 for(const rel of [item.entry,item.download,...(item.publicAssets||[])]){
  if(!rel||rel==='programs/atc-os/index.html'||rel.startsWith('programs/atc-os/'))continue;
  if(copied.has(rel))continue;
  copyPublic(rel);copied.add(rel);
 }
}
fs.writeFileSync(path.join(target,'.nojekyll'),'');
console.log('ARG/OS static deploy ready (Neocities / GitHub Pages):',target);
