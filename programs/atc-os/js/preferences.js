/* AtC/OS · Preferences independent of the current student's saved workday. */
window.AtCOS=window.AtCOS||{};
AtCOS.Preferences=(()=>{
 'use strict';
 const KEY='atc-os-preferences-v1';
 const defaults=Object.freeze({
  wallpaper:'aurora',uiSize:'normal',density:'normal',taskbarAlign:'center',
  sounds:'off',notifications:'normal',sortCases:'arrival',highlightNew:'off',
  duration:12,challenge:'balanced',topic:'all'
 });
 const allowed={
  wallpaper:['aurora','nocturne','graphite','cmyk','paper','riso','midnight'],
  uiSize:['normal','small','large'],density:['normal','compact','spacious'],
  taskbarAlign:['center','left'],sounds:['off','soft','normal'],
  notifications:['normal','subtle','prominent','silent'],
  sortCases:['arrival','client','status','difficulty'],highlightNew:['off','on'],
  duration:[6,9,12,100],challenge:['balanced','gentle','hard'],
  topic:['all','RA1','RA2','RA3','RA4']
 };
 function normalize(raw){
  const out={...defaults};
  if(!raw||typeof raw!=='object')return out;
  for(const key of Object.keys(defaults)){
   const v=key==='duration'?Number(raw[key]):raw[key];
   if(allowed[key].includes(v))out[key]=v;
  }
  return out;
 }
 function get(){
  try{return normalize(JSON.parse(localStorage.getItem(KEY)||'null'))}
  catch{return {...defaults}}
 }
 function save(changes){
  const current=get(),updates={...current};
  for(const [key,value] of Object.entries(changes||{})){
   if(!Object.prototype.hasOwnProperty.call(allowed,key))continue;
   const candidate=key==='duration'?Number(value):value;
   if(allowed[key].includes(candidate))updates[key]=candidate;
  }
  const values=normalize(updates);
  try{localStorage.setItem(KEY,JSON.stringify(values));return {ok:true,values}}
  catch{return {ok:false,values}}
 }
 function sound(kind){
  const prefs=get();if(prefs.sounds==='off'||(kind==='arrival'&&prefs.notifications==='silent'))return false;
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return false;
   // Create sound only in a user gesture, never on a timer or initial page load.
   const ctx=new Audio();
   const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
   osc.type='sine';osc.frequency.setValueAtTime(kind==='arrival'?620:880,now);
   osc.frequency.exponentialRampToValueAtTime(kind==='arrival'?840:660,now+0.12);
   gain.gain.setValueAtTime(0.0001,now);
   gain.gain.exponentialRampToValueAtTime(prefs.sounds==='soft'?0.013:0.035,now+0.025);
   gain.gain.exponentialRampToValueAtTime(0.0001,now+0.19);
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start(now);osc.stop(now+0.2);
   osc.onended=()=>{try{ctx.close()}catch{}};
   return true;
  }catch{return false}
 }
 return {get,save,normalize,allowed,defaults,sound};
})();