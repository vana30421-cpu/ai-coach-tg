'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=(name)=>fs.readFileSync(path.join(root,name),'utf8');
test('knowledge implementation loop is loaded, routed and cached offline',()=>{
 const html=read('index.html'),app=read('app.js'),sw=read('sw.js'),module=read('lifeos-implementation-loop.js');
 assert.ok(html.includes('lifeos-implementation-loop.js'));
 assert.ok(app.includes("implementation: window.renderImplementation"));
 assert.ok(sw.includes('./lifeos-implementation-loop.js'));
 assert.ok(module.includes('lifeOSImplementationCaptureExisting'));
 assert.ok(module.includes('lifeOSImplementationApply'));
 assert.ok(module.includes('lifeOSImplementationReview'));
 assert.ok(module.includes('lifeNoticeRefresh'));
 assert.match(module,/Нашёл|Нашёл/);
});
