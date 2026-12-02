'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const moduleSource=fs.readFileSync('lifeos-director.js','utf8');
const index=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
test('director growth lab is loaded and cached offline',()=>{
 assert.match(index,/lifeos-director\.js\?v=\d+/);
 assert.ok(sw.includes("'./lifeos-director.js'"));
});
test('director adds chess, strategy and practical skill drills without replacing legacy state',()=>{
 for(const id of ['chess','thinking','business','finance','code','math','language','health','communication'])assert.ok(moduleSource.includes("id:'"+id+"'"));
 assert.ok(moduleSource.includes("KEY='lifeos_director_v1'"));
 assert.ok(!moduleSource.includes('localStorage.clear'));
 assert.ok(!moduleSource.includes('removeItem'));
});
test('reminders reuse the existing notification center and disclose background limits',()=>{
 assert.ok(moduleSource.includes('lifeNoticeRefresh'));
 assert.ok(moduleSource.includes('director_'));
 assert.match(moduleSource,/Push backend/);
 assert.ok(moduleSource.includes('n.enabled=true'));
});
test('weekly review is persisted with a bounded history',()=>{
 assert.ok(moduleSource.includes('st.reviews=st.reviews.slice(-52)'));
 assert.ok(moduleSource.includes('data-ld-save-review'));
});
