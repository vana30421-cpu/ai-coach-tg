'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('lifeos-cognitive-exercises.js','utf8');
const app=fs.readFileSync('app.js','utf8');
const index=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const input={value:'',focus(){}};
const context={window:{state:{},save(){this.saved=true;},openSheet(title,html){this.lastSheet={title,html};}},document:{getElementById(id){return id==='cognitiveAnswer'?input:null;}}};
vm.runInNewContext(source,context,{timeout:1000});
const catalog=context.window.LIFEOS_COGNITIVE_EXERCISES;

test('catalog contains 50 unique complete practical exercises in 10 domains',()=>{
 assert.equal(catalog.length,50);
 assert.equal(new Set(catalog.map(x=>x.id)).size,50);
 assert.equal(context.window.LIFEOS_COGNITIVE_CATEGORIES.length,11);
 assert.equal(new Set(catalog.map(x=>x.category)).size,10);
 for(const x of catalog)assert.ok(x.id&&x.title&&x.category&&x.skill&&x.task&&x.explanation);
 assert.ok(catalog.every(x=>x.open||typeof x.answer==='string'));
});

test('memory and reasoning exercises provide varied interaction prompts',()=>{
 assert.ok(catalog.filter(x=>x.display).length>=5);
 assert.ok(catalog.some(x=>x.category==='Логика'));
 assert.ok(catalog.some(x=>x.category==='Внимание'));
 assert.ok(catalog.some(x=>x.category==='Пространство'));
 assert.ok(catalog.some(x=>x.category==='Планирование'));
});

test('answer submission persists attempt and marks correctly solved exercise',()=>{
 context.window.startCognitiveExercise('math-01');
 input.value='65';
 context.window.submitCognitiveExercise('math-01');
 assert.equal(context.window.state.cognitiveExerciseProgress.completed['math-01'],true);
 assert.equal(context.window.state.cognitiveExerciseProgress.attempts.length,1);
 assert.equal(context.window.saved,true);
 assert.match(context.window.lastSheet.html,/Верно/);
});

test('wrong answers are recorded without falsely marking mastery',()=>{
 context.window.startCognitiveExercise('math-02');
 input.value='111';
 context.window.submitCognitiveExercise('math-02');
 assert.equal(context.window.state.cognitiveExerciseProgress.completed['math-02'],undefined);
 assert.equal(context.window.state.cognitiveExerciseProgress.attempts.length,2);
 assert.match(context.window.lastSheet.html,/112/);
});

test('real memory screen links to catalog and new script is loaded and cached offline',()=>{
 assert.ok(app.includes("onclick=\\\"navigate(\\\\'cognitive\\\\')\\\""));
 assert.ok(app.includes("cognitive: window.renderCognitiveExercises"));
 assert.ok(app.includes('50 когнитивных упражнений'));
 assert.ok(app.includes("navigate(\\'cognitive\\')"));
 assert.ok(app.includes('50 разных практических заданий'));
 assert.ok(index.includes('lifeos-cognitive-exercises.js?v=20261213-2'));
 assert.ok(index.indexOf('lifeos-cognitive-exercises.js?v=20261213-2')<index.indexOf('app.js?v=20261213-2'));
 assert.ok(index.includes('LIFEOS-20261213-2'));
 assert.ok(sw.includes("const CACHE='life-os-v218'"));
 assert.ok(sw.includes("'./lifeos-cognitive-exercises.js'"));
});
