import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'),dist=path.join(root,'dist');
fs.rmSync(dist,{recursive:true,force:true});fs.mkdirSync(path.join(dist,'programs'),{recursive:true});
for(const f of ['index.html','programs.json'])fs.cpSync(path.join(root,f),path.join(dist,f));
fs.cpSync(path.join(root,'system'),path.join(dist,'system'),{recursive:true});
const app=path.join(root,'programs/atc-os/dist');if(!fs.existsSync(path.join(app,'index.html')))throw Error('Build AtC/OS before building ARG/OS');
fs.cpSync(app,path.join(dist,'programs/atc-os'),{recursive:true});
fs.writeFileSync(path.join(dist,'.nojekyll'),'');console.log('ARG/OS build ready:',dist);
