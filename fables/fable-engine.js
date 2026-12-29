/* TEN CURSED FABLES — story engine (vanilla JS, no dependencies)
   State shape (localStorage key mt_fable_<slug>):
   { v: 1, slug, node, path: [nodeId...], clues: [clueId...], done: bool, ending: id|null } */
(function () {
  'use strict';
  var root = document.getElementById('fable-stage');
  if (!root) return;
  var slug = root.getAttribute('data-fable');
  var data = (window.FABLES || {})[slug];
  if (!data || !data.nodes || !data.start) return;

  var stage = root;
  var bar = document.getElementById('fable-progress');
  var clueBox = document.getElementById('fable-clue');
  var clueList = document.getElementById('fable-clues');
  var storeKey = 'mt_fable_' + slug;
  var STATE_VERSION = 1;

  /* ---------- known clue ids (only those reachable from real choices) ---------- */
  var ALL_CLUES = [];
  Object.keys(data.nodes).forEach(function (k) {
    (data.nodes[k].c || []).forEach(function (c) {
      if (c && c[2] && c[2].clue && ALL_CLUES.indexOf(c[2].clue) === -1) ALL_CLUES.push(c[2].clue);
    });
  });

  /* ---------- longest path from start to an ending (for progress) ---------- */
  var maxDepth = 1;
  (function computeDepth() {
    var memo = {};
    function depth(id, seen) {
      if (memo[id] !== undefined) return memo[id];
      if (seen[id]) return 0; /* cycle guard */
      var node = data.nodes[id];
      if (!node) return 0;
      seen[id] = true;
      var best = 0;
      (node.c || []).forEach(function (c) {
        var to = c && c[1];
        if (!to) return;
        if (data.endings && data.endings[to]) best = Math.max(best, 1);
        else if (data.nodes[to]) best = Math.max(best, 1 + depth(to, seen));
      });
      delete seen[id];
      memo[id] = best;
      return best;
    }
    maxDepth = Math.max(1, depth(data.start, {}));
  })();

  /* ---------- state ---------- */
  var state = { v: STATE_VERSION, slug: slug, node: data.start, path: [], clues: [], done: false, ending: null };
  var busy = false;

  function validNode(id) { return typeof id === 'string' && !!data.nodes[id]; }
  function validEnding(id) { return typeof id === 'string' && !!(data.endings && data.endings[id]); }

  function sanitize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var s = { v: STATE_VERSION, slug: slug, node: data.start, path: [], clues: [], done: false, ending: null };
    if (Array.isArray(raw.clues)) {
      raw.clues.forEach(function (c) {
        if (typeof c === 'string' && ALL_CLUES.indexOf(c) !== -1 && s.clues.indexOf(c) === -1) s.clues.push(c);
      });
    }
    if (Array.isArray(raw.path)) {
      raw.path.forEach(function (n) { if (validNode(n)) s.path.push(n); });
    }
    if (raw.done === true && validEnding(raw.ending)) {
      s.done = true;
      s.ending = raw.ending;
      s.node = validNode(raw.node) ? raw.node : (s.path[s.path.length - 1] || data.start);
    } else if (validNode(raw.node)) {
      s.node = raw.node;
      if (!s.path.length || s.path[s.path.length - 1] !== s.node) s.path.push(s.node);
    } else if (s.path.length) {
      s.node = s.path[s.path.length - 1];
    }
    return s;
  }

  function load() {
    try {
      var raw = localStorage.getItem(storeKey);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      var clean = sanitize(parsed);
      if (clean) state = clean;
    } catch (e) {
      /* corrupt or unavailable storage: start fresh, do not crash */
      state = { v: STATE_VERSION, slug: slug, node: data.start, path: [], clues: [], done: false, ending: null };
    }
  }

  function save() {
    try {
      localStorage.setItem(storeKey, JSON.stringify({
        v: STATE_VERSION, slug: slug, node: state.node, path: state.path,
        clues: state.clues, done: state.done, ending: state.ending
      }));
    } catch (e) { /* storage full or blocked: keep playing in memory */ }
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------- rendering ---------- */
  function renderClues() {
    if (!clueList) return;
    if (!ALL_CLUES.length) { clueList.innerHTML = ''; return; }
    var html = ALL_CLUES.map(function (id) {
      var got = state.clues.indexOf(id) !== -1;
      return '<span class="' + (got ? 'got' : '') + '">' + (got ? '✦ ' + esc(id.replace(/-/g, ' ')) : '✧ hidden clue') + '</span>';
    }).join('');
    if (state.clues.length) {
      html += '<button type="button" class="fable-clue-reset" id="fable-clue-reset">Reset clues</button>';
    }
    clueList.innerHTML = html;
    var rb = document.getElementById('fable-clue-reset');
    if (rb) rb.addEventListener('click', resetClues);
  }

  function resetClues() {
    state.clues = [];
    save();
    if (clueBox) { clueBox.classList.remove('show'); clueBox.textContent = ''; }
    renderClues();
  }

  function renderProgress() {
    if (!bar) return;
    var total = maxDepth;
    var n = Math.min(Math.max(0, state.path.length - 1), total);
    if (state.done) n = total;
    var html = '';
    for (var i = 0; i < total; i++) html += '<i class="' + (i < n ? 'on' : '') + '"></i>';
    bar.innerHTML = html;
    bar.setAttribute('aria-label', 'Story progress: step ' + n + ' of ' + total);
  }

  function showClue(id) {
    if (!clueBox || !id) return;
    var isNew = state.clues.indexOf(id) === -1;
    if (isNew) state.clues.push(id);
    save();
    clueBox.textContent = (isNew ? '✦ Clue found: ' : '✦ Clue already found: ') + id.replace(/-/g, ' ');
    clueBox.classList.add('show');
    renderClues();
  }

  function renderBroken(msg) {
    stage.innerHTML = '<div class="fable-ending"><span class="kind">Lost page</span>' +
      '<h2>The page has gone missing</h2>' +
      '<p>' + esc(msg || 'This part of the fable could not be found.') + '</p>' +
      '<div class="fable-actions">' +
      '<button type="button" class="fable-btn solid" id="fable-restart">Read again</button>' +
      '<a class="fable-btn" href="index.html">All ten fables</a>' +
      '</div></div>';
    var r = document.getElementById('fable-restart');
    if (r) r.addEventListener('click', restart);
  }

  function renderNode(id) {
    var node = data.nodes[id];
    if (!node) { renderBroken('The story node "' + id + '" does not exist.'); return; }
    state.node = id;
    state.done = false;
    state.ending = null;
    if (state.path[state.path.length - 1] !== id) state.path.push(id);
    save();
    renderProgress();

    var text = esc(node.t || '');
    text = text.replace(/^(\S)/, '<span class="drop">$1</span>');
    var html = '<p class="fable-text">' + text + '</p><div class="fable-choices">';
    var choices = node.c || [];
    if (!choices.length) {
      html += '<p class="fable-text">The path ends here without a choice.</p>';
    }
    choices.forEach(function (c, i) {
      html += '<button type="button" class="fable-choice" data-go="' + esc(c[1]) + '" data-clue="' + esc((c[2] && c[2].clue) || '') + '">' +
        '<b>' + String.fromCharCode(65 + i) + '</b><span>' + esc(c[0]) + '</span></button>';
    });
    html += '</div>';
    stage.innerHTML = html;

    stage.querySelectorAll('.fable-choice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (busy) return;
        busy = true;
        var clue = btn.getAttribute('data-clue');
        if (clue) showClue(clue);
        var go = btn.getAttribute('data-go');
        if (validEnding(go)) renderEnding(go);
        else if (validNode(go)) renderNode(go);
        else renderBroken('The choice led to a page that is not in this fable.');
        busy = false;
        try { stage.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { stage.scrollIntoView(); }
      });
    });
  }

  /* ---------- archive history (read by archive/archive.js) ---------- */
  function recordHistory(endingId) {
    try {
      var raw = localStorage.getItem('mt_archive_history');
      var list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) list = [];
      list = list.filter(function (r) { return r && typeof r === 'object' && r.slug !== slug; });
      list.unshift({ slug: slug, ending: endingId, at: new Date().toISOString() });
      localStorage.setItem('mt_archive_history', JSON.stringify(list.slice(0, 60)));
      /* permanent collection of endings found (survives "Read again") */
      var cRaw = localStorage.getItem('mt_archive_endings');
      var col = cRaw ? JSON.parse(cRaw) : {};
      if (!col || typeof col !== 'object' || Array.isArray(col)) col = {};
      if (!Array.isArray(col[slug])) col[slug] = [];
      if (col[slug].indexOf(endingId) === -1) col[slug].push(endingId);
      localStorage.setItem('mt_archive_endings', JSON.stringify(col));
    } catch (e) { /* storage unavailable: archive history simply not recorded */ }
  }

  function renderEnding(id) {
    var e = data.endings && data.endings[id];
    if (!e) { renderBroken('That ending could not be found.'); return; }
    state.done = true;
    state.ending = id;
    save();
    recordHistory(id);
    renderProgress();
    var html = '<div class="fable-ending"><span class="kind">' + esc(e.kind || '') + ' ending</span>' +
      '<h2>' + esc(e.title || '') + '</h2>' +
      '<p>' + esc(e.text || '') + '</p>' +
      '<p class="fable-moral">' + esc(e.moral || '') + '</p>' +
      '<div class="fable-actions">' +
      '<button type="button" class="fable-btn solid" id="fable-restart">Read again</button>' +
      '<a class="fable-btn" href="index.html">All ten fables</a>' +
      '<a class="fable-btn" href="../amelie/index.html">Ask Miss Amelie</a>' +
      '<a class="fable-btn" href="../archive/index.html">Midnight Archive</a>' +
      '</div></div>';
    stage.innerHTML = html;
    var r = document.getElementById('fable-restart');
    if (r) r.addEventListener('click', restart);
  }

  function restart() {
    state.node = data.start;
    state.path = [];
    state.done = false;
    state.ending = null;
    save();
    if (clueBox) { clueBox.classList.remove('show'); clueBox.textContent = ''; }
    renderNode(data.start);
    try { stage.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { stage.scrollIntoView(); }
  }

  /* ---------- boot ---------- */
  load();
  renderClues();
  if (state.done && validEnding(state.ending)) renderEnding(state.ending);
  else if (validNode(state.node)) renderNode(state.node);
  else renderNode(data.start);
})();
