const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const moduleSource = fs.readFileSync(path.join(root, 'lifeos-productivity-ux.js'), 'utf8');

test('productivity UX module loads after core app and is precached', () => {
  assert.match(html, /app\.js\?[^"]*\.js/);
  assert.match(html, /lifeos-productivity-ux\.js\?20261206-1/);
  assert.match(sw, /\.\/lifeos-productivity-ux\.js/);
});
test('task quick add, speech input, and one-tap duration/deadline shortcuts exist', () => {
  assert.match(moduleSource, /lifeosQuickTaskInput/);
  assert.match(moduleSource, /SpeechRecognition/);
  assert.match(moduleSource, /lifeosDurationShortcuts/);
  assert.match(moduleSource, /lifeosDueShortcuts/);
});
test('UI handles narrow screens and long text without changing stored task schema', () => {
  assert.match(moduleSource, /overflow-wrap:anywhere/);
  assert.match(moduleSource, /@media\(max-width:420px\)/);
  assert.doesNotMatch(moduleSource, /localStorage\.clear|state\.tasks\s*=\s*\[\]/);
});
