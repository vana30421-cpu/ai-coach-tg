const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const moduleSource = fs.readFileSync(path.join(root, 'lifeos-productivity-ux.js'), 'utf8');

test('productivity UX module loads after core app and is precached', () => {
  const appIndex = html.indexOf('app.js?v=');
  const uxIndex = html.indexOf('lifeos-productivity-ux.js?v=20261206-1');
  assert.ok(appIndex >= 0);
  assert.ok(uxIndex > appIndex);
  assert.ok(sw.includes('./lifeos-productivity-ux.js'));
  assert.ok(sw.includes("const CACHE='life-os-v215'"));
});

test('task quick add, speech input, and one-tap duration/deadline shortcuts exist', () => {
  assert.match(moduleSource, /lifeosQuickTaskInput/);
  assert.match(moduleSource, /SpeechRecognition/);
  assert.match(moduleSource, /lifeosDurationShortcuts/);
  assert.match(moduleSource, /lifeosDueShortcuts/);
});

test('UI handles narrow screens and long text without changing stored task schema', () => {
  assert.match(moduleSource, /overflow-wrap:anywhere/);
  assert.ok(moduleSource.includes('@media(max-width:420px)'));
  assert.ok(!moduleSource.includes('localStorage.clear'));
  assert.ok(!moduleSource.includes('state.tasks = []'));
});
