/* ============================================================
   MANOR TALES — Personal Library (V6.1)
   Vanilla JS, no dependencies, no network, no backend.
   All state lives in localStorage under one key: mt_lib_v1
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'mt_lib_v1';
  var VERSION = 1;
  var doc = document;

  /* ---------- Story catalogue (mirrors the six story pages) ---------- */
  var STORIES = [
    { slug: 'the-house-that-counts', title: 'The House That Counts', genre: 'Gothic Horror',
      excerpt: 'When a young archivist is hired to catalogue a dying family\u2019s papers, she discovers that the house has been keeping a ledger of its own \u2014 and that she has already been entered in it.',
      image: 'images/corridor.jpg', url: 'stories/the-house-that-counts.html', words: 2138 },
    { slug: 'the-quiet-room', title: 'The Quiet Room', genre: 'Psychological Thriller',
      excerpt: 'A sleep researcher checks into a private clinic to study a patient who has not slept in eleven years. By the third night, she is no longer sure which of them is the subject.',
      image: 'images/bedroom.jpg', url: 'stories/the-quiet-room.html', words: 2561 },
    { slug: 'the-last-train-to-ashby', title: 'The Last Train to Ashby', genre: 'Mystery',
      excerpt: 'A retired detective returns to the village where a girl vanished forty years ago. The station clock still reads 11:47. So does every witness\u2019s account.',
      image: 'images/graveyard.jpg', url: 'stories/the-last-train-to-ashby.html', words: 2219 },
    { slug: 'the-cartographer-of-ash', title: 'The Cartographer of Ash', genre: 'Dark Fantasy',
      excerpt: 'In a city built on the bones of a dead god, a mapmaker is hired to chart a district that appears on no plan. The fee is generous. The district is growing.',
      image: 'images/ballroom.jpg', url: 'stories/the-cartographer-of-ash.html', words: 2501 },
    { slug: 'the-weight-of-a-name', title: 'The Weight of a Name', genre: 'Dark Romance',
      excerpt: 'A portrait painter is commissioned to capture the likeness of a woman who has been dead for a century. Her husband is still paying. He is still waiting.',
      image: 'images/bedroom.jpg', url: 'stories/the-weight-of-a-name.html', words: 2489 },
    { slug: 'the-thing-in-the-wallpaper', title: 'The Thing in the Wallpaper', genre: 'Supernatural Horror',
      excerpt: 'A family moves into a house where the wallpaper is new. It is very beautiful. It is also, slowly, learning their names.',
      image: 'images/corridor.jpg', url: 'stories/the-thing-in-the-wallpaper.html', words: 2417 },
    { slug: 'the-salt-widow', title: 'The Salt Widow', genre: 'Nautical Gothic',
      excerpt: 'Every spring tide the sea returns Nell Harrow\u2019s drowned husband for one night. The village calls her the Salt Widow, and the village has never told her what the bargain costs.',
      image: 'images/graveyard.jpg', url: 'stories/the-salt-widow.html', words: 2300 },
    { slug: 'the-undertaker-who-forgot-to-bury', title: 'The Undertaker Who Forgot to Bury', genre: 'Absurdist Dark Comedy',
      excerpt: 'In Marrowgate nobody is properly dead until Form 12-B is filed. The last undertaker stopped filing in 1974, and the town has been politely unburied ever since.',
      image: 'images/corridor.jpg', url: 'stories/the-undertaker-who-forgot-to-bury.html', words: 1990 },
    { slug: 'the-glass-orchard', title: 'The Glass Orchard', genre: 'Fairy-Tale Horror',
      excerpt: 'The orchard on the hill grows fruit made of memory. Wren will pay anything to cure her mother \u2014 and the gardener will take exactly that.',
      image: 'images/ballroom.jpg', url: 'stories/the-glass-orchard.html', words: 2260 },
    { slug: 'the-lamplighters-last-round', title: 'The Lamplighter\u2019s Last Round', genre: 'Cosmic Horror',
      excerpt: 'For forty years Silas has lit the four hundred lamps of Vell. On his final round he finds one lamp out \u2014 and a door in a wall that has no door.',
      image: 'images/corridor.jpg', url: 'stories/the-lamplighters-last-round.html', words: 2010 },
    { slug: 'the-town-that-elected-its-ghost', title: 'The Town That Elected Its Ghost', genre: 'Gothic Satire',
      excerpt: 'Hollowmere has elected a dead mayor for two hundred years. It is very good government \u2014 nobody can be blamed. Then a clerk with a bad haircut decides to run.',
      image: 'images/ballroom.jpg', url: 'stories/the-town-that-elected-its-ghost.html', words: 1880 }
  ];

  var FABLES = [
    { slug: 'lantern', title: 'The Lantern Moth', kicker: 'Fable I', url: 'fables/lantern.html', img: 'fables/img/lantern.jpg', endings: 4,
      blurb: 'A moth who burns for light strikes a bargain with a mole who sells it by the jar.' },
    { slug: 'clock', title: 'The Clockmaker\u2019s Debt', kicker: 'Fable II', url: 'fables/clock.html', img: 'fables/img/clock.jpg', endings: 3,
      blurb: 'An owl who sells spare minutes to the desperate discovers where they come from.' },
    { slug: 'race', title: 'The Hare Who Ran Backwards', kicker: 'Fable III', url: 'fables/race.html', img: 'fables/img/race.jpg', endings: 3,
      blurb: 'The famous race, retold \u2014 and this time the tortoise has a secret about the finish line.' },
    { slug: 'library', title: 'The Crow Who Ate Words', kicker: 'Fable IV', url: 'fables/library.html', img: 'fables/img/library.jpg', endings: 3,
      blurb: 'A crow scholar devours books to keep their magic \u2014 until a bat asks him to read one out loud.' },
    { slug: 'web', title: 'The Spider\u2019s Smallest Web', kicker: 'Fable V', url: 'fables/web.html', img: 'fables/img/web.jpg', endings: 4,
      blurb: 'A spider who weaves pictures instead of traps is asked to catch one thing, just once.' },
    { slug: 'moth', title: 'The Moth Who Sold Her Name', kicker: 'Fable VI', url: 'fables/moth.html', img: 'fables/img/moth.jpg', endings: 3,
      blurb: 'A second visit to the lantern shop, from the other side of the counter.' },
    { slug: 'tailor', title: 'The Tailor of Hollow Stitch', kicker: 'Fable VII', url: 'fables/tailor.html', img: 'fables/img/tailor.jpg', endings: 3,
      blurb: 'A mouse tailor is commissioned to sew a coat that will make the queen loved.' },
    { slug: 'ferry', title: 'The Ferryman\u2019s Toll', kicker: 'Fable VIII', url: 'fables/ferry.html', img: 'fables/img/ferry.jpg', endings: 3,
      blurb: 'An otter needs to cross the black water before dawn. The heron asks for something she cannot spare.' },
    { slug: 'bell', title: 'The Bell That Rang Itself', kicker: 'Fable IX', url: 'fables/bell.html', img: 'fables/img/bell.jpg', endings: 3,
      blurb: 'The village bell has begun ringing on its own. The ram who rings it knows why.' },
    { slug: 'moon', title: 'The Badger Who Planted the Moon', kicker: 'Fable X', url: 'fables/moon.html', img: 'fables/img/moon.jpg', endings: 3,
      blurb: 'A badger gardener buries a fallen crescent, and the whole wood begins to change.' }
  ];

  /* ---------- Achievements (V6.2) ----------
     Every badge is derived from real activity already stored in this browser:
     story history, bookmarks, the fable ending collection (mt_archive_endings)
     and the calendar days on which the reader opened something. */
  var ACHIEVEMENTS = [
    { id: 'first-reader', name: 'First Reader', icon: '\u2726', goal: 1,
      desc: 'Read your first story.', hint: 'Open any story' },
    { id: 'story-explorer', name: 'Story Explorer', icon: '\u2756', goal: 5,
      desc: 'Read five different stories.', hint: 'stories opened' },
    { id: 'bookmark-keeper', name: 'Bookmark Keeper', icon: '\u2767', goal: 5,
      desc: 'Keep five bookmarks.', hint: 'bookmarks saved' },
    { id: 'secret-hunter', name: 'Secret Hunter', icon: '\u2727', goal: 1,
      desc: 'Find a secret ending.', hint: 'secret ending found' },
    { id: 'ending-collector', name: 'Ending Collector', icon: '\u2766', goal: 10,
      desc: 'Unlock ten endings.', hint: 'endings unlocked' },
    { id: 'manor-master', name: 'Manor Master', icon: '\u2736', goal: 10,
      desc: 'Finish all ten fables.', hint: 'fables finished' },
    { id: 'loyal-reader', name: 'Loyal Reader', icon: '\u263e', goal: 3,
      desc: 'Read on three different days.', hint: 'reading days' }
  ];
  var ACH_IDS = ACHIEVEMENTS.map(function (a) { return a.id; });
  /* The one ending in the ten fables that can only be reached through a clue. */
  var SECRET_ENDING = { slug: 'web', ending: 'end_kind' };

  /* ---------- Safe storage ---------- */
  function blank() {
    return { v: VERSION, bookmarks: [], favorites: [], history: [], progress: {}, journal: {},
      settings: { fontSize: 0, width: 0, theme: 'ink' },
      achievements: { unlocked: {}, days: [] } };
  }

  function strList(v) {
    if (!Array.isArray(v)) return [];
    var out = [];
    v.forEach(function (x) { if (typeof x === 'string' && x && out.indexOf(x) === -1) out.push(x); });
    return out;
  }

  function sanitize(raw) {
    var s = blank();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return s;
    s.bookmarks = strList(raw.bookmarks);
    s.favorites = strList(raw.favorites);
    if (Array.isArray(raw.history)) {
      raw.history.forEach(function (h) {
        if (!h || typeof h !== 'object') return;
        if (typeof h.slug !== 'string' || !h.slug) return;
        var t = typeof h.at === 'string' ? h.at : '';
        if (t && isNaN(new Date(t).getTime())) t = '';
        s.history.push({ slug: h.slug, at: t, kind: h.kind === 'fable' ? 'fable' : 'story' });
      });
      s.history = s.history.slice(0, 80);
    }
    if (raw.progress && typeof raw.progress === 'object' && !Array.isArray(raw.progress)) {
      Object.keys(raw.progress).forEach(function (k) {
        var p = raw.progress[k];
        if (!p || typeof p !== 'object') return;
        var pct = Number(p.pct);
        if (!isFinite(pct)) pct = 0;
        pct = Math.max(0, Math.min(100, Math.round(pct)));
        s.progress[k] = { pct: pct, done: p.done === true, at: typeof p.at === 'string' ? p.at : '' };
      });
    }
    if (raw.journal && typeof raw.journal === 'object' && !Array.isArray(raw.journal)) {
      Object.keys(raw.journal).forEach(function (k) {
        var j = raw.journal[k];
        if (typeof j === 'string') { if (j.trim()) s.journal[k] = j.slice(0, 4000); return; }
        if (j && typeof j === 'object' && typeof j.text === 'string' && j.text.trim()) {
          s.journal[k] = j.text.slice(0, 4000);
        }
      });
    }
    if (raw.settings && typeof raw.settings === 'object') {
      var fs = Number(raw.settings.fontSize);
      s.settings.fontSize = isFinite(fs) ? Math.max(-1, Math.min(2, Math.round(fs))) : 0;
      var wd = Number(raw.settings.width);
      s.settings.width = isFinite(wd) ? Math.max(-1, Math.min(1, Math.round(wd))) : 0;
      s.settings.theme = ['ink', 'sepia', 'night'].indexOf(raw.settings.theme) !== -1 ? raw.settings.theme : 'ink';
    }
    if (raw.achievements && typeof raw.achievements === 'object' && !Array.isArray(raw.achievements)) {
      var un = raw.achievements.unlocked;
      if (un && typeof un === 'object' && !Array.isArray(un)) {
        Object.keys(un).forEach(function (id) {
          if (ACH_IDS.indexOf(id) === -1) return;
          var at = un[id];
          if (typeof at !== 'string' || !at || isNaN(new Date(at).getTime())) at = '';
          s.achievements.unlocked[id] = at;
        });
      }
      if (Array.isArray(raw.achievements.days)) {
        raw.achievements.days.forEach(function (d) {
          if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && s.achievements.days.indexOf(d) === -1) {
            s.achievements.days.push(d);
          }
        });
        s.achievements.days.sort();
        s.achievements.days = s.achievements.days.slice(-120);
      }
    }
    return s;
  }

  var state = blank();
  var storageOK = true;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) { state = blank(); return; }
      state = sanitize(JSON.parse(raw));
      /* Write the cleaned state back so bad fields never linger in storage. */
      save();
    } catch (e) {
      /* corrupt JSON or blocked storage: reset to a clean state, never crash */
      state = blank();
      try { localStorage.removeItem(KEY); } catch (e2) {}
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      storageOK = true;
    } catch (e) {
      storageOK = false;
    }
  }

  function nowISO() { return new Date().toISOString(); }

  /* ---------- Achievement sources (read-only views of existing V5/V6.1 data) ---------- */
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }

  /* Endings collected in the Midnight Archive: { slug: [endingId, ...] } */
  function endingCollection() {
    var c = readJSON('mt_archive_endings', {});
    var out = {};
    if (!c || typeof c !== 'object' || Array.isArray(c)) return out;
    FABLES.forEach(function (f) {
      var list = c[f.slug];
      if (!Array.isArray(list)) return;
      var clean = [];
      list.forEach(function (e) {
        if (typeof e === 'string' && e && clean.indexOf(e) === -1) clean.push(e);
      });
      if (clean.length) out[f.slug] = clean;
    });
    return out;
  }

  /* Fables whose saved state is finished (done + an ending id) */
  function finishedFables() {
    var out = [];
    FABLES.forEach(function (f) {
      var s = readJSON('mt_fable_' + f.slug, null);
      if (s && typeof s === 'object' && s.done === true && typeof s.ending === 'string' && s.ending) out.push(f.slug);
    });
    return out;
  }

  function totalEndingsFound() {
    var col = endingCollection();
    var n = 0;
    FABLES.forEach(function (f) {
      var list = (col[f.slug] || []).slice();
      var s = readJSON('mt_fable_' + f.slug, null);
      if (s && typeof s === 'object' && s.done === true && typeof s.ending === 'string' && s.ending && list.indexOf(s.ending) === -1) {
        list.push(s.ending);
      }
      n += list.length;
    });
    return n;
  }

  function secretFound() {
    var col = endingCollection();
    if ((col[SECRET_ENDING.slug] || []).indexOf(SECRET_ENDING.ending) !== -1) return true;
    var s = readJSON('mt_fable_' + SECRET_ENDING.slug, null);
    return !!(s && typeof s === 'object' && s.done === true && s.ending === SECRET_ENDING.ending);
  }

  function storiesReadCount() {
    var seen = [];
    state.history.forEach(function (h) {
      if (h.kind === 'story' && API.story(h.slug) && seen.indexOf(h.slug) === -1) seen.push(h.slug);
    });
    return seen.length;
  }

  function localDay(d) {
    var dt = d || new Date();
    var m = dt.getMonth() + 1, day = dt.getDate();
    return dt.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function markReadingDay() {
    var today = localDay();
    if (state.achievements.days.indexOf(today) === -1) {
      state.achievements.days.push(today);
      state.achievements.days.sort();
      state.achievements.days = state.achievements.days.slice(-120);
      save();
    }
  }

  /* Progress for every badge, derived from real activity only. */
  function achievementProgress() {
    var counts = {
      'first-reader': storiesReadCount(),
      'story-explorer': storiesReadCount(),
      'bookmark-keeper': state.bookmarks.length,
      'secret-hunter': secretFound() ? 1 : 0,
      'ending-collector': totalEndingsFound(),
      'manor-master': finishedFables().length,
      'loyal-reader': state.achievements.days.length
    };
    return ACHIEVEMENTS.map(function (a) {
      var cur = Math.min(a.goal, counts[a.id] || 0);
      return {
        id: a.id, name: a.name, icon: a.icon, desc: a.desc, hint: a.hint,
        goal: a.goal, current: cur,
        unlocked: !!state.achievements.unlocked[a.id],
        at: state.achievements.unlocked[a.id] || ''
      };
    });
  }

  /* Unlock any badge whose condition is now met. Returns the newly unlocked ones. */
  function evaluateAchievements() {
    var fresh = [];
    achievementProgress().forEach(function (p) {
      if (p.current >= p.goal && !state.achievements.unlocked[p.id]) {
        state.achievements.unlocked[p.id] = nowISO();
        fresh.push(p);
      }
    });
    if (fresh.length) save();
    return fresh;
  }

  /* ---------- Public API ---------- */
  var API = {
    STORIES: STORIES,
    FABLES: FABLES,
    storageOK: function () { return storageOK; },
    get: function () { return state; },
    story: function (slug) {
      for (var i = 0; i < STORIES.length; i++) if (STORIES[i].slug === slug) return STORIES[i];
      return null;
    },
    isBookmarked: function (slug) { return state.bookmarks.indexOf(slug) !== -1; },
    isFavorite: function (slug) { return state.favorites.indexOf(slug) !== -1; },
    toggleBookmark: function (slug) {
      var i = state.bookmarks.indexOf(slug);
      if (i === -1) state.bookmarks.unshift(slug); else state.bookmarks.splice(i, 1);
      save();
      API._afterActivity();
      return i === -1;
    },
    toggleFavorite: function (slug) {
      var i = state.favorites.indexOf(slug);
      if (i === -1) state.favorites.unshift(slug); else state.favorites.splice(i, 1);
      save(); return i === -1;
    },
    recordVisit: function (slug, kind) {
      state.history = state.history.filter(function (h) { return h.slug !== slug; });
      state.history.unshift({ slug: slug, at: nowISO(), kind: kind === 'fable' ? 'fable' : 'story' });
      state.history = state.history.slice(0, 80);
      markReadingDay();
      save();
      API._afterActivity();
    },
    progress: function (slug) { return state.progress[slug] || { pct: 0, done: false, at: '' }; },
    setProgress: function (slug, pct, done) {
      var p = state.progress[slug] || { pct: 0, done: false, at: '' };
      p.pct = Math.max(0, Math.min(100, Math.round(pct)));
      if (done === true) { p.done = true; p.pct = 100; }
      p.at = nowISO();
      state.progress[slug] = p;
      save();
    },
    markComplete: function (slug) { API.setProgress(slug, 100, true); },
    journal: function (slug) { return state.journal[slug] || ''; },
    saveJournal: function (slug, text) {
      var t = String(text || '').slice(0, 4000);
      if (t.trim()) state.journal[slug] = t; else delete state.journal[slug];
      save();
    },
    settings: function () { return state.settings; },
    setSetting: function (k, v) { state.settings[k] = v; save(); },
    reset: function () { state = blank(); save(); },
    /* ---------- Achievements (V6.2) ---------- */
    ACHIEVEMENTS: ACHIEVEMENTS,
    achievements: function () { return achievementProgress(); },
    unlockedCount: function () {
      return ACHIEVEMENTS.filter(function (a) { return !!state.achievements.unlocked[a.id]; }).length;
    },
    evaluateAchievements: function () { return evaluateAchievements(); },
    /* Called after any activity that could satisfy a badge. */
    _afterActivity: function () {
      var fresh = evaluateAchievements();
      if (fresh.length) {
        if (API._onAchievement) API._onAchievement(fresh);
        if (API._refreshDrawer) API._refreshDrawer();
        if (API._refreshArchive) API._refreshArchive();
      }
      return fresh;
    },
    /* continue-reading list: in-progress stories, newest first */
    continueList: function () {
      var out = [];
      STORIES.forEach(function (s) {
        var p = state.progress[s.slug];
        if (p && !p.done && p.pct > 0) out.push({ story: s, pct: p.pct, at: p.at });
      });
      out.sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
      return out;
    },
    /* related stories: same genre first, then the rest */
    related: function (slug, n) {
      var me = API.story(slug);
      var list = STORIES.filter(function (s) { return s.slug !== slug; });
      if (me) {
        list.sort(function (a, b) {
          var ag = a.genre === me.genre ? 0 : 1, bg = b.genre === me.genre ? 0 : 1;
          return ag - bg;
        });
      }
      return list.slice(0, n || 3);
    },
    randomStory: function (exclude) {
      var pool = STORIES.filter(function (s) { return s.slug !== exclude; });
      return pool[Math.floor(Math.random() * pool.length)];
    }
  };

  window.MTLibrary = API;
  load();

  /* ============================================================
     UI — injected on every page that loads this script
     ============================================================ */
  var base = doc.documentElement.getAttribute('data-base') || '';
  if (!base) {
    var self = doc.currentScript;
    if (self && self.getAttribute('src')) {
      var src = self.getAttribute('src');
      base = src.slice(0, src.lastIndexOf('/') + 1);
    }
  }
  function url(p) { return base + p; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try { return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }); }
    catch (e) { return iso.slice(0, 10); }
  }

  function toast(msg) {
    var t = doc.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    window.clearTimeout(toast._t);
    toast._t = window.setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- Badge celebration (V6.2) ---------- */
  function celebrate(fresh) {
    if (!fresh || !fresh.length) return;
    var host = doc.getElementById('ach-toast');
    if (!host) {
      host = doc.createElement('div');
      host.id = 'ach-toast';
      host.className = 'ach-toast';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      doc.body.appendChild(host);
    }
    host.innerHTML = fresh.map(function (a) {
      return '<div class="ach-toast-item"><span class="ach-toast-icon" aria-hidden="true">' + a.icon + '</span>' +
        '<span class="ach-toast-copy"><b>Badge unlocked</b><span>' + esc(a.name) + '</span></span></div>';
    }).join('');
    host.classList.add('show');
    window.clearTimeout(celebrate._t);
    celebrate._t = window.setTimeout(function () { host.classList.remove('show'); }, 4200);
  }
  API._onAchievement = celebrate;

  /* ---------- Reading settings applied to <html> ---------- */
  function applySettings() {
    var s = state.settings;
    var root = doc.documentElement;
    root.setAttribute('data-mt-theme', s.theme);
    root.setAttribute('data-mt-font', String(s.fontSize));
    root.setAttribute('data-mt-width', String(s.width));
  }
  applySettings();

  /* ---------- Header library button + drawer ---------- */
  function buildDrawer() {
    var header = doc.querySelector('.site-header .header-inner');
    if (!header) return;

    var btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'lib-open';
    btn.id = 'lib-open';
    btn.setAttribute('aria-controls', 'lib-drawer');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="lib-open-icon" aria-hidden="true">\u2756</span><span class="lib-open-label">Library</span><span class="lib-open-count" id="lib-open-count" hidden>0</span>';
    var toggle = doc.getElementById('nav-toggle');
    if (toggle && toggle.parentNode) toggle.parentNode.insertBefore(btn, toggle);
    else header.appendChild(btn);

    var drawer = doc.createElement('div');
    drawer.className = 'lib-drawer';
    drawer.id = 'lib-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Personal Library');
    drawer.hidden = true;
    drawer.innerHTML =
      '<div class="lib-drawer-veil" data-lib-close></div>' +
      '<aside class="lib-panel">' +
        '<header class="lib-panel-head">' +
          '<div><p class="lib-kicker">Your reading room</p><h2 class="lib-panel-title">Personal Library</h2></div>' +
          '<button type="button" class="lib-close" data-lib-close aria-label="Close library">\u2715</button>' +
        '</header>' +
        '<div class="lib-tabs" role="tablist">' +
          '<button type="button" class="lib-tab is-active" data-lib-tab="continue" role="tab">Continue</button>' +
          '<button type="button" class="lib-tab" data-lib-tab="bookmarks" role="tab">Bookmarks</button>' +
          '<button type="button" class="lib-tab" data-lib-tab="favorites" role="tab">Favorites</button>' +
          '<button type="button" class="lib-tab" data-lib-tab="history" role="tab">History</button>' +
          '<button type="button" class="lib-tab" data-lib-tab="journal" role="tab">Journal</button>' +
          '<button type="button" class="lib-tab" data-lib-tab="badges" role="tab">Badges</button>' +
        '</div>' +
        '<div class="lib-panel-body" id="lib-panel-body"></div>' +
        '<footer class="lib-panel-foot">' +
          '<span class="lib-note">Saved in this browser only. No account, no server.</span>' +
          '<button type="button" class="lib-reset" id="lib-reset">Clear library</button>' +
        '</footer>' +
      '</aside>';
    doc.body.appendChild(drawer);

    var body = doc.getElementById('lib-panel-body');
    var activeTab = 'continue';

    function storyRow(s, extra) {
      return '<li class="lib-row">' +
        '<a class="lib-row-link" href="' + url(s.url) + '">' +
          '<img src="' + url(s.image) + '" alt="" width="96" height="64" loading="lazy">' +
          '<span class="lib-row-copy"><strong>' + esc(s.title) + '</strong><span>' + esc(s.genre) + (extra ? ' \u00b7 ' + esc(extra) : '') + '</span></span>' +
        '</a>' +
        '<button type="button" class="lib-row-x" data-lib-remove="' + esc(s.slug) + '" data-lib-kind="' + esc(extra && extra.indexOf('bookmark') !== -1 ? 'bookmark' : 'favorite') + '" aria-label="Remove">\u2715</button>' +
      '</li>';
    }

    function renderTab() {
      var html = '';
      if (activeTab === 'continue') {
        var list = API.continueList();
        if (!list.length) {
          html = '<p class="lib-empty">Nothing in progress yet. Open a story and the manor will remember where you stopped.</p>';
        } else {
          html = '<ul class="lib-list">' + list.map(function (r) {
            return '<li class="lib-row"><a class="lib-row-link" href="' + url(r.story.url) + '">' +
              '<img src="' + url(r.story.image) + '" alt="" width="96" height="64" loading="lazy">' +
              '<span class="lib-row-copy"><strong>' + esc(r.story.title) + '</strong>' +
              '<span>' + r.pct + '% read \u00b7 ' + esc(fmtDate(r.at)) + '</span>' +
              '<span class="lib-bar"><i style="width:' + r.pct + '%"></i></span></span></a></li>';
          }).join('') + '</ul>';
        }
      } else if (activeTab === 'bookmarks' || activeTab === 'favorites') {
        var arr = activeTab === 'bookmarks' ? state.bookmarks : state.favorites;
        var items = arr.map(function (slug) { return API.story(slug); }).filter(Boolean);
        if (!items.length) {
          html = '<p class="lib-empty">' + (activeTab === 'bookmarks'
            ? 'No bookmarks yet. Use the bookmark button on any story page.'
            : 'No favorites yet. Tap the heart on a story to keep it close.') + '</p>';
        } else {
          html = '<ul class="lib-list">' + items.map(function (s) { return storyRow(s, activeTab); }).join('') + '</ul>';
        }
      } else if (activeTab === 'history') {
        if (!state.history.length) {
          html = '<p class="lib-empty">Your reading history is empty. Every story you open will be listed here.</p>';
        } else {
          html = '<ul class="lib-list">' + state.history.map(function (h) {
            var s = API.story(h.slug);
            if (s) {
              return '<li class="lib-row"><a class="lib-row-link" href="' + url(s.url) + '">' +
                '<img src="' + url(s.image) + '" alt="" width="96" height="64" loading="lazy">' +
                '<span class="lib-row-copy"><strong>' + esc(s.title) + '</strong><span>' + esc(fmtDate(h.at)) + '</span></span></a></li>';
            }
            var f = null;
            FABLES.forEach(function (x) { if (x.slug === h.slug) f = x; });
            if (!f) return '';
            return '<li class="lib-row"><a class="lib-row-link" href="' + url(f.url) + '">' +
              '<span class="lib-row-copy"><strong>' + esc(f.title) + '</strong><span>Fable \u00b7 ' + esc(fmtDate(h.at)) + '</span></span></a></li>';
          }).join('') + '</ul>';
        }
      } else if (activeTab === 'journal') {
        var keys = Object.keys(state.journal);
        if (!keys.length) {
          html = '<p class="lib-empty">No journal entries yet. Each story page has a private notebook at the bottom.</p>';
        } else {
          html = '<ul class="lib-list">' + keys.map(function (slug) {
            var s = API.story(slug);
            if (!s) return '';
            return '<li class="lib-row lib-row-journal"><a class="lib-row-link" href="' + url(s.url) + '#journal">' +
              '<span class="lib-row-copy"><strong>' + esc(s.title) + '</strong>' +
              '<span class="lib-journal-text">' + esc(state.journal[slug].slice(0, 140)) + '</span></span></a></li>';
          }).join('') + '</ul>';
        }
      } else if (activeTab === 'badges') {
        var list = API.achievements();
        var got = list.filter(function (a) { return a.unlocked; }).length;
        html = '<div class="ach-head">' +
          '<p class="ach-summary"><strong>' + got + ' / ' + list.length + '</strong> badges earned</p>' +
          '<span class="ach-bar"><i style="width:' + Math.round((got / list.length) * 100) + '%"></i></span>' +
          '</div><ul class="ach-list">' + list.map(function (a) {
            var pct = Math.round((a.current / a.goal) * 100);
            return '<li class="ach-item' + (a.unlocked ? ' is-unlocked' : ' is-locked') + '" data-ach="' + esc(a.id) + '">' +
              '<span class="ach-icon" aria-hidden="true">' + a.icon + '</span>' +
              '<span class="ach-copy">' +
                '<strong>' + esc(a.name) + '</strong>' +
                '<span class="ach-desc">' + esc(a.desc) + '</span>' +
                '<span class="ach-progress"><i style="width:' + pct + '%"></i></span>' +
                '<span class="ach-meta">' + (a.unlocked
                  ? 'Unlocked' + (a.at ? ' \u00b7 ' + esc(fmtDate(a.at)) : '')
                  : a.current + ' / ' + a.goal + ' \u00b7 ' + esc(a.hint)) + '</span>' +
              '</span>' +
              '<span class="ach-state" aria-label="' + (a.unlocked ? 'Unlocked' : 'Locked') + '">' + (a.unlocked ? '\u2726' : '\u2727') + '</span>' +
            '</li>';
          }).join('') + '</ul>';
      }
      body.innerHTML = html;
    }

    function openDrawer() {
      drawer.hidden = false;
      doc.body.classList.add('lib-open-body');
      btn.setAttribute('aria-expanded', 'true');
      renderTab();
      var close = drawer.querySelector('.lib-close');
      if (close) close.focus();
    }
    function closeDrawer() {
      drawer.hidden = true;
      doc.body.classList.remove('lib-open-body');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }

    btn.addEventListener('click', openDrawer);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-lib-close]')) { closeDrawer(); return; }
      var tab = e.target.closest('[data-lib-tab]');
      if (tab) {
        activeTab = tab.getAttribute('data-lib-tab');
        Array.prototype.forEach.call(drawer.querySelectorAll('.lib-tab'), function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        renderTab();
        return;
      }
      var rm = e.target.closest('[data-lib-remove]');
      if (rm) {
        var slug = rm.getAttribute('data-lib-remove');
        if (rm.getAttribute('data-lib-kind') === 'bookmark') API.toggleBookmark(slug);
        else API.toggleFavorite(slug);
        renderTab();
        updateCount();
        toast('Removed from your library.');
      }
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
    });
    var resetBtn = doc.getElementById('lib-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.confirm('Clear bookmarks, favorites, history, progress and journal entries from this browser?')) {
          API.reset();
          applySettings();
          renderTab();
          updateCount();
          toast('Library cleared.');
        }
      });
    }

    function updateCount() {
      var c = doc.getElementById('lib-open-count');
      if (!c) return;
      var n = state.bookmarks.length + state.favorites.length + API.continueList().length;
      c.textContent = String(n);
      c.hidden = n === 0;
    }
    updateCount();
    API._refreshDrawer = function () { updateCount(); if (!drawer.hidden) renderTab(); };
  }

  /* ---------- Story page: reading mode, progress, journal ---------- */
  function initStoryPage() {
    var article = doc.querySelector('article.reading');
    if (!article) return;
    var body = article.querySelector('.reading-body');
    var titleEl = article.querySelector('.reading-title');
    if (!body || !titleEl) return;

    var slug = doc.documentElement.getAttribute('data-story') || '';
    if (!slug) {
      var path = window.location.pathname.split('/').pop().replace('.html', '');
      slug = path;
    }
    var story = API.story(slug);
    if (!story) return;

    API.recordVisit(slug, 'story');

    /* --- Reading toolbar --- */
    var bar = doc.createElement('div');
    bar.className = 'read-bar';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', 'Reading mode');
    bar.innerHTML =
      '<div class="read-bar-group">' +
        '<span class="read-bar-label">Text</span>' +
        '<button type="button" class="read-btn" data-read="font-down" aria-label="Smaller text">A\u2212</button>' +
        '<button type="button" class="read-btn" data-read="font-up" aria-label="Larger text">A+</button>' +
      '</div>' +
      '<div class="read-bar-group">' +
        '<span class="read-bar-label">Width</span>' +
        '<button type="button" class="read-btn" data-read="width-down" aria-label="Narrower column">\u2194\u2212</button>' +
        '<button type="button" class="read-btn" data-read="width-up" aria-label="Wider column">\u2194+</button>' +
      '</div>' +
      '<div class="read-bar-group">' +
        '<span class="read-bar-label">Theme</span>' +
        '<button type="button" class="read-btn" data-read="theme" aria-label="Change reading theme"><span id="read-theme-label">Ink</span></button>' +
      '</div>' +
      '<div class="read-bar-group read-bar-actions">' +
        '<button type="button" class="read-btn read-btn-icon" data-read="bookmark" aria-pressed="false" aria-label="Bookmark this story">\u2756 <span>Bookmark</span></button>' +
        '<button type="button" class="read-btn read-btn-icon" data-read="favorite" aria-pressed="false" aria-label="Add to favorites">\u2661 <span>Favorite</span></button>' +
      '</div>';

    var hero = article.querySelector('.reading-hero');
    if (hero && hero.parentNode) hero.parentNode.insertBefore(bar, hero.nextSibling);
    else article.insertBefore(bar, article.firstChild);

    /* --- Progress bar (sticky under header) --- */
    var prog = doc.createElement('div');
    prog.className = 'read-progress';
    prog.innerHTML = '<div class="read-progress-track"><i id="read-progress-fill"></i></div>' +
      '<span class="read-progress-label" id="read-progress-label">0%</span>';
    doc.body.appendChild(prog);

    var fill = doc.getElementById('read-progress-fill');
    var label = doc.getElementById('read-progress-label');

    function updateProgress() {
      var rect = body.getBoundingClientRect();
      var vh = window.innerHeight || doc.documentElement.clientHeight;
      var total = rect.height - vh * 0.5;
      var seen = (vh * 0.5) - rect.top;
      var pct = total > 0 ? (seen / total) * 100 : 0;
      pct = Math.max(0, Math.min(100, pct));
      if (fill) fill.style.width = pct + '%';
      if (label) label.textContent = Math.round(pct) + '%';
      var p = API.progress(slug);
      if (!p.done && Math.abs(pct - p.pct) >= 2) API.setProgress(slug, pct, false);
      if (pct >= 97 && !p.done) {
        API.markComplete(slug);
        toast('Story finished \u2014 marked complete.');
        renderComplete();
      }
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; updateProgress(); });
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    /* --- Complete button + status --- */
    var status = doc.createElement('div');
    status.className = 'read-status';
    status.id = 'read-status';
    var foot = article.querySelector('.reading-foot');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(status, foot);
    else article.appendChild(status);

    function renderComplete() {
      var p = API.progress(slug);
      status.innerHTML =
        '<div class="read-status-copy"><strong>' + (p.done ? 'Finished' : 'Reading progress') + '</strong>' +
        '<span>' + (p.done ? 'You have reached the end of this story.' : p.pct + '% of this story read') + '</span></div>' +
        '<button type="button" class="btn btn-line read-complete-btn" id="read-complete-btn">' +
        (p.done ? 'Mark as unread' : 'Mark as finished') + '</button>';
      var b = doc.getElementById('read-complete-btn');
      if (b) b.addEventListener('click', function () {
        var cur = API.progress(slug);
        if (cur.done) { API.setProgress(slug, 0, false); toast('Marked as unread.'); }
        else { API.markComplete(slug); toast('Marked as finished.'); }
        renderComplete();
        if (API._refreshDrawer) API._refreshDrawer();
      });
    }
    renderComplete();

    /* --- Journal --- */
    var journal = doc.createElement('section');
    journal.className = 'read-journal';
    journal.id = 'journal';
    journal.innerHTML =
      '<div class="read-journal-head">' +
        '<p class="eyebrow"><span class="eyebrow-line"></span>Manor Journal</p>' +
        '<h2>Notes on <em>' + esc(story.title) + '</em></h2>' +
        '<p class="read-journal-sub">Private notes, kept in this browser for this story only.</p>' +
      '</div>' +
      '<label class="sr-only" for="journal-text">Journal entry for ' + esc(story.title) + '</label>' +
      '<textarea id="journal-text" class="read-journal-input" rows="5" maxlength="4000" placeholder="What did this story leave behind?"></textarea>' +
      '<div class="read-journal-foot">' +
        '<span class="read-journal-count" id="journal-count">0 / 4000</span>' +
        '<span class="read-journal-saved" id="journal-saved" role="status"></span>' +
        '<button type="button" class="btn btn-gold read-journal-save" id="journal-save">Save note</button>' +
      '</div>';
    var layout = article.querySelector('.reading-layout');
    if (layout && layout.parentNode) layout.parentNode.insertBefore(journal, layout.nextSibling);
    else article.appendChild(journal);

    var ta = doc.getElementById('journal-text');
    var count = doc.getElementById('journal-count');
    var saved = doc.getElementById('journal-saved');
    ta.value = API.journal(slug);
    function updateCount() { count.textContent = ta.value.length + ' / 4000'; }
    updateCount();
    ta.addEventListener('input', function () { updateCount(); saved.textContent = ''; });
    doc.getElementById('journal-save').addEventListener('click', function () {
      API.saveJournal(slug, ta.value);
      saved.textContent = 'Saved ' + fmtDate(nowISO());
      toast('Journal note saved.');
      if (API._refreshDrawer) API._refreshDrawer();
    });

    /* --- Reading mode controls --- */
    var THEMES = ['ink', 'sepia', 'night'];
    var THEME_LABEL = { ink: 'Ink', sepia: 'Sepia', night: 'Night' };
    var themeLabel = doc.getElementById('read-theme-label');

    function syncControls() {
      var s = API.settings();
      if (themeLabel) themeLabel.textContent = THEME_LABEL[s.theme] || 'Ink';
      var bm = bar.querySelector('[data-read="bookmark"]');
      var fv = bar.querySelector('[data-read="favorite"]');
      if (bm) { bm.setAttribute('aria-pressed', String(API.isBookmarked(slug))); bm.classList.toggle('is-on', API.isBookmarked(slug)); }
      if (fv) { fv.setAttribute('aria-pressed', String(API.isFavorite(slug))); fv.classList.toggle('is-on', API.isFavorite(slug)); }
    }
    syncControls();

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-read]');
      if (!b) return;
      var act = b.getAttribute('data-read');
      var s = API.settings();
      if (act === 'font-up') API.setSetting('fontSize', Math.min(2, s.fontSize + 1));
      else if (act === 'font-down') API.setSetting('fontSize', Math.max(-1, s.fontSize - 1));
      else if (act === 'width-up') API.setSetting('width', Math.min(1, s.width + 1));
      else if (act === 'width-down') API.setSetting('width', Math.max(-1, s.width - 1));
      else if (act === 'theme') API.setSetting('theme', THEMES[(THEMES.indexOf(s.theme) + 1) % THEMES.length]);
      else if (act === 'bookmark') { var on = API.toggleBookmark(slug); toast(on ? 'Bookmarked.' : 'Bookmark removed.'); }
      else if (act === 'favorite') { var on2 = API.toggleFavorite(slug); toast(on2 ? 'Added to favorites.' : 'Removed from favorites.'); }
      applySettings();
      syncControls();
      if (API._refreshDrawer) API._refreshDrawer();
    });

    /* --- Related stories in the aside --- */
    var aside = article.querySelector('.reading-aside');
    if (aside) {
      var rel = API.related(slug, 3);
      var block = doc.createElement('div');
      block.className = 'aside-block aside-related';
      block.innerHTML = '<h3>Related stories</h3><div class="aside-list">' +
        rel.map(function (s) {
          return '<a href="' + url(s.url) + '"><strong>' + esc(s.title) + '</strong><span>' + esc(s.genre) + '</span></a>';
        }).join('') + '</div>' +
        '<button type="button" class="btn btn-line aside-random" id="aside-random">Surprise me</button>';
      aside.appendChild(block);
      var rnd = doc.getElementById('aside-random');
      if (rnd) rnd.addEventListener('click', function () {
        var pick = API.randomStory(slug);
        if (pick) window.location.href = url(pick.url);
      });
    }
  }

  /* ---------- Stories index: discovery ---------- */
  function initDiscovery() {
    var grid = doc.querySelector('.library .card-grid');
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    if (!cards.length) return;

    var section = grid.closest('.library');
    var shell = grid.parentNode;

    var genres = [];
    cards.forEach(function (c) {
      var g = c.querySelector('.card-genre');
      if (g && genres.indexOf(g.textContent.trim()) === -1) genres.push(g.textContent.trim());
    });

    var tools = doc.createElement('div');
    tools.className = 'disc-tools';
    tools.innerHTML =
      '<div class="disc-search">' +
        '<label class="sr-only" for="disc-q">Search stories</label>' +
        '<input type="search" id="disc-q" class="disc-input" placeholder="Search titles, genres, descriptions\u2026" autocomplete="off">' +
      '</div>' +
      '<div class="disc-chips" role="group" aria-label="Filter by category">' +
        '<button type="button" class="disc-chip is-active" data-genre="all">All</button>' +
        genres.map(function (g) { return '<button type="button" class="disc-chip" data-genre="' + esc(g) + '">' + esc(g) + '</button>'; }).join('') +
        '<button type="button" class="disc-chip" data-genre="Fables">Fables</button>' +
      '</div>' +
      '<button type="button" class="btn btn-line disc-random" id="disc-random">Random story</button>';
    shell.insertBefore(tools, grid);

    var empty = doc.createElement('p');
    empty.className = 'disc-empty';
    empty.hidden = true;
    empty.textContent = 'No story matches that search. Try another word, or clear the filters.';
    shell.insertBefore(empty, grid.nextSibling);

    var q = doc.getElementById('disc-q');
    var chips = Array.prototype.slice.call(tools.querySelectorAll('.disc-chip'));
    var activeGenre = 'all';

    /* --- Ten Cursed Fables in Story Discovery (V6.2) ---
       All ten fables are listed here and take part in the same search and
       category filter, so nothing in the manor is left out of discovery. */
    var fableWrap = doc.createElement('div');
    fableWrap.className = 'disc-fables';
    fableWrap.innerHTML =
      '<div class="disc-fables-head">' +
        '<p class="eyebrow"><span class="eyebrow-line"></span>Ten Cursed Fables</p>' +
        '<h2 class="disc-fables-title">Interactive fables, <em>all ten</em></h2>' +
        '<p class="disc-fables-sub">Branching choices, hidden clues and 32 endings. Search above filters these too.</p>' +
      '</div>' +
      '<div class="disc-fable-grid">' + FABLES.map(function (f) {
        return '<a class="disc-fable-card" href="' + url(f.url) + '" data-fable="' + esc(f.slug) + '">' +
          '<img src="' + url(f.img) + '" alt="' + esc(f.blurb) + '" width="1100" height="1100" loading="lazy">' +
          '<span class="disc-fable-body">' +
            '<span class="disc-fable-kicker">' + esc(f.kicker) + '</span>' +
            '<strong>' + esc(f.title) + '</strong>' +
            '<span class="disc-fable-blurb">' + esc(f.blurb) + '</span>' +
            '<span class="disc-fable-meta">' + f.endings + ' endings \u00b7 interactive</span>' +
          '</span></a>';
      }).join('') + '</div>';
    shell.insertBefore(fableWrap, empty.nextSibling);
    var fableCards = Array.prototype.slice.call(fableWrap.querySelectorAll('.disc-fable-card'));

    function apply() {
      var term = (q.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        var genre = (card.querySelector('.card-genre') || {}).textContent || '';
        var okGenre = activeGenre === 'all' || genre.trim() === activeGenre;
        var okTerm = !term || text.indexOf(term) !== -1;
        var ok = okGenre && okTerm;
        card.hidden = !ok;
        if (ok) shown++;
      });
      var fableShown = 0;
      fableCards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        var okGenre = activeGenre === 'all' || activeGenre === 'Fables';
        var okTerm = !term || text.indexOf(term) !== -1;
        var ok = okGenre && okTerm;
        card.hidden = !ok;
        if (ok) fableShown++;
      });
      fableWrap.hidden = fableShown === 0;
      empty.hidden = (shown + fableShown) !== 0;
    }
    q.addEventListener('input', apply);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeGenre = chip.getAttribute('data-genre');
        chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
        apply();
      });
    });
    var rnd = doc.getElementById('disc-random');
    if (rnd) rnd.addEventListener('click', function () {
      var pick = API.randomStory();
      if (pick) window.location.href = url(pick.url);
    });

    /* --- Continue reading strip --- */
    var cont = API.continueList();
    if (cont.length) {
      var strip = doc.createElement('div');
      strip.className = 'disc-continue';
      strip.innerHTML = '<p class="disc-continue-title">Continue reading</p><div class="disc-continue-list">' +
        cont.slice(0, 3).map(function (r) {
          return '<a class="disc-continue-item" href="' + url(r.story.url) + '">' +
            '<span class="disc-continue-name">' + esc(r.story.title) + '</span>' +
            '<span class="lib-bar"><i style="width:' + r.pct + '%"></i></span>' +
            '<span class="disc-continue-pct">' + r.pct + '%</span></a>';
        }).join('') + '</div>';
      shell.insertBefore(strip, tools);
    }
  }

  /* ---------- Fable integration ---------- */
  function initFablePage() {
    var stage = doc.getElementById('fable-stage');
    if (!stage) return;
    var slug = stage.getAttribute('data-fable');
    if (!slug) return;
    API.recordVisit(slug, 'fable');

    /* Mirror fable progress into the library so the drawer can show it */
    function sync() {
      try {
        var raw = localStorage.getItem('mt_fable_' + slug);
        if (!raw) return;
        var s = JSON.parse(raw);
        if (!s || typeof s !== 'object') return;
        var pct = 0;
        if (s.done === true) pct = 100;
        else if (Array.isArray(s.path) && s.path.length) pct = Math.min(95, s.path.length * 12);
        API.setProgress('fable:' + slug, pct, s.done === true);
        /* An ending reached in the fable engine may satisfy a badge. */
        API._afterActivity();
      } catch (e) { /* ignore corrupt fable state */ }
    }
    sync();
    var obs = new MutationObserver(function () { sync(); });
    obs.observe(stage, { childList: true, subtree: true });
  }

  /* ---------- Archive integration ---------- */
  function initArchive() {
    var root = doc.getElementById('archive-root');
    if (!root) return;
    var box = doc.createElement('div');
    box.className = 'archive-lib';
    box.innerHTML = '<p class="archive-lib-title">From your Personal Library</p><div class="archive-lib-grid" id="archive-lib-grid"></div>';
    root.parentNode.insertBefore(box, root.nextSibling);

    function render() {
      var grid = doc.getElementById('archive-lib-grid');
      if (!grid) return;
      var cont = API.continueList();
      var done = STORIES.filter(function (s) { return API.progress(s.slug).done; });
      var notes = Object.keys(state.journal).length;
      var html = '';
      html += '<div class="archive-lib-card"><strong>' + cont.length + '</strong><span>stories in progress</span></div>';
      html += '<div class="archive-lib-card"><strong>' + done.length + '</strong><span>stories finished</span></div>';
      html += '<div class="archive-lib-card"><strong>' + state.bookmarks.length + '</strong><span>bookmarks</span></div>';
      html += '<div class="archive-lib-card"><strong>' + notes + '</strong><span>journal notes</span></div>';
      grid.innerHTML = html;
      renderBadges();
    }

    /* Badge collection inside the Midnight Archive (V6.2) */
    function renderBadges() {
      var host = doc.getElementById('archive-badges');
      if (!host) return;
      var list = API.achievements();
      var got = list.filter(function (a) { return a.unlocked; }).length;
      host.innerHTML =
        '<div class="archive-badges-head">' +
          '<div><p class="archive-badges-kicker">Achievements</p>' +
          '<h2>Badges of the Manor</h2>' +
          '<p class="archive-badges-lead">' + got + ' of ' + list.length + ' earned. Every badge is drawn from what you have actually read and found in this browser.</p></div>' +
          '<span class="archive-badges-count"><b>' + got + '</b><span>/ ' + list.length + '</span></span>' +
        '</div>' +
        '<div class="archive-badge-grid">' + list.map(function (a) {
          var pct = Math.round((a.current / a.goal) * 100);
          return '<div class="archive-badge' + (a.unlocked ? ' is-unlocked' : ' is-locked') + '" data-ach="' + esc(a.id) + '">' +
            '<span class="archive-badge-icon" aria-hidden="true">' + a.icon + '</span>' +
            '<span class="archive-badge-copy">' +
              '<strong>' + esc(a.name) + '</strong>' +
              '<span class="archive-badge-desc">' + esc(a.desc) + '</span>' +
              '<span class="archive-badge-bar"><i style="width:' + pct + '%"></i></span>' +
              '<span class="archive-badge-meta">' + (a.unlocked
                ? 'Unlocked' + (a.at ? ' \u00b7 ' + esc(fmtDate(a.at)) : '')
                : a.current + ' / ' + a.goal + ' \u00b7 ' + esc(a.hint)) + '</span>' +
            '</span>' +
            '<span class="archive-badge-state">' + (a.unlocked ? 'Unlocked' : 'Locked') + '</span>' +
          '</div>';
        }).join('') + '</div>';
    }

    var badgeSection = doc.createElement('section');
    badgeSection.className = 'archive-section archive-badges';
    badgeSection.id = 'archive-badges';
    root.parentNode.insertBefore(badgeSection, root.nextSibling);
    render();
    API._refreshArchive = render;
  }

  /* ---------- Boot ---------- */
  function boot() {
    buildDrawer();
    initStoryPage();
    initDiscovery();
    initFablePage();
    initArchive();
    /* Re-check badges on every page load so progress made elsewhere is
       recognised immediately (and never unlocked twice). */
    API.evaluateAchievements();
    if (API._refreshDrawer) API._refreshDrawer();
    if (API._refreshArchive) API._refreshArchive();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
