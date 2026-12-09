const { Plugin, Notice, normalizePath } = require('obsidian');
module.exports = class LifeOSBridgePlugin extends Plugin {
 async onload() {
  this.addCommand({id:'create-vault-structure',name:'LIFEOS: create vault structure',callback:async()=>{
   const folders=['LIFEOS','LIFEOS/Tasks','LIFEOS/Goals','LIFEOS/Habits','LIFEOS/Projects','LIFEOS/Journal','LIFEOS/Knowledge','LIFEOS/Calendar','LIFEOS/Reviews','LIFEOS/Kaizen','LIFEOS/Travel','LIFEOS/Inbox'];
   for(const folder of folders)if(!(await this.app.vault.adapter.exists(folder)))await this.app.vault.createFolder(folder);
   const path='LIFEOS/00 - LIFEOS.md';
   if(!(await this.app.vault.adapter.exists(path)))await this.app.vault.create(path,'# LIFEOS\n\nЛичная система целей, действий, знаний и постоянных улучшений.\n\n- [[Tasks/Tasks]]\n- [[Goals/Goals]]\n- [[Habits/Habits]]\n- [[Projects/Projects]]\n- [[Journal/Journal]]\n- [[Knowledge/Knowledge]]\n- [[Calendar/Calendar]]\n- [[Reviews/Reviews]]\n- [[Kaizen/Kaizen]]\n- [[Travel/Travel]]\n');
   new Notice('Структура LIFEOS создана в Vault.');
  }});
  this.addCommand({id:'open-dashboard',name:'LIFEOS: open dashboard note',callback:async()=>{
   const path='LIFEOS/00 - LIFEOS.md';let file=this.app.vault.getAbstractFileByPath(path);
   if(!file){await this.app.vault.create(path,'# LIFEOS\n\nСоздай структуру командой LIFEOS: create vault structure.\n');file=this.app.vault.getAbstractFileByPath(path);}
   if(file)await this.app.workspace.getLeaf(false).openFile(file);
  }});
  this.registerObsidianProtocolHandler('lifeos-note',async(params)=>{
   try{
    const path=normalizePath(String(params.file||'LIFEOS/Inbox/Quick note.md'));
    if(!path.startsWith('LIFEOS/')||path.split('/').some(part=>part==='..')){new Notice('LIFEOS: запись за пределы папки запрещена.');return;}
    const content=String(params.content||'');if(content.length>20000){new Notice('LIFEOS: заметка слишком большая; используй импорт Markdown.');return;}
    const parts=path.split('/'),name=parts.pop();let folder='';
    for(const part of parts){folder=folder?folder+'/'+part:part;if(!(await this.app.vault.adapter.exists(folder)))await this.app.vault.createFolder(folder);}
    const full=folder+'/'+name;
    if(await this.app.vault.adapter.exists(full))await this.app.vault.adapter.write(full,content);else await this.app.vault.create(full,content);
    new Notice('Заметка LIFEOS сохранена в Vault.');
   }catch(error){console.error('[LIFEOS Obsidian bridge]',error);new Notice('LIFEOS: не удалось записать заметку.');}
  });
 }
};