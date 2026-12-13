/* LIFEOS — Knowledge → Implementation → Review loop.
 * Turns captured ideas into scheduled actions, evidence and spaced follow-up.
 * Offline-first; stores records in the existing LIFEOS state/save system.
 */
(function(){
'use strict';
var KEY='implementationLoop';
function root(){return window.state||(window.state={});}
function data(){
 var s=root();
 if(!s[KEY]||typeof s[KEY]!=='object')s[KEY]={items:[]};
 if(!Array.isArray(s[KEY].items))s[KEY].items=[];
 return s[KEY];
}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function save(){try{return typeof window.save==='function'&&window.save()!==false;}catch(e){return false;}}
function id(){return window.uid?window.uid():'impl-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);}
function dateAfter(days){var d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,16);}
function fmt(v){if(!v)return 'Не назначено';var d=new Date(v);return Number.isNaN(d.getTime())?String(v):d.toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'});}
function reminder(item,kind,at,title,note){
 if(!at)return;
 var s=root(),n=s.notifications||(s.notifications={});
 if(!Array.isArray(n.reminders))n.reminders=[];
 var rid='impl_'+item.id+'_'+kind,when=new Date(at);
 if(!Number.isFinite(when.getTime()))return;
 var row=n.reminders.find(function(x){return x.id===rid;});
 if(!row){row={id:rid,category:'learning',done:false,createdAt:new Date().toISOString()};n.reminders.push(row);}
 row.title=title;row.note=note;row.at=when.toISOString();row.done=false;delete row.firedAt;
 if(typeof window.lifeNoticeRefresh==='function')window.lifeNoticeRefresh();
}
function syncReminders(item){
 if(item.actionAt)reminder(item,'action',item.actionAt,(item.status==='planned'?'Внедрить: ':'Разобрать находку: ')+item.title,'Первый шаг: '+(item.firstAction||item.application||'Открыть LIFEOS → Внедрение'));
 if(item.reviewAt)reminder(item,'review',item.reviewAt,'Проверить внедрение: '+item.title,'Что изменилось? Есть ли доказательство результата?');
}
function byId(value){return data().items.find(function(x){return String(x.id)===String(value);});}
function due(x){var now=Date.now();return (x.status==='planned'&&x.actionAt&&new Date(x.actionAt).getTime()<=now)||(x.status==='implemented'&&x.reviewAt&&new Date(x.reviewAt).getTime()<=now)||(x.status==='captured'&&x.createdAt&&now-new Date(x.createdAt).getTime()>86400000);}
function card(x){
 var labels={captured:'Записано',planned:'Запланировано',implemented:'Внедрено',reviewed:'Проверено'};
 var html='<article class="card" style="margin:12px 0;padding:16px;border:1px solid var(--glass-border);border-radius:18px">';
 html+='<div class="row-between"><b>'+esc(x.title)+'</b><span class="footnote">'+labels[x.status]+'</span></div>';
 if(x.source)html+='<p class="footnote">Источник: '+esc(x.source)+'</p>';
 if(x.insight)html+='<p>'+esc(x.insight)+'</p>';
 if(x.application)html+='<p><b>Как применить:</b> '+esc(x.application)+'</p>';
 if(x.firstAction)html+='<p><b>Первый шаг:</b> '+esc(x.firstAction)+'</p>';
 html+='<div class="footnote">Действие: '+fmt(x.actionAt)+' · Проверка: '+fmt(x.reviewAt)+'</div>';
 if(x.evidence)html+='<p><b>Доказательство внедрения:</b> '+esc(x.evidence)+'</p>';
 if(x.reflection)html+='<p><b>Вывод проверки:</b> '+esc(x.reflection)+'</p>';
 if(due(x))html+='<div style="margin:10px 0;padding:9px 11px;border-radius:12px;background:color-mix(in srgb,var(--warning) 16%,transparent);color:var(--text)">⏰ Пора вернуться к этому пункту</div>';
 if(x.status==='captured')html+='<button class="btn btn-primary btn-block" onclick="lifeOSImplementationPlan(\''+esc(x.id)+'\')">Определить применение и дату</button>';
 if(x.status==='planned')html+='<button class="btn btn-primary btn-block" onclick="lifeOSImplementationApply(\''+esc(x.id)+'\')">Отметить: внедрено</button>';
 if(x.status==='implemented')html+='<button class="btn btn-primary btn-block" onclick="lifeOSImplementationReview(\''+esc(x.id)+'\')">Проверить результат</button>';
 if(x.status==='reviewed')html+='<button class="btn btn-ghost btn-block" onclick="lifeOSImplementationReopen(\''+esc(x.id)+'\')">Вернуть в работу</button>';
 html+='<button class="btn btn-ghost btn-xs" style="margin-top:8px" onclick="lifeOSImplementationEdit(\''+esc(x.id)+'\')">Изменить</button></article>';
 return html;
}
function render(){
 var app=document.getElementById('app');if(!app)return;
 var items=data().items.slice().sort(function(a,b){return String(b.updatedAt||b.createdAt).localeCompare(String(a.updatedAt||a.createdAt));});
 var dueItems=items.filter(due),active=items.filter(function(x){return x.status!=='reviewed';});
 var html='<div class="page"><div class="title-xl">🧭 Внедрение знаний</div><p class="subtitle">LIFEOS — не склад заметок. Каждая полезная находка проходит путь до реального действия и проверки результата.</p>';
 html+='<section class="card"><h2>Полный цикл</h2><div class="grid-2"><div>🔎 <b>Нашёл</b><p class="footnote">Зафиксировал идею и источник.</p></div><div>📝 <b>Записал</b><p class="footnote">Сформулировал, что именно полезно.</p></div><div>⚙️ <b>Внедрил</b><p class="footnote">Назначил шаг и применил в жизни.</p></div><div>🔁 <b>Не забыл</b><p class="footnote">Получил напоминание и проверил эффект.</p></div></div></section>';
 html+='<section class="card"><div class="row-between"><h2>Контроль</h2><b>'+active.length+' в работе</b></div><div class="grid-2"><div><div class="title-lg">'+items.filter(function(x){return x.status==='implemented'||x.status==='reviewed';}).length+'</div><div class="footnote">Внедрено</div></div><div><div class="title-lg">'+dueItems.length+'</div><div class="footnote">Требуют внимания</div></div></div></section>';
 html+='<section class="card"><h2>＋ Зафиксировать находку</h2><form id="lifeOSImplementationForm">';
 html+='<label class="field"><span class="field-label">Краткое название</span><input name="title" maxlength="120" required placeholder="Например: правило первого шага"></label>';
 html+='<label class="field"><span class="field-label">Что нашёл / чему научился?</span><textarea name="insight" rows="2" maxlength="1200" required placeholder="Суть идеи своими словами"></textarea></label>';
 html+='<label class="field"><span class="field-label">Источник</span><input name="source" maxlength="300" placeholder="Книга, видео, человек, опыт"></label>';
 html+='<label class="field"><span class="field-label">Где и как применю?</span><textarea name="application" rows="2" maxlength="800" placeholder="Конкретная ситуация и способ применения"></textarea></label>';
 html+='<label class="field"><span class="field-label">Первое физическое действие</span><input name="firstAction" maxlength="300" placeholder="Что именно сделаю, не более 20 минут"></label>';
 html+='<div class="grid-2"><label class="field"><span class="field-label">Когда внедрить</span><input name="actionAt" type="datetime-local" value="'+dateAfter(1)+'"></label><label class="field"><span class="field-label">Когда проверить</span><input name="reviewAt" type="datetime-local" value="'+dateAfter(7)+'"></label></div>';
 html+='<button class="btn btn-primary btn-block" type="submit">Сохранить и поставить на контроль</button></form></section>';
 html+='<section><div class="row-between"><h2>Мои внедрения</h2><span class="footnote">'+items.length+' записей</span></div>';
 if(!items.length)html+='<div class="card"><p class="footnote">Пока пусто. Первая запись должна закончиться не просто заметкой, а назначенным действием.</p></div>';
 items.forEach(function(x){html+=card(x);});
 html+='</section><p class="footnote">Напоминания добавляются в общую систему LIFEOS. Если уведомления выключены или Android приостанавливает приложение, просроченные действия всё равно появятся здесь при следующем открытии.</p></div>';
 app.innerHTML=html;
 var form=document.getElementById('lifeOSImplementationForm');
 if(form)form.addEventListener('submit',function(e){
  e.preventDefault();var f=new FormData(form),v=function(k){return String(f.get(k)||'').trim();};
  var title=v('title'),insight=v('insight');if(!title||!insight)return;
  var item={id:id(),title:title,insight:insight,source:v('source'),application:v('application'),firstAction:v('firstAction'),actionAt:v('actionAt'),reviewAt:v('reviewAt'),status:(v('application')&&v('firstAction')?'planned':'captured'),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),evidence:'',reflection:''};
  data().items.unshift(item);if(!save()){data().items.shift();window.toast&&window.toast('Не удалось сохранить запись','error');return;}
  syncReminders(item);save();window.toast&&window.toast('Записано и поставлено на контроль','success');render();
 });
}
window.lifeOSImplementationCaptureExisting=function(noteId){
 var notes=Array.isArray(root().customNotes)?root().customNotes:[],note=notes.find(function(x){return String(x.id)===String(noteId);});if(!note)return;
 var existing=data().items.find(function(x){return x.sourceId===String(noteId);});
 if(existing){window.navigate&&window.navigate('implementation');return;}
 var title=String(note.title||note.text||'Новая находка').slice(0,120),insight=String(note.note||note.text||note.title||'').trim();
 var item={id:id(),sourceId:String(noteId),title:title,insight:insight,source:'Заметки LIFEOS · '+String(note.category||'идея'),application:'',firstAction:'',actionAt:dateAfter(1),reviewAt:dateAfter(7),status:'captured',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),evidence:'',reflection:''};
 data().items.unshift(item);if(save()){syncReminders(item);save();window.toast&&window.toast('Находка перенесена в систему внедрения','success');window.navigate&&window.navigate('implementation');}
};
window.renderImplementation=render;
window.lifeOSImplementationPlan=function(id){
 var x=byId(id);if(!x)return;
 var application=prompt('Где и как применишь эту идею?',x.application||'');if(application===null)return;
 var first=prompt('Какое конкретное действие сделаешь первым?',x.firstAction||'');if(first===null)return;
 var when=prompt('Дата и время внедрения (ГГГГ-ММ-ДДTЧЧ:ММ)',x.actionAt||dateAfter(1));if(when===null)return;
 if(!application.trim()||!first.trim()){window.toast&&window.toast('Укажи применение и конкретный первый шаг','warning');return;}if(!Number.isFinite(new Date(when).getTime())){window.toast&&window.toast('Проверь дату внедрения','warning');return;}x.application=application.trim();x.firstAction=first.trim();x.actionAt=when;x.status='planned';x.updatedAt=new Date().toISOString();syncReminders(x);if(save())render();
};
window.lifeOSImplementationApply=function(id){
 var x=byId(id);if(!x)return;
 var proof=prompt('Что именно ты сделал? Запиши факт или доказательство внедрения.');if(proof===null||!proof.trim()){window.toast&&window.toast('Нужно зафиксировать реальное действие','warning');return;}
 x.evidence=proof.trim();x.status='implemented';x.implementedAt=new Date().toISOString();x.updatedAt=x.implementedAt;var notices=root().notifications;if(notices&&Array.isArray(notices.reminders))notices.reminders.forEach(function(r){if(r.id==='impl_'+x.id+'_action')r.done=true;});
 if(!x.reviewAt)x.reviewAt=dateAfter(7);syncReminders(x);if(save()){window.toast&&window.toast('Внедрение зафиксировано. LIFEOS напомнит проверить эффект.','success');render();}
};
window.lifeOSImplementationReview=function(id){
 var x=byId(id);if(!x)return;
 var note=prompt('Что изменилось после внедрения? Какой есть результат или доказательство?',x.reflection||'');if(note===null||!note.trim())return;
 x.reflection=note.trim();x.status='reviewed';x.reviewedAt=new Date().toISOString();x.updatedAt=x.reviewedAt;
 var n=root().notifications;if(n&&Array.isArray(n.reminders))n.reminders.forEach(function(r){if(r.id==='impl_'+x.id+'_review')r.done=true;});
 if(save()){window.toast&&window.toast('Проверка сохранена','success');render();}
};
window.lifeOSImplementationReopen=function(id){var x=byId(id);if(!x)return;x.status='planned';x.actionAt=dateAfter(1);x.reviewAt=dateAfter(7);x.updatedAt=new Date().toISOString();syncReminders(x);if(save())render();};
window.lifeOSImplementationEdit=function(id){
 var x=byId(id);if(!x)return;
 var title=prompt('Название',x.title);if(title===null)return;
 var insight=prompt('Суть находки',x.insight);if(insight===null)return;
 x.title=title.trim();x.insight=insight.trim();x.updatedAt=new Date().toISOString();if(save())render();
};
function shortcut(){
 var app=document.getElementById('app');if(!app||app.getAttribute('data-page')!=='dashboard')return;
 var host=app.querySelector('.page');if(!host||host.querySelector('[data-lifeos-implementation-shortcut]'))return;
 var items=data().items,open=items.filter(function(x){return x.status!=='reviewed';}).length,late=items.filter(due).length;
 var b=document.createElement('button');b.type='button';b.dataset.lifeosImplementationShortcut='1';b.className='card';b.style.cssText='display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;margin:10px 0;padding:16px;border:1px solid var(--glass-border);border-radius:18px;color:var(--text);background:var(--glass-1)';
 b.innerHTML='<span><b>🧭 Внедрение знаний</b><small style="display:block;color:var(--text-3);margin-top:4px">Нашёл → записал → внедрил → не забыл</small></span><b>'+open+' в работе'+(late?' · ⏰ '+late:'')+' →</b>';
 b.addEventListener('click',function(){window.navigate&&window.navigate('implementation');});host.insertBefore(b,host.firstChild);
}
var app=document.getElementById('app');if(app&&window.MutationObserver)new MutationObserver(shortcut).observe(app,{childList:true,subtree:true});
window.addEventListener('load',function(){setTimeout(shortcut,300);});
})();
