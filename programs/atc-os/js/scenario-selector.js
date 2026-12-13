/* Deterministic, dependency-safe selection from independent case packs.
   Keeps the public API choose(cases,{limit,seed}) -> IDs unchanged. */
window.AtCOS=window.AtCOS||{};
AtCOS.ScenarioSelector=(()=>{
 const CHANNELS=['email','messages','phone','social'];
 function random(seed){let x=seed>>>0||34241;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}}
 function choose(catalogue,{limit=12,seed=Date.now(),challenge='balanced',topic='all'}={}){
  if(!Array.isArray(catalogue))throw Error('Scenario catalogue must be an array');
  const cap=Math.max(0,Math.floor(Number(limit)||0));
  if(!cap)return [];
  const rand=random(seed),all=catalogue.filter(c=>c&&CHANNELS.includes(c.channel));
  // Voluntary extra-long day: all registered cases, including all dependencies.
  // Catalogue order is intentional and stable; previously saved days are never reselected.
  if(cap>=100&&cap>=all.length)return all.map(c=>c.id);
  const byId=new Map(all.map(c=>[c.id,c])),chosen=[],selected=new Set();
  const shuffle=items=>{for(let i=items.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[items[i],items[j]]=[items[j],items[i]]}return items};
  // Compute the WHOLE dependency chain before accepting a case. Never add
  // half a chain when only one free slot remains.
  function closure(candidate){
   const visiting=new Set(),added=new Set(),chain=[];
   function visit(item){
    if(!item)return false;
    if(selected.has(item.id))return true;
    if(visiting.has(item.id))throw Error('Dependencia circular entre casos: '+item.id);
    if(Number.isInteger(item.arrival)&&item.arrival>=cap&&item.arrival!==0)return false;
    visiting.add(item.id);
    if(typeof item.arrival==='string'&&!visit(byId.get(item.arrival))){visiting.delete(item.id);return false}
    visiting.delete(item.id);
    if(!added.has(item.id)){added.add(item.id);chain.push(item)}
    return true;
   }
   return visit(candidate)?chain:null;
  }
  function add(item){
   const chain=closure(item);
   if(!chain||!chain.length||chosen.length+chain.length>cap)return false;
   for(const c of chain){selected.add(c.id);chosen.push(c)}
   return true;
  }
  // At least one immediately visible task is needed to begin the session.
  const starters=shuffle(all.filter(c=>c.arrival===0));
  if(starters.length)add(starters[0]);
  // Quotas: one case per available channel when capacity/dependencies permit.
  // Start with random candidates, then prefer the cheapest complete chain.
  for(const channel of CHANNELS){
   if(chosen.some(c=>c.channel===channel))continue;
   const candidates=shuffle(all.filter(c=>c.channel===channel));
   candidates.sort((a,b)=>Number(a.arrival!==0)-Number(b.arrival!==0)||(closure(a)?.length??Infinity)-(closure(b)?.length??Infinity));
   for(const c of candidates)if(add(c))break;
  }
  // A session must practise varied professional skills, not merely four
  // communication channels. This changes selection only for NEW sessions;
  // saved scenarioIds are never reshuffled by the engine.
  // Prefer independent starters so at least 10 of 12 are usable immediately.
  const initialCases=all.filter(c=>c.arrival===0);
  const initiallyVisible=()=>chosen.filter(c=>c.arrival===0).length;
  const goal=Math.min(cap,Math.max(1,cap-(cap<=6?1:2)),initialCases.length);
  const distinctClients=()=>new Set(chosen.map(c=>c.client).filter(Boolean));
  function addStarter(predicate){
   const pool=shuffle(initialCases.filter(c=>!selected.has(c.id)&&predicate(c)));
   // Prefer another customer for breadth while keeping the seeded order random.
   pool.sort((a,b)=>Number(!!a.client&&distinctClients().has(a.client))-Number(!!b.client&&distinctClients().has(b.client)));
   for(const c of pool)if(add(c))return true;
   return false;
  }
  // Cover every available learning outcome when the full bank permits it.
  for(const ra of ['RA1','RA4','RA3','RA2']){
   if(!chosen.some(c=>c.ra===ra))addStarter(c=>c.ra===ra);
  }
  // Keep the daily entry point accessible while including a challenging task.
  for(const difficulty of [1,3]){
   if(!chosen.some(c=>c.difficulty===difficulty))addStarter(c=>c.difficulty===difficulty);
  }
  // Preserve multi-step story accessibility: where feasible, reserve the
  // one or two later-arrival slots BEFORE the ten-starter fill consumes them.
  // Never reserve a story if its prerequisite closure would leave fewer than
  // ten immediately available cases in this 12-case working day.
  for(const item of shuffle(all.filter(c=>c.arrival!==0))){
   const chain=closure(item);
   if(!chain?.length||chosen.length+chain.length>cap)continue;
   const newStarters=chain.filter(c=>c.arrival===0).length;
   const freeAfter=cap-chosen.length-chain.length;
   if(initiallyVisible()+newStarters+freeAfter<goal)continue;
   if(add(item))break;
  }
  // Optional biases influence only free slots after the mandatory channel,
  // curriculum and dependency coverage. A preference is not an exclusion filter.
  if(topic!=='all'&&['RA1','RA2','RA3','RA4'].includes(topic)){
   const target=Math.min(3,Math.max(1,Math.floor(cap/4)));
   for(let tries=0;tries<target&&chosen.length<cap&&initiallyVisible()<goal;tries++){
    if(chosen.filter(c=>c.ra===topic).length>=target)break;
    if(!addStarter(c=>c.ra===topic))break;
   }
  }
  if(challenge==='gentle'||challenge==='hard'){
   const level=challenge==='gentle'?1:3,target=Math.min(5,Math.max(2,Math.floor(cap/2)));
   for(let tries=0;tries<target&&chosen.length<cap&&initiallyVisible()<goal;tries++){
    if(chosen.filter(c=>c.difficulty===level).length>=target)break;
    if(!addStarter(c=>c.difficulty===level))break;
   }
  }
  // First show different clients/orders; only then add other starters.
  for(const c of shuffle([...initialCases])){
   if(initiallyVisible()>=goal)break;
   if(!c.client||!distinctClients().has(c.client))add(c);
  }
  for(const c of shuffle([...initialCases])){
   if(initiallyVisible()>=goal)break;
   add(c);
  }
  // The final slots can hold follow-up episodes, with their full prerequisite
  // chain, or another independent starter. Keep both outcomes possible.
  for(const c of shuffle([...all])){if(chosen.length>=cap)break;add(c)}
  return chosen.map(c=>c.id);
 }
 return {choose,CHANNELS};
})();
