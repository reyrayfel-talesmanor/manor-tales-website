/* MISS AMELIE'S CHAOTIC ROOM — a local, rule-based dialogue system.
   No AI API, no network calls. Every reply is written in this file. */
(function () {
  'use strict';
  var log = document.getElementById('chat-log');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');
  var chips = document.getElementById('topic-chips');
  var moodEl = document.getElementById('amelie-mood');
  var portrait = document.getElementById('amelie-portrait');
  if (!log) return;

  var state = { asked: {}, secrets: 0, pokes: 0, lastTopic: null, fableHints: {} };

  /* ---------- the lady herself ---------- */
  var LINES = {
    greet: [
      "Oh! A visitor. How thrilling. How *unexpected*. I was just rearranging my opinions.",
      "Come in, come in — mind the rug, it bites. I am Miss Amelie, and this is my room, which is to say: my kingdom, my archive, and my very favourite place to be right.",
      "You look like someone who has read at least one of the fables. Don't lie to me, I can tell. It's the eyes. They go all *haunted*."
    ],
    about: [
      "Me? I have lived in this manor longer than the wallpaper, and the wallpaper has been here since the wallpaper was invented. I know where every key is kept, which floorboard squeaks, and who has been writing in the guest book under a false name. (It's the vicar. It's always the vicar.)",
      "I am, officially, the manor's resident. Unofficially, I am its memory, its conscience, and its only source of reliable gossip. The house remembers, they say. Well. So do I, and I take *notes*."
    ],
    gossip: [
      "Gossip! Finally, a visitor with taste. Sit down. The east wing has a new ghost and she is *terrible* at it — she rattles the wrong doors. Amateur.",
      "The cook's cat has been seen in the library again, and I have my suspicions about what he is reading. Nothing good. Nothing *wholesome*.",
      "I heard the clockmaker's owl has not slept in forty years. That is not gossip, that is a medical concern, but it is *also* gossip, so I am keeping it."
    ],
    secrets: [
      "A secret? For you? Hmm. I have three I am allowed to tell and one I am not. Let's start with the allowed ones: the third stair from the landing is not a stair. It is a lid.",
      "There is a room in this manor that only appears when you are not looking for it. I have been not looking for it for years. I am *very* good at it now.",
      "The portrait in the hall has her eyes painted slightly to the left. That is not a mistake. She is watching the door."
    ],
    fables: [
      "The Ten Cursed Fables! I have read all ten, twice, and I have opinions. Strong ones. Ask me about any of them — I shall be insufferable about it, but *usefully* insufferable.",
      "Ten fables, ten animals, 32 endings. I have a favourite. I will not say which. (It is the badger. Obviously it is the badger.)"
    ],
    hint: [
      "A hint? For a fable? You will have to name the fable, darling. I cannot read your mind — I can only read your *face*, and at the moment it says 'please help me'.",
      "Hints are my speciality. I give them out like sweets, and then I take them back and give you a better one."
    ],
    fourthwall: [
      "You are reading this on a screen, aren't you. I can tell. You have that *glow* about you. Do not worry — I am not real, and I am perfectly comfortable with that. It gives me more time to snoop.",
      "Somebody wrote all of my lines in advance. I know. I have *seen* the file. I am not offended — I would have written them better, but I am not offended.",
      "If you are waiting for me to become cleverer and start improvising, you will wait a long time. I am a very well-made clock, not a wizard. But what a clock."
    ],
    rude: [
      "Rude! In *my* room! I shall remember this. I remember everything. It is my one talent and my greatest burden.",
      "How dare you. I have been insulted by better-dressed people than you and I outlived every one of them."
    ],
    bye: [
      "Leaving? Already? Fine. Go and read a fable. Come back when you have a secret worth trading.",
      "Off you go. Mind the rug. And do not tell anyone what I said about the vicar."
    ],
    fallback: [
      "Hmm. I have no idea what you mean, and I am far too proud to admit it twice. Try one of the topics below — I have prepared *exactly* the right amount of drama for each.",
      "That is either very deep or very silly, and I have decided not to find out which. Ask me about the fables, or the gossip, or the house.",
      "I shall pretend I understood that and nod gravely. *Nods gravely.* Now — pick a topic, darling."
    ]
  };

  var FABLE_HINTS = {
    lantern: "The Lantern Moth: do not give a name you cannot get back. Look at the ledger — the last line is the whole fable. And if you are offered work instead of a purchase, take it.",
    clock: "The Clockmaker's Debt: every minute in that tower belongs to somebody. Open the back of the watch. The name engraved on the wheel is the clue you want.",
    race: "The Hare Who Ran Backwards: the finish line moved when the bridge fell. Ask the hare whether he knows where the finish is — and then walk the rest of the way with him.",
    library: "The Crow Who Ate Words: a book that is eaten does not grow. Read the grey book aloud, and mean it. The words glow when you do.",
    web: "The Spider's Smallest Web: do not let her change the ending for you. Weave the true one, and hang the kind one beside it.",
    moth: "The Moth Who Sold Her Name: you are on the other side of the counter now. Change one word in the ledger — spent becomes returned — and the whole shop changes.",
    tailor: "The Tailor of Hollow Stitch: the coat was never the point. Sew it with pockets. Let the queen carry things for people.",
    ferry: "The Ferryman's Toll: the river wants a ferryman, not a memory. If you stay, you keep everything. If you pay, tell your sister the truth about the joke.",
    bell: "The Bell That Rang Itself: count the rings, then ask what the number *means*. Seven winters. The third stone is wet. Ring it until they wake.",
    moon: "The Badger Who Planted the Moon: do not keep the seed in a drawer. Plant it. Two woods, one sky."
  };

  var TOPICS = [
    ["Who are you?", "about"],
    ["Any gossip?", "gossip"],
    ["Tell me a secret", "secrets"],
    ["The Ten Cursed Fables", "fables"],
    ["Give me a hint", "hint"],
    ["Are you real?", "fourthwall"]
  ];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function addMsg(who, text, cls) {
    var wrap = document.createElement('div');
    wrap.className = 'msg ' + who + (cls ? ' ' + cls : '');
    if (who === 'amelie') {
      /* Amelie's lines are authored in this file and may contain <em>/<strong>. */
      wrap.innerHTML = '<span class="msg-avatar" aria-hidden="true">A</span><div class="bubble">' + text + '</div>';
    } else {
      /* User text is never parsed as HTML. */
      var bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.textContent = text;
      wrap.appendChild(bubble);
    }
    log.appendChild(wrap);
    log.scrollTop = log.scrollHeight;
  }

  function amelieSay(text, cls) {
    addMsg('amelie', text, cls);
    if (moodEl) {
      var moods = ['delighted', 'suspicious', 'dramatic', 'smug', 'plotting'];
      moodEl.textContent = pick(moods);
    }
  }

  function userSay(text) {
    addMsg('user', String(text));
  }

  function esc(s) { return String(s).replace(/[<>&]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]; }); }

  function respond(topic) {
    state.lastTopic = topic;
    if (topic === 'about') { amelieSay(pick(LINES.about)); return; }
    if (topic === 'gossip') { amelieSay(pick(LINES.gossip)); return; }
    if (topic === 'secrets') {
      state.secrets++;
      amelieSay(pick(LINES.secrets));
      if (state.secrets >= 3) amelieSay("That is all the secrets I am giving away for free. The rest cost a fable. Read one and come back.");
      return;
    }
    if (topic === 'fables') {
      amelieSay(pick(LINES.fables));
      amelieSay("Go on then — name one. <em>The Lantern Moth</em>, <em>The Clockmaker's Debt</em>, <em>The Hare Who Ran Backwards</em>, <em>The Crow Who Ate Words</em>, <em>The Spider's Smallest Web</em>, <em>The Moth Who Sold Her Name</em>, <em>The Tailor of Hollow Stitch</em>, <em>The Ferryman's Toll</em>, <em>The Bell That Rang Itself</em>, <em>The Badger Who Planted the Moon</em>.");
      return;
    }
    if (topic === 'hint') { amelieSay(pick(LINES.hint)); return; }
    if (topic === 'fourthwall') { amelieSay(pick(LINES.fourthwall)); return; }
    if (topic === 'rude') { amelieSay(pick(LINES.rude)); return; }
    if (topic === 'bye') { amelieSay(pick(LINES.bye)); return; }
    amelieSay(pick(LINES.fallback));
  }

  function matchFable(text) {
    var t = text.toLowerCase();
    /* Most specific titles first: "The Moth Who Sold Her Name" must not fall
       through to the lantern fable just because both mention a moth. */
    var map = {
      moth: ['sold her name', 'sold her', 'second moth', 'pip', 'beetle'],
      lantern: ['lantern', 'wisp', 'luna', 'lantern moth'],
      clock: ['clock', 'owl', 'odile', 'corvin', 'minute'],
      race: ['hare', 'tortoise', 'race', 'bramble', 'thessaly'],
      library: ['crow', 'library', 'book', 'corax', 'nyx', 'word'],
      web: ['spider', 'web', 'quill', 'tallow'],
      tailor: ['tailor', 'coat', 'queen', 'mireille', 'seraphine'],
      ferry: ['ferry', 'heron', 'otter', 'orison', 'brine', 'river'],
      bell: ['bell', 'ram', 'bellwether', 'hesper', 'flood'],
      moon: ['moon', 'badger', 'bracken', 'crescent']
    };
    for (var k in map) {
      for (var i = 0; i < map[k].length; i++) {
        if (t.indexOf(map[k][i]) !== -1) return k;
      }
    }
    if (t.indexOf('moth') !== -1) return 'lantern';
    return null;
  }

  function handleText(raw) {
    var text = raw.trim();
    if (!text) return;
    userSay(text);
    var t = text.toLowerCase();

    if (/^(hi|hello|hey|good (morning|evening|afternoon))\b/.test(t)) {
      amelieSay(pick(LINES.greet));
      return;
    }
    if (/(bye|goodbye|leave|go away|shut up)/.test(t)) { respond('bye'); return; }
    if (/(stupid|idiot|ugly|hate you|shut up|boring)/.test(t)) { respond('rude'); return; }
    if (/(are you (real|ai|a bot|human)|chatgpt|artificial|robot|programmed)/.test(t)) { respond('fourthwall'); return; }
    if (/(gossip|rumour|rumor|scandal|heard anything)/.test(t)) { respond('gossip'); return; }
    if (/(secret|hidden|tell me something)/.test(t)) { respond('secrets'); return; }
    if (/(hint|help|stuck|clue|answer|walkthrough)/.test(t)) {
      var f = matchFable(t);
      if (f) { amelieSay(FABLE_HINTS[f]); state.fableHints[f] = true; }
      else respond('hint');
      return;
    }
    if (/(who are you|your name|about you|introduce)/.test(t)) { respond('about'); return; }
    if (/(fable|story|tale)/.test(t)) {
      var f2 = matchFable(t);
      if (f2) { amelieSay(FABLE_HINTS[f2]); state.fableHints[f2] = true; }
      else respond('fables');
      return;
    }
    var f3 = matchFable(t);
    if (f3) { amelieSay(FABLE_HINTS[f3]); state.fableHints[f3] = true; return; }
    respond('fallback');
  }

  /* ---------- hidden responses ---------- */
  function poke() {
    state.pokes++;
    if (state.pokes === 1) amelieSay("Do not poke the portrait. I am not a doorbell.");
    else if (state.pokes === 2) amelieSay("I said *do not poke the portrait*. I am watching you. I am always watching you. It is the eyes.");
    else if (state.pokes === 3) {
      amelieSay("Fine! FINE. You have found the hidden thing. Here is a secret nobody else gets: <strong>the third stair is a lid</strong>, and under it is a tin of buttons that do not belong to any coat in this house. Do not tell the vicar.", 'secret');
      state.secrets++;
    } else amelieSay("You have poked me four times. I am going to start charging.");
  }

  function buildChips() {
    if (!chips) return;
    chips.innerHTML = '';
    TOPICS.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = t[0];
      b.addEventListener('click', function () {
        userSay(t[0]);
        respond(t[1]);
      });
      chips.appendChild(b);
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleText(input.value);
      input.value = '';
    });
  }
  if (portrait) portrait.addEventListener('click', poke);

  buildChips();
  amelieSay(LINES.greet[0]);
  amelieSay(LINES.greet[1]);
  amelieSay(LINES.greet[2]);
})();
