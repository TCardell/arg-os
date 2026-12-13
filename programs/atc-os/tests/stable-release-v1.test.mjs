/* AtC/OS stable release v1.0.0 · startup signature, settings label and compatibility. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=file=>fs.readFileSync(new URL(file,root),'utf8');
const html=read('index.html');
const introStart=html.indexOf('<section id="startScreen"');
const desktopStart=html.indexOf('<div id="appShell"');
const loginStart=html.indexOf('<section id="loginScreen"');
const intro=html.slice(introStart,desktopStart);
const login=html.slice(loginStart,introStart);
const desktop=html.slice(desktopStart,html.indexOf('<script defer src=',desktopStart));
test('T. Cardell signature appears only in the initial setup screen',()=>{
 assert.ok(introStart>0&&desktopStart>introStart&&loginStart>=0,'HTML screens not found');
 assert.equal((html.match(/class="welcome-signature"/g)||[]).length,1);
 assert.match(intro,/class="welcome-signature"><a href="https:\/\/argllomparttc\.neocities\.org\/"/);
 assert.match(intro,/target="_blank" rel="noopener noreferrer"/);
 assert.match(intro,/aria-label="T\. Cardell · ARG Llompart"/);
 assert.match(intro,/T\. Cardell<\/a><\/div>/);
 assert.doesNotMatch(login,/welcome-signature|T\. Cardell/,'no signature in login');
 assert.doesNotMatch(desktop,/welcome-signature|T\. Cardell/,'no signature in the work desktop or taskbar');
 assert.equal((html.match(/https:\/\/argllomparttc\.neocities\.org\//g)||[]).length,1);
});
test('signature stays unobtrusive, keyboard-accessible and separated from the form',()=>{
 const css=read('css/setup-v06.css');
 assert.match(css,/\.os-first-run \.welcome-signature\{[^}]*position:absolute/);
 assert.match(css,/\.os-first-run \.welcome-signature\{[^}]*bottom:19px/);
 assert.match(css,/\.os-first-run \.welcome-signature a:focus-visible/);
 assert.match(css,/@media\(max-width:600px\)\{\.os-first-run\.welcome\{padding-bottom:75px/);
 assert.ok(intro.indexOf('class="welcome-signature"')>intro.indexOf('class="privacy-note"'));
 assert.ok(intro.indexOf('class="welcome-signature"')<intro.indexOf('</section>',intro.indexOf('class="welcome-signature"'))+1);
});
test('reset setting uses normal labels in both languages and keeps original reset logic',()=>{
 const settings=read('js/settings-app.js');
 assert.match(settings,/tr\('Restaurar opciones','Restaurar opcions'\)/);
 assert.doesNotMatch(settings,/Restaurar opciones nuevas|Restaurar opcions noves/);
 assert.match(settings,/function reset\(\)/);
 assert.match(settings,/prefs\.save\(prefs\.defaults\)/);
 assert.match(settings,/E\.save\(\);AtCOS\.App\.applyAppearance\(\);AtCOS\.Desktop\.sync\(\)/);
 assert.doesNotThrow(()=>new vm.Script(settings,{filename:'settings-app.js'}));
});
test('stable release is consistent without altering session bank and daily options',()=>{
 const pkg=JSON.parse(read('package.json'));
 assert.equal(pkg.version,'1.0.0');
 assert.match(read('README.md'),/\*\*v1\.0\.0\*\*/);
 assert.match(read('js/app.js'),/OFICINA VIRTUAL · v1\.0\.0/);
 const catalog=JSON.parse(fs.readFileSync(new URL('../../programs.json',root),'utf8'));
 const app=catalog.folders.flatMap(x=>x.items).find(x=>x.id==='atc-os');
 assert.equal(app.version,'1.0.0');
 assert.match(app.description.es,/6, 9, 12 o 100 casos/);
 assert.match(app.description.ca,/6, 9, 12 o 100 casos/);
 assert.match(read('js/settings-app.js'),/Extra larga · TODOS los 100 casos/);
 assert.match(read('js/preferences.js'),/duration:\[6,9,12,100\]/);
 const scriptPaths=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)].map(x=>x[1]);
 const sandbox={window:{},console,Date,Math};
 sandbox.AtCOS=sandbox.window.AtCOS={};
 for(const path of scriptPaths.filter(p=>p.startsWith('data/'))){
  vm.runInNewContext(read(path),sandbox,{filename:path});
 }
 assert.equal(sandbox.AtCOS.Data.cases.length,100);
 assert.equal(new Set(sandbox.AtCOS.Data.cases.map(c=>c.id)).size,100);
 assert.equal(new Set(sandbox.AtCOS.Data.cases.map(c=>c.channel)).size,4);
 assert.equal(sandbox.AtCOS.Data.receivedFiles.length,43);
});
