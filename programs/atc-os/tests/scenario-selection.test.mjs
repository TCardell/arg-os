import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const sandbox={window:{},console};sandbox.AtCOS=sandbox.window.AtCOS={};
runInNewContext(readFileSync(new URL('../js/scenario-selector.js',import.meta.url),'utf8'),sandbox);
const selector=sandbox.AtCOS.ScenarioSelector;
const channels=['email','messages','phone','social'];
const corpus=Array.from({length:80},(_,i)=>({id:'scenario-'+i,channel:channels[i%4],arrival:0,steps:[{incoming:{es:'X',ca:'X'}}]}));
test('selects 12 unique cases with all four virtual channels',()=>{
 const got=selector.choose(corpus,{limit:12,seed:1234});
 assert.equal(got.length,12);assert.equal(new Set(got).size,got.length);
 assert.equal(new Set(got.map(id=>corpus.find(x=>x.id===id).channel)).size,4);
 assert.deepEqual(got,selector.choose(corpus,{limit:12,seed:1234}));
});
test('includes prerequisites of dependent cases',()=>{
 const catalog=[{id:'main',arrival:0,channel:'email'},{id:'followup',arrival:'main',channel:'phone'}];
 const got=selector.choose(catalog,{limit:2,seed:2});assert.deepEqual(new Set(got),new Set(['main','followup']));
});
test('excludes presencial scenarios',()=>{
 const got=selector.choose([...corpus,{id:'face-to-face',arrival:0,channel:'desk'}],{limit:16,seed:17});assert.ok(!got.includes('face-to-face'));
});

test('new 12-case sessions start with at least ten visible assignments when the bank allows it',()=>{
 const catalogue=Array.from({length:64},(_,i)=>({id:'start-'+i,channel:channels[i%4],arrival:0}));
 catalogue.push({id:'later-social',channel:'social',arrival:2});
 catalogue.push({id:'next-call',channel:'phone',arrival:'start-0'});
 catalogue.push({id:'final-email',channel:'email',arrival:'next-call'});
 for(let seed=1;seed<=700;seed++){
  const chosen=selector.choose(catalogue,{limit:12,seed});
  assert.equal(chosen.length,12,'seed '+seed);
  const visible=chosen.filter(id=>catalogue.find(c=>c.id===id).arrival===0);
  assert.ok(visible.length>=10,'initially visible only '+visible.length+' cases for seed '+seed);
  assert.equal(new Set(chosen.map(id=>catalogue.find(c=>c.id===id).channel)).size,4);
  for(const id of chosen){
   const dep=catalogue.find(c=>c.id===id).arrival;
   if(typeof dep==='string')assert.ok(chosen.includes(dep),'missing '+dep+' for '+id);
  }
 }
});
