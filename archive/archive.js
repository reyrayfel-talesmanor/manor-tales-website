/* MIDNIGHT ARCHIVE — reads the same localStorage state the fable engine writes.
   No network, no external services. */
(function () {
  'use strict';
  var FABLES = window.FABLES || {};
  var SLUGS = Object.keys(FABLES);
  var HISTORY_KEY = 'mt_archive_history';
  var root = document.getElementById('archive-root');
  if (!root) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }

  function readFable(slug) {
    var s = readJSON('mt_fable_' + slug, null);
    if (!s || typeof s !== 'object') return null;
    var f = FABLES[slug];
    var out = { done: false, ending: null, clues: [], path: [], node: null };
    if (Array.isArray(s.clues)) {
      s.clues.forEach(function (c) { if (typeof c === 'string' && out.clues.indexOf(c) === -1) out.clues.push(c); });
    }
    if (Array.isArray(s.path)) {
      s.path.forEach(function (n) { if (typeof n === 'string') out.path.push(n); });
    }
    if (s.done === true && s.ending && f.endings && f.endings[s.ending]) {
      out.done = true; out.ending = s.ending;
    }
    if (typeof s.node === 'string' && f.nodes && f.nodes[s.node]) out.node = s.node;
    return out;
  }

  function readCollection() {
    var c = readJSON('mt_archive_endings', {});
    if (!c || typeof c !== 'object' || Array.isArray(c)) return {};
    var out = {};
    Object.keys(c).forEach(function (slug) {
      if (!FABLES[slug] || !Array.isArray(c[slug])) return;
      out[slug] = c[slug].filter(function (e) { return FABLES[slug].endings && FABLES[slug].endings[e]; });
    });
    return out;
  }

  function readHistory() {
    var h = readJSON(HISTORY_KEY, []);
    if (!Array.isArray(h)) return [];
    return h.filter(function (r) {
      return r && typeof r === 'object' && typeof r.slug === 'string' && FABLES[r.slug];
    }).slice(0, 60);
  }

  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) { return d.toISOString().slice(0, 10); }
  }

  function render() {
    var states = {};
    var collection = readCollection();
    var totalEndings = 0, foundEndings = 0, totalClues = 0, foundClues = 0;
    var played = 0, finished = 0;

    SLUGS.forEach(function (slug) {
      var f = FABLES[slug];
      var st = readFable(slug) || { done: false, ending: null, clues: [], path: [], node: null };
      states[slug] = st;
      var endings = Object.keys(f.endings || {});
      totalEndings += endings.length;
      var got = (collection[slug] || []).slice();
      if (st.done && st.ending && got.indexOf(st.ending) === -1) got.push(st.ending);
      st.found = got;
      foundEndings += got.length;
      if (st.done) finished += 1;
      if (st.path.length || st.done || st.found.length) played += 1;
      var clueIds = [];
      Object.keys(f.nodes || {}).forEach(function (k) {
        (f.nodes[k].c || []).forEach(function (c) {
          if (c && c[2] && c[2].clue && clueIds.indexOf(c[2].clue) === -1) clueIds.push(c[2].clue);
        });
      });
      totalClues += clueIds.length;
      st.clues.forEach(function (c) { if (clueIds.indexOf(c) !== -1) foundClues += 1; });
    });

    var history = readHistory();

    var html = '';
    html += '<div class="archive-hero">' +
      '<p class="archive-kicker">Midnight Archive</p>' +
      '<h1 class="archive-title">The Midnight Archive</h1>' +
      '<p class="archive-sub">Every ending you have earned, every fable you have opened, kept in the dark where the house can find it. Nothing here leaves this browser.</p>' +
      '<div class="archive-stats">' +
      '<div class="archive-stat"><b>' + foundEndings + ' / ' + totalEndings + '</b><span>Endings found</span></div>' +
      '<div class="archive-stat"><b>' + played + ' / ' + SLUGS.length + '</b><span>Fables opened</span></div>' +
      '<div class="archive-stat"><b>' + finished + ' / ' + SLUGS.length + '</b><span>Fables finished</span></div>' +
      '<div class="archive-stat"><b>' + foundClues + ' / ' + totalClues + '</b><span>Clues found</span></div>' +
      '</div></div>';

    /* fable cards */
    html += '<section class="archive-section"><h2>The Ten Fables</h2>' +
      '<p class="archive-lead">Open a fable to continue where you left it, or begin again.</p><div class="archive-grid">';
    SLUGS.forEach(function (slug) {
      var f = FABLES[slug], st = states[slug];
      var endings = Object.keys(f.endings || {});
      var stateLabel = st.done ? 'Ending found' : (st.path.length ? 'In progress' : (st.found.length ? 'Ending found' : 'Unopened'));
      var stateClass = (st.done || st.found.length) ? 'done' : (st.path.length ? 'progress' : '');
      html += '<a class="archive-card t-' + esc(f.theme || 'brass') + '" href="../fables/' + esc(slug) + '.html">' +
        '<img src="../fables/' + esc(f.img) + '" alt="' + esc(f.alt || f.title) + '" width="1100" height="1100" loading="lazy">' +
        '<div class="archive-card-body">' +
        '<span class="k">' + esc(f.kicker || '') + '</span>' +
        '<h3>' + esc(f.title) + '</h3>' +
        '<span class="state ' + stateClass + '">' + stateLabel + '</span>' +
        '<span class="meta">' + st.found.length + ' of ' + endings.length + ' endings · ' + st.clues.length + ' clue' + (st.clues.length === 1 ? '' : 's') + '</span>' +
        '</div></a>';
    });
    html += '</div></section>';

    /* endings collection */
    html += '<section class="archive-section"><h2>Endings Collection</h2>' +
      '<p class="archive-lead">Locked endings keep their names hidden until you reach them.</p><div class="archive-endings">';
    SLUGS.forEach(function (slug) {
      var f = FABLES[slug], st = states[slug];
      var endings = Object.keys(f.endings || {});
      var got = st.found.length;
      html += '<div class="archive-fable t-' + esc(f.theme || 'brass') + '">' +
        '<h3>' + esc(f.title) + '</h3>' +
        '<p class="count">' + got + ' of ' + endings.length + ' endings found</p>' +
        '<div class="archive-ending-list">';
      endings.forEach(function (eid) {
        var e = f.endings[eid];
        var unlocked = st.found.indexOf(eid) !== -1;
        html += '<div class="archive-ending' + (unlocked ? '' : ' locked') + '">' +
          '<span class="mark" aria-hidden="true">' + (unlocked ? '✦' : '✧') + '</span>' +
          '<span class="name">' + (unlocked ? esc(e.title || eid) : 'Locked ending') + '</span>' +
          '<span class="kind">' + (unlocked ? esc(e.kind || '') : '') + '</span>' +
          '</div>';
      });
      html += '</div></div>';
    });
    html += '</div></section>';

    /* history */
    html += '<section class="archive-section"><h2>Fable History</h2>' +
      '<p class="archive-lead">The last endings you reached, newest first.</p>';
    if (!history.length) {
      html += '<div class="archive-empty">The archive is quiet. Finish a fable and its ending will be written here.</div>';
    } else {
      html += '<div class="archive-history">';
      history.forEach(function (r) {
        var f = FABLES[r.slug];
        var e = f.endings && f.endings[r.ending];
        html += '<a class="archive-history-row t-' + esc(f.theme || 'brass') + '" href="../fables/' + esc(r.slug) + '.html">' +
          '<span class="t">' + esc(f.title) + (e ? ' — ' + esc(e.title) : '') + '</span>' +
          '<span class="when">' + esc(fmtDate(r.at)) + '</span></a>';
      });
      html += '</div>';
    }
    html += '</section>';

    html += '<div class="archive-actions">' +
      '<a class="archive-btn solid" href="../fables/index.html">All ten fables</a>' +
      '<a class="archive-btn" href="../amelie/index.html">Ask Miss Amelie</a>' +
      '<button type="button" class="archive-btn danger" id="archive-reset">Clear archive</button>' +
      '</div>' +
      '<p class="archive-note">The Midnight Archive is stored only in this browser. <a href="../fables/index.html">Return to the fables</a>.</p>';

    root.innerHTML = html;

    var rb = document.getElementById('archive-reset');
    if (rb) rb.addEventListener('click', function () {
      if (!window.confirm('Clear all saved fable progress, clues and the archive history in this browser?')) return;
      try {
        SLUGS.forEach(function (s) { localStorage.removeItem('mt_fable_' + s); });
        localStorage.removeItem(HISTORY_KEY);
        localStorage.removeItem('mt_archive_endings');
      } catch (e) { /* storage unavailable */ }
      render();
      /* V6.2: keep the badge collection in step with the cleared archive */
      if (window.MTLibrary && window.MTLibrary._refreshArchive) window.MTLibrary._refreshArchive();
    });
  }

  render();
})();
