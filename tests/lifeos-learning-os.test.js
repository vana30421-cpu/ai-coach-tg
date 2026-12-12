'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('lifeos-learning-os.js','utf8');
const index=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function fixture(){
 const page={children:[],appendChild(node){this.children.push(node);}};
 const app={innerHTML:''};let saved=0,opened='';
 const sandbox={console,Date,Math,Number,String,Array,Object,JSON,RegExp,Promise,
  state:{tasks:[{id:'preserve'}]},document:{readyState:'complete',querySelector(q){return q==='#app .page'?page:null;},getElementById(id){if(id==='app')return app;if(id==='lifeosLearningOSPanel')return page.children.find(x=>x.id===id)||null;if(id==='learningOSResult')return {value:'Практический результат, который можно проверить на деле.'};if(id==='learningOSReflection')return {value:'Что сработало и что нужно улучшить.'};return null;},createElement(){return {innerHTML:'',firstElementChild:{id:'lifeosLearningOSPanel'}};}},
  renderLearning(){page.rendered=true;},save(){saved++;},toast(){},openSheet(title,html){opened=title+html;},closeSheet(){},confirm(){return true;},scrollTo(){},
 };
 sandbox.window=sandbox;vm.createContext(sandbox);vm.runInContext(source,sandbox);
 return {sandbox,page,app,get saved(){return saved;},get opened(){return opened;}};
}
test('learning OS wraps the actual learning renderer and adds a single panel',()=>{
 const f=fixture();f.sandbox.renderLearning();f.sandbox.renderLearning();
 assert.equal(f.page.rendered,true);assert.equal(f.page.children.length,1);
 assert.equal(f.page.children[0].id,'lifeosLearningOSPanel');
});
test('default route contains a 12-week roadmap, skills and prepared sources',()=>{
 const f=fixture(),api=f.sandbox.LIFEOSLearningOS,p=api.activePlan()||api.createPlan({});
 assert.equal(p.weeks.length,12);assert.equal(p.durationDays,90);
 assert.ok(p.weeks.every(w=>w.skills.length&&w.knowledge.length&&w.resourceIds.length&&w.practice&&w.evidence));
 assert.ok(api.resources.length>=8);
 assert.equal(api.progress().total,12);
});
test('weekly practice requires evidence and reflection before completion',()=>{
 const f=fixture(),api=f.sandbox.LIFEOSLearningOS,p=api.createPlan({});
 f.sandbox.document.getElementById=(id)=>({value:id==='learningOSResult'?'Практический результат, который можно проверить на деле.':'Что сработало и что нужно улучшить.'});
 api.saveWeek(1);
 assert.equal(p.weeks[0].status,'completed');assert.match(p.weeks[0].practiceResult,/Практический/);
 assert.equal(api.progress().done,1);assert.ok(f.saved>0);
});
test('resource status is persisted additively without changing existing tasks',()=>{
 const f=fixture(),api=f.sandbox.LIFEOSLearningOS;api.createPlan({});
 api.toggleResource('eef-metacognition');
 assert.equal(f.sandbox.state.learningOS.resourceStatus['eef-metacognition'],'done');
 assert.equal(f.sandbox.state.tasks[0].id,'preserve');
});
test('module is loaded by the real learning route and precached offline',()=>{
 assert.match(index,/lifeos-learning-os\.js\?v=20261212-1/);
 assert.match(sw,/\.\/lifeos-learning-os\.js/);
 assert.match(sw,/life-os-v215/);
});
