const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'sw.js'),'utf8'),bridge=fs.readFileSync(path.join(root,'lifeos-obsidian-bridge.js'),'utf8'),css=fs.readFileSync(path.join(root,'lifeos-design-system.css'),'utf8'),plugin=fs.readFileSync(path.join(root,'obsidian-plugin/main.js'),'utf8'),manifest=JSON.parse(fs.readFileSync(path.join(root,'obsidian-plugin/manifest.json'),'utf8'));
test('Obsidian bridge loads after app and is cached offline',()=>{assert.ok(html.indexOf('app.js?v=')<html.indexOf('lifeos-obsidian-bridge.js?v=20261209-1'));assert.ok(html.includes('lifeos-design-system.css?v=20261209-1'));assert.ok(sw.includes('./lifeos-obsidian-bridge.js'));assert.ok(sw.includes('./lifeos-design-system.css'));assert.match(sw,/life-os-v214/);});
test('bridge supports permissioned bidirectional Vault access and safe merge',()=>{assert.match(bridge,/showDirectoryPicker/);assert.match(bridge,/getDirectoryHandle/);assert.match(bridge,/readDir/);assert.match(bridge,/merge/);assert.match(bridge,/collect/);assert.match(bridge,/lifeos:saved/);assert.match(bridge,/existing\.text\(\)===content/);assert.match(bridge,/secondBrainItems/);assert.match(bridge,/journalEntries/);assert.doesNotMatch(bridge,/localStorage\.clear|state\.tasks\s*=\s*\[\]/);});
test('Obsidian companion plugin limits URI writes to LIFEOS folder',()=>{assert.match(plugin,/registerObsidianProtocolHandler\('lifeos-note'/);assert.match(plugin,/path\.startsWith\('LIFEOS\/'\)/);assert.equal(manifest.id,'lifeos-bridge');assert.equal(manifest.isDesktopOnly,false);});
test('new design system replaces particle clutter with consistent components',()=>{assert.match(css,/#themeEffect/);assert.match(css,/--life-surface/);assert.match(css,/\.lifeos-panel/);});


test('Obsidian notes round-trip and merge edited records without deleting unrelated data', () => {
  const vm = require('node:vm');
  const initial = {
    tasks: [
      {id:'task-1',title:'Старое название',status:'pending',priority:'high',updatedAt:'2026-01-01T00:00:00.000Z'},
      {id:'task-2',title:'Не трогать',status:'pending',updatedAt:'2026-01-01T00:00:00.000Z'}
    ],
    habits:[{id:'habit-1',title:'Чтение',streak:3}],
    projects:[],journalEntries:[],secondBrainItems:[],calendarEvents:[],customGoals:[],customNotes:[]
  };
  const events=[];
  const window={state:initial,uid:()=> 'generated-id',save:()=>true,addEventListener:(name)=>events.push(name)};
  const context={window,document:{getElementById:()=>null},TextEncoder,TextDecoder,btoa,atob,Date,Math,JSON,String,Array,Promise,console,setTimeout,clearTimeout,URL,Blob};
  vm.runInNewContext(bridge,context);
  const api=window.LifeOSObsidianBridge;
  const taskFile=api.collectNotes().find(x=>x.path.includes('/Tasks/task-1'));
  assert.ok(taskFile);
  const original=api.decodeNote({content:taskFile.content,lastModified:Date.parse('2026-01-02T00:00:00.000Z')});
  assert.equal(original.item.title,'Старое название');
  assert.equal(original.item.status,'pending');
  assert.equal(original.item.updatedAt,'2026-01-01T00:00:00.000Z');
  const edited=taskFile.content.replace('title: "Старое название"','title: "Новое название"').replace('# Старое название','# Новое название');
  const counts=api.mergeNotes([{path:taskFile.path,content:edited,lastModified:Date.parse('2026-01-03T00:00:00.000Z')}]);
  assert.equal(counts.updated,1);
  assert.equal(initial.tasks.find(x=>x.id==='task-1').title,'Новое название');
  assert.equal(initial.tasks.find(x=>x.id==='task-2').title,'Не трогать');
  assert.ok(events.includes('lifeos:saved'));
});
