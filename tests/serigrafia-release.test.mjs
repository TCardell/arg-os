import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f));
const text=f=>read(f).toString('utf8');
const sha=f=>crypto.createHash('sha256').update(read(f)).digest('hex');
const cat=JSON.parse(text('programs.json'));
const items=cat.folders.flatMap(x=>x.items);
const get=id=>items.find(x=>x.id===id);
const ser='programs/serigrafia/Ruta_Serigrafia.html';
const md='programs/serigrafia/README_TECNIC_Serigrafia_Ruta_v3.2.1.md';

test('La ruta de Serigrafia v3.2.1 is an original, unchanged standalone HTML',()=>{
 assert.equal(get('serigrafia-ruta').entry,ser);
 assert.equal(get('serigrafia-ruta').download,ser);
 assert.equal(get('serigrafia-ruta').version,'v3.2.1');
 assert.equal(get('serigrafia-ruta').accent,'yellow');
 assert.equal(sha(ser),'1579e24a80bf896063c29f5172a8a97b08ab52d0f6f6c6d7962071284b00a5c1');
 const html=text(ser);
 assert.match(html,/<!doctype html>/i);
 assert.match(html,/<html lang="ca">/);
 assert.doesNotMatch(html,/<script\b[^>]*\bsrc\s*=/i);
 assert.doesNotMatch(html,/<link\b[^>]*\b(?:href|src)\s*=\s*["']https?:/i);
 const matches=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
 assert.equal(matches.length,1,'HTML should be a single self-contained application');
 assert.doesNotThrow(()=>new vm.Script(matches[0][1]),'JavaScript syntax');
 const bankMatch=html.match(/const BANK=(\[[^\n]*?\]);const UNITS=/);
 assert.ok(bankMatch,'Original learning bank exists');
 assert.equal(JSON.parse(bankMatch[1]).length,210);
 assert.equal(crypto.createHash('sha256').update(bankMatch[1]).digest('hex'),'69989de430eab46ca50cd127ca05086d31eac9c597b610eb4a4a25ccbfed95f3');
 assert.match(html,/serigrafia-ruta-v3\.1/);
 assert.match(html,/SERIGRAFIA_SESSION_V31/);
});

test('Original v3.2.1 technical README is preserved for teachers',()=>{
 assert.equal(sha(md),'f1bdd582dc1a8986fc179e9ce8341dd3795241bc608905aa6eb44d5386835608');
 assert.match(text(md),/V3\.2\.1/);
 assert.match(text(md),/210 ajudes/);
});

test('Ten visible launchers, one hard variant, CCl branding and clear labels',()=>{
 assert.equal(items.length,11);
 assert.equal(items.filter(x=>!x.variantOf).length,10);
 assert.equal(items.filter(x=>x.variantOf).length,1);
 assert.equal(get('oficina-reclamaciones-caos').variantOf,'oficina-reclamaciones');
 assert.equal(get('central-clients').glyph,'CCl');
 const js=text('system/host.js');
 assert.match(js,/'central-clients':'CCl'/);
 assert.match(js,/'serigrafia-ruta':'SRG'/);
 assert.doesNotMatch(js,/'central-clients':'CL9'/);
 const css=text('system/host.css');
 assert.match(css,/\.program-shortcut \.program-name\{/);
 assert.match(css,/background:rgba\(255,250,239,\.97\)/);
 assert.match(css,/\.desktop-panel \.signature\{/);
 const home=text('index.html');
 const panelStart=home.indexOf('<section class="desktop-panel"');
 const signature=home.indexOf('<div class="signature"');
 const panelEnd=home.indexOf('</section>',panelStart);
 assert.ok(panelStart>=0&&signature>panelStart&&signature<panelEnd,'Signature is in the desktop flow, not a wallpaper overlay');
 assert.match(home,/T\. Cardell/);
});
