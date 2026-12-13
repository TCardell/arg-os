window.AtCOS=window.AtCOS||{};
AtCOS.SettingsApp=(()=>{
 'use strict';
 const E=AtCOS.Engine,D=AtCOS.Data;
 const EMOJI=['🖨️','🎨','📐','🖌️','🧩','📚','🦋','✨','🌈','🌿','📦','🍇'];
 const h=value=>AtCOS.Views.escape(value),ca=()=>E.get()?.lang==='ca',tr=(es,cat)=>ca()?cat:es;
 const options=(values,current)=>values.map(item=>'<option value="'+h(String(item[0]))+'"'+(String(item[0])===String(current)?' selected':'')+'>'+h(tr(item[1],item[2]))+'</option>').join('');
 const field=(key,label,values,current,pref=true)=>'<label class="settings-field"><span>'+h(label)+'</span><select '+(pref?'data-os-pref':'data-os-setting')+'="'+h(key)+'">'+options(values,current)+'</select></label>';
 const group=(title,body,lead='')=>'<section class="settings-section"><h4>'+h(title)+'</h4>'+(lead?'<p>'+h(lead)+'</p>':'')+'<div class="settings-grid">'+body+'</div></section>';
 function render(){
  const s=E.get(),p=AtCOS.Preferences?.get?.()||AtCOS.Preferences?.defaults||{};
  const language=field('lang',tr('Idioma','Idioma'),[['es','Castellano','Castellà'],['ca','Catalán','Català']],s.lang,false);
  const mode=field('mode',tr('Apariencia','Aparença'),[['dark','Oscuro','Fosc'],['light','Claro','Clar']],s.mode,false);
  const themes=field('theme',tr('Color corporativo','Color corporatiu'),Object.keys(D.names).map(x=>[x,x,x]),s.theme,false);
  const wallpaper=field('wallpaper',tr('Fondo de escritorio','Fons d’escriptori'),
   [['aurora','Aurora','Aurora'],['nocturne','Nocturno','Nocturn'],['graphite','Grafito','Grafit'],['cmyk','Tinta CMYK','Tinta CMYK'],['paper','Papel de estudio','Paper d’estudi'],['riso','Risografía','Risografia'],['midnight','Medianoche','Mitjanit']],s.wallpaper||p.wallpaper);
  const size=field('uiSize',tr('Tamaño de la interfaz','Mida de la interfície'),
   [['small','Reducida','Reduïda'],['normal','Normal','Normal'],['large','Grande','Gran']],p.uiSize);
  const density=field('density',tr('Densidad de los paneles','Densitat dels panells'),
   [['compact','Compacta','Compacta'],['normal','Normal','Normal'],['spacious','Espaciosa','Espaiosa']],p.density);
  const align=field('taskbarAlign',tr('Barra de tareas','Barra de tasques'),
   [['center','Centrada','Centrada'],['left','Alineada a la izquierda','Alineada a l’esquerra']],p.taskbarAlign);
  const sound=field('sounds',tr('Sonidos de la oficina','Sons de l’oficina'),
   [['off','Desactivados','Desactivats'],['soft','Suaves','Suaus'],['normal','Normales','Normals']],p.sounds);
  const notifications=field('notifications',tr('Estilo de las notificaciones','Estil de notificacions'),
   [['normal','Normal','Normal'],['subtle','Discretas','Discretes'],['prominent','Destacadas','Destacades'],['silent','Sin avisos visuales','Sense avisos visuals']],p.notifications);
  const sort=field('sortCases',tr('Ordenar los asuntos','Ordenar els assumptes'),
   [['arrival','Orden de llegada','Ordre d’arribada'],['client','Por cliente','Per client'],['status','Por estado','Per estat'],['difficulty','Por dificultad','Per dificultat']],p.sortCases);
  const highlight=field('highlightNew',tr('Destacar asuntos sin abrir','Destacar assumptes sense obrir'),
   [['off','Desactivado','Desactivat'],['on','Activado','Activat']],p.highlightNew);
  const duration=field('duration',tr('Casos por jornada','Casos per jornada'),
   [[6,'Corta · 6 casos','Curta · 6 casos'],[9,'Media · 9 casos','Mitjana · 9 casos'],[12,'Completa · 12 casos','Completa · 12 casos'],[100,'Extra larga · TODOS los 100 casos','Extra llarga · TOTS els 100 casos']],p.duration);
  const challenge=field('challenge',tr('Nivel de reto','Nivell de repte'),
   [['balanced','Equilibrado','Equilibrat'],['gentle','Iniciación','Iniciació'],['hard','Exigente','Exigent']],p.challenge);
  const topic=field('topic',tr('Preferencia temática','Preferència temàtica'),
   [['all','Todos los ámbitos','Tots els àmbits'],['RA1','Comunicación y atención (RA1)','Comunicació i atenció (RA1)'],['RA2','Asesoramiento y venta (RA2)','Assessorament i venda (RA2)'],['RA3','Entrega y posventa (RA3)','Lliurament i postvenda (RA3)'],['RA4','Reclamaciones (RA4)','Reclamacions (RA4)']],p.topic);
  const company='<label class="settings-field"><span>'+h(tr('Nombre de la empresa','Nom de l’empresa'))+'</span><input maxlength="70" data-os-setting="company" value="'+h(s.company)+'"></label>';
  const logo=field('emoji',tr('Logo de la empresa','Logotip de l’empresa'),[['△','△','△'],...EMOJI.map(x=>[x,x,x])],s.emoji,false);
  const intro='<h3>'+h(tr('Configuración de tu oficina','Configuració de la teva oficina'))+'</h3><p>'+
   h(tr('Personaliza el entorno sin perder las respuestas ni los archivos de esta jornada.','Personalitza l’entorn sense perdre les respostes ni els arxius de la jornada.'))+'</p>';
  const visual=group(tr('Apariencia y escritorio','Aparença i escriptori'),language+mode+themes+wallpaper+size+density+align+company+logo);
  const ambience=group(tr('Ambiente y avisos','Ambient i avisos'),sound+notifications);
  const organization=group(tr('Organización del trabajo','Organització de la feina'),sort+highlight);
  const later=group(tr('Próxima jornada','Jornada següent'),duration+challenge+topic,
   tr('Se aplicará al crear una jornada nueva. Esta jornada conserva sus '+s.cases.length+' casos y su progreso. El modo extra largo carga el banco completo: prepárate para una sesión muy extensa.','S’aplicarà en crear una jornada nova. Aquesta jornada conserva els seus '+s.cases.length+' casos i el progrés. El mode extra llarg carrega tot el banc: prepara’t per a una sessió molt extensa.'));
  return '<div class="settings-app settings-v2">'+intro+visual+ambience+organization+later+
   '<div class="settings-actions"><button type="button" class="btn btn-primary" data-os-settings-save>'+
   h(tr('Guardar cambios','Desar els canvis'))+'</button><button type="button" class="btn" data-os-settings-reset>'+
   h(tr('Restaurar opciones nuevas','Restaurar opcions noves'))+'</button></div></div>';
 }
 function save(){
  const s=E.get(),changes={};
  if(!s)return;
  for(const el of document.querySelectorAll('[data-os-setting]')){
   const k=el.dataset.osSetting,v=el.value;
   if(k==='company'){if(v.trim().length>=2)s.company=v.trim().slice(0,70)}
   else if(['lang','mode','theme','emoji'].includes(k))s[k]=v;
  }
  for(const el of document.querySelectorAll('[data-os-pref]'))changes[el.dataset.osPref]=el.value;
  const saved=AtCOS.Preferences.save(changes);
  s.wallpaper=saved.values.wallpaper;
  E.save();AtCOS.App.applyAppearance();AtCOS.Desktop.sync();
  AtCOS.App.toast(saved.ok?tr('Configuración actualizada','Configuració actualitzada'):
   tr('Los cambios visuales se han aplicado, pero el navegador no ha guardado tus preferencias.','Els canvis visuals s’han aplicat, però el navegador no ha desat les preferències.'));
 }
 function reset(){
  const s=E.get(),prefs=AtCOS.Preferences;
  const result=prefs.save(prefs.defaults);
  if(s)s.wallpaper='aurora';
  E.save();AtCOS.App.applyAppearance();AtCOS.Desktop.sync();
  AtCOS.App.toast(result.ok?tr('Opciones restauradas','Opcions restaurades'):
   tr('No se pudieron guardar las preferencias.','No s’han pogut desar les preferències.'));
 }
 return {render,save,reset};
})();