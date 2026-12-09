/* LIFEOS Obsidian Bridge — direct vault sync + safe Markdown exchange. */
(function(){
'use strict';
var DB='lifeos-obsidian-bridge',STORE='handles',KEY='active-vault',ROOT='LIFEOS',MAX=5*1024*1024,SYNCING=false,AUTO_SYNC_TIMER=null;
var S=function(){return window.state||{};},toast=function(m,t){try{window.toast&&window.toast(m,t||'info',4000);}catch(e){}};
var esc=function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
var uid=function(){return window.uid?window.uid():'lo-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);};
function B(){var s=S();if(!s.obsidianBridge)s.obsidianBridge={folder:ROOT,lastSync:null,lastExport:null,lastImport:null};if(!s.obsidianBridge.folder)s.obsidianBridge.folder=ROOT;if(!s.integrations)s.integrations={};if(!s.integrations.obsidian)s.integrations.obsidian={apiKey:'',vault:'',lastSync:null,connected:false};return s.obsidianBridge;}
function save(){try{return window.save?window.save():false;}catch(e){return false;}}
function openDb(){return new Promise(function(ok,no){if(!indexedDB)return no(Error('IndexedDB недоступен'));var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE);};r.onsuccess=function(){ok(r.result);};r.onerror=function(){no(r.error);};});}
async function storeHandle(h){var d=await openDb();await new Promise(function(ok,no){var t=d.transaction(STORE,'readwrite');t.objectStore(STORE).put(h,KEY);t.oncomplete=ok;t.onerror=function(){no(t.error);};});d.close();}
async function loadHandle(){var d=await openDb(),v=await new Promise(function(ok,no){var r=d.transaction(STORE).objectStore(STORE).get(KEY);r.onsuccess=function(){ok(r.result||null);};r.onerror=function(){no(r.error);};});d.close();return v;}
async function permission(h){var p=await h.queryPermission({mode:'readwrite'});if(p!=='granted')p=await h.requestPermission({mode:'readwrite'});return p==='granted';}
function safe(v){return String(v||'').replace(/[\\/:*?"<>|#^[\]]/g,'-').replace(/\s+/g,' ').trim().slice(0,90)||'untitled';}
function b64(v){var a=new TextEncoder().encode(JSON.stringify(v)),s='';for(var i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));return btoa(s);}
function unb64(v){var s=atob(v),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return JSON.parse(new TextDecoder().decode(a));}
function q(v){return JSON.stringify(String(v==null?'':v));}
function note(type,item){var id=String(item.id||item.date||uid()),title=String(item.title||item.name||item.date||'Без названия'),body=String(item.body||item.text||item.description||item.notes||''),tags=Array.isArray(item.tags)?item.tags:[];
return '---\nlifeos: true\nlifeos_type: '+type+'\nlifeos_id: '+q(id)+'\nlifeos_updated_at: '+q(item.updatedAt||item.updated_at||item.createdAt||item.created_at||'')+'\ntitle: '+q(title)+'\nstatus: '+q(item.status||item.state||'')+'\npriority: '+q(item.priority||'')+'\ndue: '+q(item.due_date||item.dueDate||item.date||'')+'\ntags: '+q(tags.join(', '))+'\n---\n\n# '+title.replace(/[\r\n#]/g,' ').trim()+'\n\n'+body+'\n\n<!-- LIFEOS_DATA:'+b64(item)+' -->\n';}
function collect(){
var s=S(),out=[];function add(type,folder,items){(Array.isArray(items)?items:[]).forEach(function(x,i){if(!x||typeof x!=='object')return;var id=safe(x.id||x.date||('item-'+i));out.push({path:ROOT+'/'+folder+'/'+id+' - '+safe(x.title||x.name||x.date||id)+'.md',content:note(type,x)});});}
add('task','Tasks',s.tasks);add('goal','Goals',s.customGoals||s.goals);add('habit','Habits',s.habits);add('project','Projects',s.projects);add('journal','Journal',s.journalEntries);add('knowledge','Knowledge',s.secondBrainItems);add('calendar','Calendar',s.calendarEvents);add('note','Notes',s.customNotes);add('review','Reviews',s.weeklyReview&&s.weeklyReview.history);add('kaizen','Kaizen',s.kaizen&&s.kaizen.entries);
['Tasks','Goals','Habits','Projects','Journal','Knowledge','Calendar','Reviews','Kaizen'].forEach(function(folder){var links=out.filter(function(x){return x.path.indexOf(ROOT+'/'+folder+'/')===0;}).map(function(x){return '- [['+x.path.split('/').pop().replace(/\.md$/,'')+']]';});out.push({path:ROOT+'/'+folder+'/'+folder+'.md',content:'# '+folder+'\n\n'+(links.join('\n')||'Пока пусто.')+'\n'});});
out.unshift({path:ROOT+'/00 - LIFEOS.md',content:'# LIFEOS\n\nЛичная система целей, действий, знаний и постоянных улучшений.\n\n- [[Tasks/Tasks]]\n- [[Goals/Goals]]\n- [[Habits/Habits]]\n- [[Projects/Projects]]\n- [[Journal/Journal]]\n- [[Knowledge/Knowledge]]\n- [[Calendar/Calendar]]\n- [[Reviews/Reviews]]\n- [[Kaizen/Kaizen]]\n'});return out;}
async function dir(root,path){var cur=root;path.split('/').filter(Boolean).forEach(function(){});for(var part of path.split('/').filter(Boolean))cur=await cur.getDirectoryHandle(part,{create:true});return cur;}
async function write(root,path,content){var p=path.split('/'),name=p.pop(),d=await dir(root,p.join('/')),h=await d.getFileHandle(name,{create:true});try{var existing=await h.getFile();if(await existing.text()===content)return false;}catch(e){}var w=await h.createWritable();await w.write(content);await w.close();return true;}
async function readDir(d,prefix,files){for await(var e of d.values()){if(e.kind==='directory')await readDir(e,prefix+'/'+e.name,files);else if(e.kind==='file'&&e.name.toLowerCase().endsWith('.md')){var f=await e.getFile();if(f.size<=MAX)files.push({path:prefix+'/'+e.name,content:await f.text(),lastModified:f.lastModified});}}return files;}
function frontmatter(raw){var m=String(raw||'').match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);if(!m)return null;var f={};m[1].split('\n').forEach(function(l){var x=l.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);if(x){try{f[x[1]]=JSON.parse(x[2]);}catch(e){f[x[1]]=x[2].replace(/^["']|["']$/g,'');}}});return {f:f,body:String(raw).slice(m[0].length)};}
function decode(file){
var p=frontmatter(file.content);if(!p||!(p.f.lifeos===true||p.f.lifeos==='true'))return null;
var f=p.f,body=p.body.replace(/\n*<!-- LIFEOS_DATA:[\s\S]*? -->\s*$/,'').trim(),m=file.content.match(/<!-- LIFEOS_DATA:([A-Za-z0-9+/=]+) -->/),x={};
if(m)try{x=unb64(m[1])||{};}catch(e){}
var original=Object.assign({},x),type=String(f.lifeos_type||''),title=String(f.title||'').trim();original.id=String(f.lifeos_id||original.id||uid());
if(title)x.title=title;var clean=body.replace(/^#\s+[^\n]*\n*/,'').trim();
if(clean){if('body'in x)x.body=clean;else if('text'in x)x.text=clean;else x.body=clean;}
if(f.status)x.status=f.status;if(f.priority)x.priority=f.priority;if(f.due)x.due_date=f.due;
if(f.tags)x.tags=String(f.tags).split(',').map(function(v){return v.trim();}).filter(Boolean);
x.id=String(f.lifeos_id||x.id||uid());
var expected=note(type,original),changed=expected!==String(file.content||''),frontTime=Date.parse(f.lifeos_updated_at||original.updatedAt||original.updated_at||original.createdAt||original.created_at||0)||0,fileTime=Number(file.lastModified||0);
x.updatedAt=new Date(changed?(Math.max(frontTime,fileTime)||Date.now()):(frontTime||fileTime||Date.now())).toISOString();
return {type:type,item:x};
}
function arrayFor(type,s){var map={task:'tasks',goal:Array.isArray(s.customGoals)?'customGoals':'goals',habit:'habits',project:'projects',journal:'journalEntries',knowledge:'secondBrainItems',calendar:'calendarEvents',note:'customNotes'};
if(type==='review'){s.weeklyReview=s.weeklyReview||{history:[]};return s.weeklyReview.history||(s.weeklyReview.history=[]);}
if(type==='kaizen'){s.kaizen=s.kaizen||{entries:[]};return s.kaizen.entries||(s.kaizen.entries=[]);}
var k=map[type];if(!k)return null;return Array.isArray(s[k])?s[k]:(s[k]=[]);}
function merge(files){var s=S(),c={added:0,updated:0,ignored:0};files.forEach(function(file){var d;try{d=decode(file);}catch(e){c.ignored++;return;}if(!d){c.ignored++;return;}var a=arrayFor(d.type,s);if(!a){c.ignored++;return;}var id=String(d.item.id||d.item.date||''),i=a.findIndex(function(x){return String(x.id||x.date||'')===id;});if(i<0){a.push(d.item);c.added++;}else{var old=a[i],ot=Date.parse(old.updatedAt||old.updated_at||old.createdAt||old.created_at||0)||0,nt=Date.parse(d.item.updatedAt||0)||0;if(nt>=ot){a[i]=Object.assign({},old,d.item);c.updated++;}else c.ignored++;}});return c;}
async function connect(){if(!window.showDirectoryPicker)throw Error('Этот браузер не поддерживает выбор папки. Используй Markdown-обмен.');var h=await window.showDirectoryPicker({id:'lifeos-obsidian',mode:'readwrite'});if(!await permission(h))throw Error('Не выдано разрешение на Vault');await storeHandle(h);var b=B();b.vaultName=h.name;S().obsidianVaultName=h.name;S().integrations.obsidian.vault=h.name;S().integrations.obsidian.connected=true;save();toast('Vault подключён: '+h.name,'success');render();}
async function sync(){
if(SYNCING)throw Error('Синхронизация уже выполняется');SYNCING=true;
try{
var h=await loadHandle();if(!h)throw Error('Сначала подключи папку Vault');if(!await permission(h))throw Error('Нет разрешения на чтение и запись');
var bridge=B(),root=await h.getDirectoryHandle(bridge.folder||ROOT,{create:true}),files=await readDir(root,bridge.folder||ROOT,[]),c=merge(files),notes=collect(),n=0;
for(var x of notes)if(await write(h,x.path,x.content))n++;
bridge.lastSync=new Date().toISOString();bridge.lastImport=bridge.lastSync;bridge.lastExport=bridge.lastSync;
S().integrations.obsidian.connected=true;S().integrations.obsidian.lastSync=bridge.lastSync;
if(!save())throw Error('Не удалось сохранить данные LIFEOS');
return {counts:c,written:n};
}finally{SYNCING=false;}
}
function download(name,content,type){var u=URL.createObjectURL(new Blob([content],{type:type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(u);},1200);}
function exportMd(){var pack=collect().map(function(x){return '<!-- FILE: '+x.path+' -->\n'+x.content;}).join('\n\n');download('LIFEOS-Obsidian-'+new Date().toISOString().slice(0,10)+'.md',pack,'text/markdown;charset=utf-8');B().lastExport=new Date().toISOString();save();toast('Markdown-пакет подготовлен','success');}
function backup(){download('LIFEOS-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({format:'life-os-backup',version:1,exportedAt:new Date().toISOString(),data:S()},null,2),'application/json');toast('Полная копия скачана','success');}
function importFiles(files){var all=Array.from(files||[]),md=[],json=all.find(function(f){return /\.json$/i.test(f.name);});if(!all.length)return;Promise.all(all.filter(function(f){return f.size<=MAX;}).map(function(f){return f.text().then(function(content){if(/\.md$/i.test(f.name)){var re=/<!-- FILE: ([^>]+) -->\s*\n([\s\S]*?)(?=\n<!-- FILE: |$)/g,m,found=false;while((m=re.exec(content))){md.push({path:m[1],content:m[2],lastModified:f.lastModified});found=true;}if(!found)md.push({path:f.name,content:content,lastModified:f.lastModified});}else if(/\.txt$/i.test(f.name))md.push({path:f.name,content:content,lastModified:f.lastModified});});})).then(function(){var c={added:0,updated:0,ignored:0};if(json){return json.text().then(function(raw){var p=JSON.parse(raw),incoming=p&&p.format==='life-os-backup'?p.data:p;if(!incoming||typeof incoming!=='object'||Array.isArray(incoming))throw Error('Неверный JSON');var s=S();['tasks','customGoals','goals','habits','projects','journalEntries','secondBrainItems','calendarEvents','customNotes'].forEach(function(k){if(!Array.isArray(incoming[k]))return;if(!Array.isArray(s[k]))s[k]=[];incoming[k].forEach(function(x){var id=String(x.id||x.date||x.title||'');if(id&&!s[k].some(function(y){return String(y.id||y.date||y.title||'')===id;})){s[k].push(x);c.added++;}});});});} }).then(function(){var m=merge(md);c.added+=m.added;c.updated+=m.updated;c.ignored+=m.ignored;B().lastImport=new Date().toISOString();if(!save())throw Error('Не удалось сохранить импорт');toast('Импорт: '+c.added+' новых, '+c.updated+' обновлено','success');render();}).catch(function(e){toast('Ошибка импорта: '+e.message,'error');});}
function openVault(){var n=String(S().obsidianVaultName||B().vaultName||'').trim();if(!n){toast('Сначала укажи имя Vault','warning');return;}location.href='obsidian://open?vault='+encodeURIComponent(n);}
function sendSummary(){
 var s=S(),vault=String(s.obsidianVaultName||B().vaultName||'').trim();
 if(!vault){toast('Сначала укажи имя Vault','warning');return;}
 var active=(s.tasks||[]).filter(function(x){return x.status!=='completed';}).slice(0,5);
 var lines=['# LIFEOS · '+new Date().toLocaleDateString('ru-RU'),'','Активные задачи: '+(s.tasks||[]).filter(function(x){return x.status!=='completed';}).length,'Привычки: '+(s.habits||[]).length,'Проекты: '+(s.projects||[]).length,'','## Фокус',active.map(function(x){return '- [ ] '+x.title;}).join('\n')||'Нет активных задач'];
 var content=lines.join('\n');
 location.href='obsidian://lifeos-note?file='+encodeURIComponent(ROOT+'/Inbox/LIFEOS-'+new Date().toISOString().slice(0,10)+'.md')+'&content='+encodeURIComponent(content);
}
function saveKnowledge(){var t=document.getElementById('lifeosObsidianTitle'),body=document.getElementById('lifeosObsidianBody'),tags=document.getElementById('lifeosObsidianTags');if(!t||!body||!t.value.trim()||!body.value.trim()){toast('Заполни заголовок и содержание','warning');return;}var s=S();if(!Array.isArray(s.secondBrainItems))s.secondBrainItems=[];s.secondBrainItems.push({id:uid(),title:t.value.trim(),body:body.value.trim(),tags:(tags.value||'').split(',').map(function(x){return x.trim();}).filter(Boolean),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),source:'lifeos'});if(!save()){toast('Не удалось сохранить','error');return;}toast('Знание сохранено','success');render();}
function render(){
var app=document.getElementById('app');if(!app)return;var s=S(),b=B(),ok=!!(s.integrations&&s.integrations.obsidian&&s.integrations.obsidian.connected),last=b.lastSync?new Date(b.lastSync).toLocaleString('ru-RU'):'Ещё не синхронизировалось',picker=!!window.showDirectoryPicker;
var html='<div class="page lifeos-obsidian-page"><header class="lifeos-page-heading"><div><div class="lifeos-eyebrow">KNOWLEDGE SYSTEM</div><h1>Второй мозг</h1><p>Общая база знаний LIFEOS и Obsidian. Локально, с контролем доступа.</p></div><span class="lifeos-status '+(ok?'is-connected':'')+'">'+(ok?'Подключено':'Не подключено')+'</span></header>';
html+='<section class="lifeos-panel"><div class="lifeos-panel-head"><div><div class="lifeos-eyebrow">VAULT CONNECTION</div><h2>Подключение Vault</h2></div></div><p class="lifeos-muted">'+(picker?'Выбери папку Vault. После разрешения LIFEOS сможет читать и записывать Markdown напрямую.':'Прямой доступ к папкам не поддерживается. Используй перенос Markdown/JSON и Obsidian URI.')+'</p><div class="lifeos-actions"><button class="lifeos-button primary" onclick="lifeosObsidianConnect()" '+(!picker?'disabled':'')+'>Подключить папку</button><button class="lifeos-button" onclick="lifeosObsidianSync()">Синхронизировать</button></div><div class="lifeos-sync-meta"><span>Последняя синхронизация</span><strong>'+esc(last)+'</strong></div></section>';
html+='<section class="lifeos-panel"><div class="lifeos-panel-head"><div><div class="lifeos-eyebrow">PORTABLE EXCHANGE</div><h2>Обмен файлами</h2></div></div><p class="lifeos-muted">Android / Telegram WebView: экспортируй Markdown-пакет в Vault или импортируй заметки обратно. JSON содержит полную резервную копию.</p><div class="lifeos-actions"><button class="lifeos-button primary" onclick="lifeosObsidianExport()">Экспорт Markdown</button><button class="lifeos-button" onclick="lifeosObsidianImport()">Импорт файлов</button><button class="lifeos-button subtle" onclick="lifeosObsidianBackup()">Полная копия JSON</button></div><div class="lifeos-actions"><button class="lifeos-button subtle" onclick="lifeosObsidianOpen()">Открыть Obsidian</button><button class="lifeos-button subtle" onclick="lifeosObsidianSummary()">Создать заметку в Obsidian</button></div></section>';
html+='<section class="lifeos-panel"><div class="lifeos-panel-head"><div><div class="lifeos-eyebrow">CONNECTED DATA</div><h2>Разделы LIFEOS</h2></div></div><div class="lifeos-data-grid">';
[['Задачи',(s.tasks||[]).length],['Цели',(s.customGoals||s.goals||[]).length],['Привычки',(s.habits||[]).length],['Проекты',(s.projects||[]).length],['Дневник',(s.journalEntries||[]).length],['Знания',(s.secondBrainItems||[]).length],['События',(s.calendarEvents||[]).length],['Кайдзен',(s.kaizen&&s.kaizen.entries||[]).length]].forEach(function(x){html+='<div class="lifeos-data-item"><strong>'+x[1]+'</strong><span>'+x[0]+'</span></div>';});
html+='</div><p class="lifeos-muted small">Записи объединяются по ID. Более свежая версия обновляет старую. Чужие файлы Vault не удаляются.</p></section>';
html+='<section class="lifeos-panel"><div class="lifeos-panel-head"><div><div class="lifeos-eyebrow">CAPTURE</div><h2>Быстрая заметка</h2></div></div><label class="lifeos-field"><span>Заголовок</span><input id="lifeosObsidianTitle" maxlength="140" placeholder="Идея, вывод, наблюдение"></label><label class="lifeos-field"><span>Содержание</span><textarea id="lifeosObsidianBody" rows="4" maxlength="8000" placeholder="Что важно запомнить и применить?"></textarea></label><label class="lifeos-field"><span>Теги</span><input id="lifeosObsidianTags" maxlength="300" placeholder="кайдзен, обучение, идеи"></label><button class="lifeos-button primary" onclick="lifeosObsidianSaveNote()">Сохранить знание</button><div class="lifeos-knowledge-list">'+(s.secondBrainItems||[]).slice(-5).reverse().map(function(x){return '<article><strong>'+esc(x.title||'Без названия')+'</strong><p>'+esc(x.body||'')+'</p></article>';}).join('')+'</div></section><input id="lifeosObsidianFiles" type="file" accept=".md,.json,.txt" multiple hidden onchange="lifeosObsidianFilesSelected(this.files)"></div>';
app.innerHTML=html;
}

window.addEventListener('lifeos:saved',function(){
 if(SYNCING||!window.showDirectoryPicker)return;
 if(AUTO_SYNC_TIMER)clearTimeout(AUTO_SYNC_TIMER);
 AUTO_SYNC_TIMER=setTimeout(async function(){
  try{var h=await loadHandle();if(!h)return;var p=await h.queryPermission({mode:'readwrite'});if(p!=='granted')return;await sync();}
  catch(e){console.debug('[LIFEOS Obsidian auto-sync]',e);}
 },1400);
});
window.lifeosObsidianConnect=function(){connect().catch(function(e){toast(e.message||'Ошибка подключения','error');});};
window.lifeosObsidianSync=function(){sync().then(function(r){toast('Импортировано '+(r.counts.added+r.counts.updated)+', записано '+r.written,'success');render();}).catch(function(e){toast(e.message||'Ошибка синхронизации','error');});};
window.lifeosObsidianExport=exportMd;window.lifeosObsidianImport=function(){var i=document.getElementById('lifeosObsidianFiles');if(i)i.click();};
window.lifeosObsidianBackup=backup;window.lifeosObsidianOpen=openVault;window.lifeosObsidianSummary=sendSummary;window.lifeosObsidianSaveNote=saveKnowledge;
window.lifeosObsidianFilesSelected=importFiles;window.renderObsidianIntegration=render;window.renderObsidian=render;
window.LifeOSObsidianBridge={collectNotes:collect,parseFrontmatter:frontmatter,decodeNote:decode,mergeNotes:merge,connectVault:connect,syncVault:sync};
})();