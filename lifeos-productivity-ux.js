/* LIFEOS Productivity UX upgrade — additive, offline-first. */
(function () {
  'use strict';
  var installed = false;
  var observer = null;

  function byId(id) { return document.getElementById(id); }
  function makeButton(label, action, className) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = className || 'btn btn-ghost btn-sm';
    button.textContent = label;
    button.addEventListener('click', action);
    return button;
  }
  function addVoiceControls(root) {
    if (typeof window.attachVoiceAll === 'function') {
      try { window.attachVoiceAll(root && root.id ? root.id : undefined); } catch (error) {}
      return;
    }
    if (!root || !(window.SpeechRecognition || window.webkitSpeechRecognition)) return;
    root.querySelectorAll('input[type="text"],input[type="search"],textarea').forEach(function (field, index) {
      if (field.dataset.lifeosVoice || field.dataset.voiceAttached) return;
      field.dataset.lifeosVoice = '1';
      var button = makeButton('🎤', function () {
        var Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
        var recognition = new Speech();
        recognition.lang = (document.documentElement.lang || 'ru') + '-RU';
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;
        button.textContent = '⏺';
        recognition.onresult = function (event) {
          var transcript = '';
          for (var i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
          if (transcript) {
            field.value = transcript;
            field.dispatchEvent(new Event('input', { bubbles: true }));
          }
        };
        recognition.onerror = function () { button.textContent = '🎤'; };
        recognition.onend = function () { button.textContent = '🎤'; };
        try { recognition.start(); } catch (error) { button.textContent = '🎤'; }
      }, 'lifeos-voice-control');
      field.parentNode.insertBefore(button, field.nextSibling);
    });
  }

  function addTaskQuickEntry(app) {
    if (app.dataset.lifeosQuickTask === '1' || app.dataset.page !== 'tasks') return;
    var page = app.querySelector('.page');
    if (!page) return;
    var header = page.querySelector('.row-between');
    if (!header) return;
    var card = document.createElement('section');
    card.className = 'lifeos-quick-task card';
    card.innerHTML = '<div class="lifeos-quick-task-title">Быстро добавить</div>' +
      '<div class="lifeos-quick-task-row"><input id="lifeosQuickTaskInput" type="text" maxlength="180" placeholder="Например: прочитать 10 страниц" aria-label="Название новой задачи">' +
      '<button type="button" class="lifeos-quick-task-mic" aria-label="Голосовой ввод">🎤</button>' +
      '<button type="button" class="btn btn-primary" id="lifeosQuickTaskCreate">Добавить</button></div>' +
      '<div class="lifeos-quick-task-hint">Enter — создать · голосовой ввод — надиктовать</div>';
    header.insertAdjacentElement('afterend', card);
    app.dataset.lifeosQuickTask = '1';
    var input = byId('lifeosQuickTaskInput');
    if (input) input.dataset.voiceAttached = '1';
    var mic = card.querySelector('.lifeos-quick-task-mic');
    function openEditor() {
      var title = input.value.trim();
      if (!title || typeof window.openEntityEditor !== 'function') return;
      window.openEntityEditor('task', null);
      window.setTimeout(function () {
        var titleField = byId('ent-title');
        if (titleField) { titleField.value = title; titleField.focus(); }
      }, 80);
    }
    byId('lifeosQuickTaskCreate').addEventListener('click', openEditor);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); openEditor(); }
    });
    mic.addEventListener('click', function () {
      var Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Speech) {
        if (typeof window.toast === 'function') window.toast('Голосовой ввод не поддерживается этим браузером', 'warning');
        return;
      }
      var recognition = new Speech();
      recognition.lang = 'ru-RU';
      recognition.interimResults = true;
      mic.textContent = '⏺';
      recognition.onresult = function (event) {
        var transcript = '';
        for (var i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
        if (transcript) input.value = transcript.trim();
      };
      recognition.onerror = function () { mic.textContent = '🎤'; };
      recognition.onend = function () { mic.textContent = '🎤'; input.focus(); };
      try { recognition.start(); } catch (error) { mic.textContent = '🎤'; }
    });
    input.focus({ preventScroll: true });
  }

  function addTaskShortcuts() {
    var duration = byId('ent-time');
    if (duration && !byId('lifeosDurationShortcuts')) {
      var group = document.createElement('div');
      group.id = 'lifeosDurationShortcuts';
      group.className = 'lifeos-shortcuts';
      [5, 10, 15, 25, 30, 45, 60, 90].forEach(function (minutes) {
        group.appendChild(makeButton(minutes + ' мин', function () {
          duration.value = String(minutes);
          duration.dispatchEvent(new Event('input', { bubbles: true }));
        }));
      });
      duration.parentNode.appendChild(group);
    }
    var due = byId('ent-due');
    if (due && !byId('lifeosDueShortcuts')) {
      var groupDue = document.createElement('div');
      groupDue.id = 'lifeosDueShortcuts';
      groupDue.className = 'lifeos-shortcuts';
      [
        ['Сегодня', 0], ['Завтра', 1], ['Через неделю', 7]
      ].forEach(function (item) {
        groupDue.appendChild(makeButton(item[0], function () {
          var date = new Date();
          date.setDate(date.getDate() + item[1]);
          date.setHours(18, 0, 0, 0);
          var local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
          due.value = local.toISOString().slice(0, 16);
          due.dispatchEvent(new Event('input', { bubbles: true }));
        }));
      });
      groupDue.appendChild(makeButton('Без срока', function () { due.value = ''; }));
      due.parentNode.appendChild(groupDue);
    }
    var difficulty = byId('ent-difficulty');
    if (difficulty && !byId('lifeosDifficultyShortcuts')) {
      var groupDifficulty = document.createElement('div');
      groupDifficulty.id = 'lifeosDifficultyShortcuts';
      groupDifficulty.className = 'lifeos-shortcuts';
      [1, 2, 3, 4, 5].forEach(function (level) {
        groupDifficulty.appendChild(makeButton('●'.repeat(level), function () {
          difficulty.value = String(level);
          difficulty.dispatchEvent(new Event('change', { bubbles: true }));
        }));
      });
      difficulty.parentNode.appendChild(groupDifficulty);
    }
  }

  function enhance() {
    var app = byId('app');
    if (!app) return;
    if (app.dataset.page !== 'tasks') app.dataset.lifeosQuickTask = '';
    addTaskQuickEntry(app);
    addTaskShortcuts();
    addVoiceControls(document);
  }

  function installStyles() {
    if (byId('lifeosProductivityStyles')) return;
    var style = document.createElement('style');
    style.id = 'lifeosProductivityStyles';
    style.textContent = [
      '.lifeos-quick-task{margin:0 0 14px;padding:14px;min-width:0;overflow:hidden}',
      '.lifeos-quick-task-title{font-weight:700;margin-bottom:10px}',
      '.lifeos-quick-task-row{display:flex;align-items:center;gap:8px;min-width:0}',
      '.lifeos-quick-task-row input{flex:1;min-width:0;width:100%;padding-right:10px}',
      '.lifeos-quick-task-row button{flex-shrink:0;white-space:nowrap}',
      '.lifeos-quick-task-mic{width:42px;height:42px;border-radius:14px;border:1px solid var(--glass-border);background:var(--glass-2);color:var(--text);font-size:18px}',
      '.lifeos-quick-task-hint{font-size:11px;color:var(--text-3);margin-top:8px}',
      '.lifeos-shortcuts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
      '.lifeos-shortcuts button{min-height:34px;padding:6px 10px}',
      '.lifeos-voice-control{display:inline-grid;place-items:center;min-width:36px;min-height:36px;margin:4px;border:1px solid var(--glass-border);border-radius:12px;background:var(--glass-2);color:var(--text);font-size:16px}',
      '#app,#app *{min-width:0}',
      '#app .task-title,#app .task-meta,#app .card,#app .field{overflow-wrap:anywhere;word-break:normal}',
      '#app input,#app textarea,#app select{max-width:100%;box-sizing:border-box}',
      '@media(max-width:420px){.lifeos-quick-task-row{flex-wrap:wrap}.lifeos-quick-task-row input{flex-basis:100%}.lifeos-quick-task-row button{flex:1}.lifeos-shortcuts button{flex:0 0 auto}}'
    ].join('');
    document.head.appendChild(style);
  }

  function init() {
    if (installed) return;
    installed = true;
    installStyles();
    enhance();
    if (window.MutationObserver) {
      observer = new MutationObserver(function () {
        if (observer) observer.disconnect();
        enhance();
        if (observer) observer.observe(document.body, { childList: true, subtree: true });
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('pageshow', enhance);
    window.addEventListener('lifeos:saved', enhance);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
  window.LIFEOS_PRODUCTIVITY_UX = { enhance: enhance, voiceSupported: function () { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); } };
})();
