/* ============================================================================
   app-class.js — وضع الفصل: مسابقة الفصول على البروجكتر (فكرة لعبة «لماح»)
   ----------------------------------------------------------------------------
   ملف مستقل بيتحمّل بعد app1.js. مش بيلمس أي كود موجود:
   - مابيفتحش نفسه غير لو الرابط فيه ?class=host أو ?class=display
     (أو حد نادى window.MadinaClass.open()).
   - بيقرا الأسئلة من نفس المحتوى اللي اللعبة بتقراه: window.MADINA.DOCBY
     (اللي فيه دمج أسئلة القاعدة) وإلا window.GAME_CONTENT_RAW.
   - الحالة بتتحفظ في localStorage (madina-class-v1) وبتتنقل بين نافذتين
     على نفس المتصفح عبر BroadcastChannel (host ↔ display).
   ========================================================================== */
(function () {
  "use strict";
  if (window.MadinaClass) return;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  var KEY = "madina-class-v1";
  var LIVE = "madina-class-live";
  var CH = "madina-class";
  var HELP_NAMES = { "double": "دبل فرصتك", "shout": "الفزعة", "google": "خطفة جوجل" };
  var TEAM_COLORS = ["#f2c53d", "#4fbf6a", "#5aa9e6", "#e2564a"];

  function ar(v) {
    return String(v == null ? "" : v).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function nowMs() { return Date.now(); }

  /* ---------------------------------------------------------------- المحتوى */
  var PLACEHOLDER = /مؤقت|جاهز للاستبدال|placeholder|dummy|test doc/i;

  function allDocs() {
    var out = [];
    try {
      var by = window.MADINA && window.MADINA.DOCBY;
      if (by) {
        for (var k in by) {
          var d = by[k];
          if (d && d.questions && d.questions.length) out.push(d);
        }
      }
    } catch (e) {}
    if (out.length < 30) {
      try {
        var raw = window.GAME_CONTENT_RAW;
        var c = typeof raw === "string" ? JSON.parse(raw) : raw;
        var arr = (c && c.documents) || [];
        var good = arr.filter(function (d) { return d && d.questions && d.questions.length; });
        if (good.length > out.length) out = good;
      } catch (e) {}
    }
    // محتوى مؤقت / عناصر تجريبية مش فئات حقيقية
    return out.filter(function (d) {
      var s = (d.title || "") + " " + (d.lesson || "");
      return !PLACEHOLDER.test(s);
    });
  }

  function shortName(name) {
    var m = String(name).match(/«([^»]{3,60})»/);
    if (m) return m[1];
    var s = String(name).replace(/\s+/g, " ").trim();
    return s.length > 26 ? s.slice(0, 25) + "…" : s;
  }

  function subjectsOf(docs) {
    var map = {};
    docs.forEach(function (d) {
      var s = (d.subject || "منهج").trim();
      map[s] = (map[s] || 0) + 1;
    });
    var list = Object.keys(map);
    list.sort(function (a, b) {
      if (a === "عربي") return -1;
      if (b === "عربي") return 1;
      return map[b] - map[a];
    });
    return list.map(function (s) { return { name: s, docs: map[s] }; });
  }

  function rngFrom(seed) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    return function () {
      h += 0x6d2b79f5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(arr, n, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a.slice(0, n);
  }

  /* درس = فئة. كل فئة بتاخد ٢ سهل + ٢ متوسط + ٢ صعب (٢٠٠/٤٠٠/٦٠٠). */
  function lessonsOf(docs, subject) {
    var byLesson = {};
    var order = [];
    docs.forEach(function (d) {
      if ((d.subject || "").trim() !== subject) return;
      var key = (d.lesson || d.title || d.id || "درس").trim();
      if (!byLesson[key]) { byLesson[key] = { name: key, qs: [] }; order.push(key); }
      (d.questions || []).forEach(function (q, i) {
        var opts = q.a || q.choices || [];
        if (!opts || opts.length < 2) return;
        if (!String(q.q || q.prompt || "").trim()) return;
        byLesson[key].qs.push({
          q: String(q.q || q.prompt || "").trim(),
          a: opts.slice(0, 6).map(function (x) { return String(x); }),
          c: typeof q.c === "number" ? q.c : (typeof q.answer_index === "number" ? q.answer_index : 0),
          why: String(q.why || q.explanation || ""),
          level: String(q.level || ""),
          doc: d.id || "",
          docTitle: d.title || ""
        });
      });
    });
    return order.map(function (k) { return byLesson[k]; }).filter(function (g) { return g.qs.length > 0; });
  }

  function levelBucket(q) {
    var l = q.level || "";
    if (l.indexOf("سهل") >= 0) return 0;
    if (l.indexOf("صعب") >= 0) return 2;
    if (l.indexOf("متوسط") >= 0) return 1;
    return 1;
  }

  function buildBoard(subject, seed) {
    var docs = allDocs();
    var groups = lessonsOf(docs, subject);
    var ready = groups.filter(function (g) { return g.qs.length >= 6; });
    var use = ready.slice(0, 6);
    if (use.length < 6) {
      groups.forEach(function (g) {
        if (use.length >= 6) return;
        if (use.indexOf(g) < 0) use.push(g);
      });
    }
    var rand = rngFrom(seed + "|" + subject);
    var cats = [];
    var cells = [];
    use.forEach(function (g, ci) {
      var buckets = [[], [], []];
      g.qs.forEach(function (q) { buckets[levelBucket(q)].push(q); });
      var chosen = [];
      var take = [];
      for (var b = 0; b < 3; b++) {
        var got = pick(buckets[b], 2, rand);
        got.forEach(function (q) { take.push({ q: q, val: [200, 400, 600][b] }); });
      }
      if (take.length < 6) {
        var rest = g.qs.filter(function (q) {
          return !take.some(function (t) { return t.q === q; });
        });
        pick(rest, 6 - take.length, rand).forEach(function (q) { take.push({ q: q, val: 400 }); });
      }
      // ترتيب الخانات: ٢٠٠، ٢٠٠، ٤٠٠، ٤٠٠، ٦٠٠، ٦٠٠
      var vals = [200, 200, 400, 400, 600, 600];
      take.sort(function (x, y) { return x.val - y.val; });
      cats.push({ name: g.name, count: g.qs.length });
      for (var i = 0; i < 6; i++) {
        var t = take[i] || null;
        cells.push({
          cat: ci,
          val: vals[i],
          q: t ? t.q : null,
          used: false,
          mark: ""            // win | lose
        });
      }
    });
    return { cats: cats, cells: cells, ready: ready.length, total: groups.length };
  }

  /* ---------------------------------------------------------------- الحالة */
  var S = null;
  var mode = "host";
  var root = null;
  var ch = null;
  var ticker = null;
  var saveTimer = null;
  var bcastTimer = null;

  function newState(subject, teamNames, seed) {
    var b = buildBoard(subject, seed);
    var teams = teamNames.map(function (n, i) {
      return { name: n, color: TEAM_COLORS[i % TEAM_COLORS.length], score: 0, helps: 3 };
    });
    return {
      v: 1,
      id: "cls-" + seed,
      subject: subject,
      createdAt: nowMs(),
      updatedAt: nowMs(),
      teams: teams,
      turn: 0,
      cats: b.cats,
      cells: b.cells,
      ready: b.ready,
      total: b.total,
      active: null,      // {cell, phase:'ask'|'steal', team, stealTeam, boost, helpUsed, revealed}
      t: null,           // {ends, left, run}
      finished: false,
      log: []
    };
  }

  function save() {
    if (!S) return;
    S.updatedAt = nowMs();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      try { localStorage.setItem(LIVE, JSON.stringify(S)); } catch (e) {}
    }, 120);
    clearTimeout(bcastTimer);
    bcastTimer = setTimeout(function () {
      if (ch) { try { ch.postMessage({ t: "state", s: S }); } catch (e) {} }
    }, 40);
  }
  function saveNow() {
    if (!S) return;
    S.updatedAt = nowMs();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    try { localStorage.setItem(LIVE, JSON.stringify(S)); } catch (e) {}
    if (ch) { try { ch.postMessage({ t: "state", s: S }); } catch (e) {} }
  }

  /* ---------------------------------------------------------------- الرسومات */
  function buildRoot() {
    if (root) return root;
    root = el("div", "");
    root.id = "clsRoot";
    root.innerHTML = [
      '<div class="cls-head">',
      '  <div class="cls-brand"><b>وضع الفصل</b><small id="clsSub">مدينة العلم</small></div>',
      '  <div class="cls-teams" id="clsTeams"></div>',
      '  <div class="cls-hbtns" id="clsHbtns"></div>',
      '</div>',
      '<div class="cls-body"><div class="cls-board" id="clsBoard"></div>',
      '  <div class="cls-ask" id="clsAsk" role="dialog" aria-modal="true" aria-labelledby="clsQText"></div>',
      '</div>',
      '<div class="cls-dock" id="clsDock"></div>',
      '<div class="cls-sheet" id="clsSetup"></div>',
      '<div class="cls-sheet" id="clsEnd"></div>',
      '<div class="cls-sheet" id="clsResume"></div>'
    ].join("");
    document.body.appendChild(root);
    return root;
  }

  function renderTeams() {
    var box = $("#clsTeams");
    if (!box) return;
    box.innerHTML = "";
    S.teams.forEach(function (t, i) {
      var d = el("div", "cls-team" + (i === S.turn && !S.finished ? " turn" : ""));
      d.style.setProperty("--tc", t.color);
      d.innerHTML =
        '<span class="t-dot"></span>' +
        '<span class="t-name">' + esc(t.name) + "</span>" +
        '<span class="t-score">' + ar(t.score) + "</span>" +
        '<span class="t-help">' + ar(t.helps) + " وسيلة</span>";
      box.appendChild(d);
    });
  }

  function renderHead() {
    var sub = $("#clsSub");
    if (sub) sub.textContent = S.subject + " · " + ar(S.cats.length) + " فئات";
    var btns = $("#clsHbtns");
    if (!btns) return;
    btns.innerHTML = "";
    try {
      if (mode === "host" && window.MadinaClassBooks && window.MadinaClassBooks.hostPanel)
        window.MadinaClassBooks.hostPanel(root);
    } catch (e) {}
    if (mode === "host") {
      var b1 = el("button", "cls-btn ghost", "شاشة العرض");
      b1.onclick = openDisplay;
      btns.appendChild(b1);
    }
    var b2 = el("button", "cls-btn ghost", "إنهاء");
    b2.onclick = function () { if (mode === "host") askEnd(); };
    if (mode !== "host") b2.style.display = "none";
    btns.appendChild(b2);
  }

  function renderBoard() {
    var board = $("#clsBoard");
    if (!board) return;
    board.innerHTML = "";
    S.cats.forEach(function (c, ci) {
      var col = el("div", "cls-col");
      var h = el("div", "cls-cat", esc(shortName(c.name)));
      h.title = c.name + " — " + ar(c.count) + " سؤال متاح";
      h.setAttribute("aria-label", c.name);
      col.appendChild(h);
      for (var row = 0; row < 6; row++) {
        var idx = ci * 6 + row;
        var cell = S.cells[idx];
        if (!cell) { col.appendChild(el("div", "cls-cell used", "")); continue; }
        var b = el("button", "cls-cell v" + cell.val + (cell.used ? " used" : "") + (cell.mark ? " " + cell.mark : ""));
        b.type = "button";
        b.setAttribute("data-idx", String(idx));
        b.textContent = cell.used ? (cell.mark === "win" ? "✓" : cell.mark === "lose" ? "✕" : "•") : ar(cell.val);
        b.setAttribute("aria-label",
          c.name + " — " + ar(cell.val) + " نقطة" +
          (cell.used ? " (اتقفلت)" : ""));
        if (!cell.used && !S.finished && mode === "host" && cell.q) {
          b.onclick = (function (i) { return function () { openCell(i); }; })(idx);
        } else {
          b.disabled = true;
        }
        col.appendChild(b);
      }
      board.appendChild(col);
    });
  }

  function renderDock() {
    var dock = $("#clsDock");
    if (!dock) return;
    dock.innerHTML = "";
    var a = S.active;

    var mkBtn = function (txt, cls, fn, dis) {
      var b = el("button", "cls-btn " + (cls || ""), txt);
      b.disabled = !!dis;
      b.onclick = fn;
      dock.appendChild(b);
      return b;
    };

    mkBtn("كشف", "", function () { reveal(); }, !a || a.revealed);
    mkBtn("صح ✓", "ok", function () { judge(true); }, !a);
    mkBtn("غلط ✕", "bad", function () { judge(false); }, !a);
    dock.appendChild(el("span", "d-sep"));

    var team = a ? (a.phase === "steal" ? a.stealTeam : a.team) : S.turn;
    var t = S.teams[team] || S.teams[0];
    Object.keys(HELP_NAMES).forEach(function (k) {
      var canUse = a && !a.revealed && t.helps > 0 && !a.helpUsed;
      var b = mkBtn(HELP_NAMES[k], "cls-help" + (a && a.helpUsed === k ? " on" : ""), function () { useHelp(k); }, !canUse);
      b.innerHTML = HELP_NAMES[k] + " <b>" + ar(t.helps) + "</b>";
      b.title = canUse ? "وسيلة لـ" + t.name : "مش متاحة دلوقتي";
    });
    dock.appendChild(el("span", "d-sep"));

    var timer = $("#clsTimer");
    mkBtn(S.t && S.t.run ? "وقفة" : "كمّل", "", function () { togglePause(); }, !a || a.revealed);
    mkBtn("+٣٠ث", "", function () { addTime(30000); }, !a || a.revealed);
    dock.appendChild(el("span", "d-spacer"));
    mkBtn("التالي", "ghost", function () { nextTurn(true); });
    mkBtn("قفل", "ghost", function () { closeActive("lose"); }, !a);
    mkBtn("إخفاء", "ghost", function () { toggleDock(); });
  }

  function renderAsk() {
    var box = $("#clsAsk");
    if (!box) return;
    var a = S.active;
    if (!a) { box.classList.remove("on"); return; }
    var cell = S.cells[a.cell];
    var q = cell && cell.q;
    if (!q) { box.classList.remove("on"); return; }
    var team = a.phase === "steal" ? a.stealTeam : a.team;
    var tt = S.teams[team];
    var keys = ["أ", "ب", "ج", "د", "ه", "و"];
    var html = [];
    html.push('<div class="cls-ask-top">');
    html.push('<div class="cls-ask-meta">');
    html.push('<span class="pill">' + esc(S.cats[cell.cat].name) + "</span>");
    html.push('<span class="pill">' + ar(cell.val) + (a.boost ? " ×٢" : "") + " نقطة</span>");
    html.push('<span class="pill ' + (a.phase === "steal" ? "steal" : "turn") + '">' +
      (a.phase === "steal" ? "خطفة: " : "دور ") + esc(tt.name) + "</span>");
    html.push("</div>");
    html.push('<div class="cls-timer" id="clsTimer" aria-live="off">--</div>');
    html.push("</div>");
    html.push('<div class="cls-q-card">');
    html.push('<div class="cls-q-cat">' + esc(q.docTitle || "") + "</div>");
    html.push('<div class="cls-q-text" id="clsQText">' + esc(q.q) + "</div>");
    html.push('<div class="cls-choices">');
    q.a.forEach(function (opt, i) {
      var cls = "cls-choice";
      if (a.revealed && i === q.c) cls += " right";
      html.push('<div class="' + cls + '"><span class="k">' + keys[i] + "</span><span>" + esc(opt) + "</span></div>");
    });
    html.push("</div>");
    html.push('<div class="cls-q-why' + (a.revealed && q.why ? " on" : "") + '">' + esc(q.why || "") + "</div>");
    html.push("</div>");
    box.innerHTML = html.join("");
    box.classList.add("on");
    if (mode === "display") box.querySelectorAll(".cls-choice").forEach(function (n) { n.style.cursor = "default"; });
    paintTimer();
  }

  function renderAll() {
    if (!root || !S) return;
    renderTeams();
    renderHead();
    renderBoard();
    renderDock();
    renderAsk();
  }

  /* ---------------------------------------------------------------- المؤقت */
  function startTimer(ms) {
    S.t = { ends: nowMs() + ms, left: ms, run: true };
  }
  function timerLeft() {
    if (!S.t) return 0;
    if (!S.t.run) return Math.max(0, S.t.left);
    return Math.max(0, S.t.ends - nowMs());
  }
  function paintTimer() {
    var n = $("#clsTimer");
    if (!n || !S.t) return;
    var ms = timerLeft();
    var s = Math.ceil(ms / 1000);
    n.textContent = ar(s);
    n.classList.toggle("low", s <= 10 && s > 0);
    n.classList.toggle("paused", !S.t.run);
    if (ms === 0 && S.t.run) { S.t.run = false; onTimeout(); }
  }
  function onTimeout() {
    var a = S.active;
    if (!a || a.revealed) return;
    if (a.phase === "ask") {
      startSteal();
    } else {
      closeActive("lose");
    }
    saveNow();
    renderAll();
  }
  function togglePause() {
    if (!S.t) return;
    if (S.t.run) { S.t.left = timerLeft(); S.t.run = false; }
    else { S.t.ends = nowMs() + S.t.left; S.t.run = true; }
    saveNow(); renderAll();
  }
  function addTime(ms) {
    if (!S.t) return;
    if (S.t.run) S.t.ends += ms;
    else S.t.left += ms;
    saveNow(); paintTimer();
  }

  /* ---------------------------------------------------------------- اللعب */
  function openCell(idx) {
    if (!S || S.finished || mode !== "host") return;
    var cell = S.cells[idx];
    if (!cell || cell.used) return;
    if (!cell.q) return;
    S.active = {
      cell: idx, phase: "ask", team: S.turn, stealTeam: null,
      boost: false, helpUsed: "", revealed: false
    };
    startTimer(60000);
    S.log.push({ at: nowMs(), k: "open", cell: idx, team: S.turn });
    saveNow(); renderAll();
  }

  function startSteal() {
    var a = S.active;
    if (!a) return;
    a.phase = "steal";
    a.stealTeam = (a.team + 1) % S.teams.length;
    a.revealed = false;
    startTimer(10000);
    S.log.push({ at: nowMs(), k: "steal", cell: a.cell, team: a.stealTeam });
  }

  function reveal() {
    var a = S.active;
    if (!a) return;
    a.revealed = true;
    if (S.t && S.t.run) { S.t.left = timerLeft(); S.t.run = false; }
    saveNow(); renderAsk(); renderDock();
  }

  function judge(ok) {
    var a = S.active;
    if (!a) return;
    var cell = S.cells[a.cell];
    var teamIdx = a.phase === "steal" ? a.stealTeam : a.team;
    var team = S.teams[teamIdx];
    if (ok) {
      var pts = cell.val * (a.boost ? 2 : 1);
      team.score += pts;
      cell.used = true; cell.mark = "win";
      S.log.push({ at: nowMs(), k: "score", cell: a.cell, team: teamIdx, pts: pts, phase: a.phase });
      S.active = null;
      S.t = null;
      S.turn = a.phase === "steal" ? a.stealTeam : (a.team + 1) % S.teams.length;
    } else {
      if (a.phase === "ask") {
        startSteal();
        saveNow(); renderAll();
        return;
      }
      cell.used = true; cell.mark = "lose";
      S.log.push({ at: nowMs(), k: "miss", cell: a.cell, team: teamIdx });
      S.active = null; S.t = null;
      S.turn = (a.team + 1) % S.teams.length;
    }
    if (S.cells.every(function (c) { return c.used; })) S.finished = true;
    saveNow();
    renderAll();
    if (S.finished) showEnd();
  }

  function closeActive(mark) {
    var a = S.active;
    if (!a) return;
    var cell = S.cells[a.cell];
    cell.used = true;
    cell.mark = mark === "win" ? "win" : "lose";
    S.log.push({ at: nowMs(), k: "close", cell: a.cell, mark: mark });
    S.active = null; S.t = null;
    S.turn = (a.team + 1) % S.teams.length;
    if (S.cells.every(function (c) { return c.used; })) S.finished = true;
    saveNow(); renderAll();
    if (S.finished) showEnd();
  }

  function nextTurn(manual) {
    if (!S) return;
    if (S.active) { closeActive("lose"); return; }
    S.turn = (S.turn + 1) % S.teams.length;
    if (manual) S.log.push({ at: nowMs(), k: "turn", team: S.turn });
    saveNow(); renderAll();
  }

  function useHelp(kind) {
    var a = S.active;
    if (!a || a.revealed) return;
    var teamIdx = a.phase === "steal" ? a.stealTeam : a.team;
    var t = S.teams[teamIdx];
    if (t.helps <= 0 || a.helpUsed) return;
    t.helps -= 1;
    a.helpUsed = kind;
    if (kind === "double") a.boost = true;
    if (kind === "shout") addTime(20000);
    if (kind === "google") addTime(30000);
    S.log.push({ at: nowMs(), k: "help", cell: a.cell, team: teamIdx, help: kind });
    saveNow(); renderAll();
  }

  function askEnd() {
    if (!S) return;
    if (!confirm("إنهاء المباراة وإظهار النتيجة؟")) return;
    S.finished = true;
    saveNow(); renderAll(); showEnd();
  }

  function toggleDock() {
    var dock = $("#clsDock");
    if (!dock) return;
    var hidden = dock.style.display === "none";
    dock.style.display = hidden ? "" : "none";
    var fab = $("#clsFab");
    if (!hidden) {
      if (!fab) {
        fab = el("button", "cls-btn", "شريط الحكم");
        fab.id = "clsFab";
        fab.style.cssText = "position:absolute;bottom:10px;inset-inline-start:10px;z-index:20;opacity:.55";
        fab.onclick = function () { dock.style.display = ""; fab.remove(); };
        root.appendChild(fab);
      }
    } else if (fab) fab.remove();
  }

  /* ---------------------------------------------------------------- شاشة العرض */
  function openDisplay() {
    var url = location.pathname + "?class=display";
    var w = window.open(url, "madinaClassDisplay", "width=1280,height=800");
    if (!w) alert("المتصفح منع فتح النافذة. افتح الرابط ده في نافذة تانية:\n" + location.origin + url);
  }

  /* ---------------------------------------------------------------- البداية */
  function showSetup() {
    var box = $("#clsSetup");
    if (!box) return;
    var docs = allDocs();
    var subs = subjectsOf(docs);
    var sub = S ? S.subject : "عربي";
    if (!subs.some(function (x) { return x.name === sub; }) && subs.length) sub = subs[0].name;

    function counts(s) {
      var g = lessonsOf(docs, s);
      var ready = g.filter(function (x) { return x.qs.length >= 6; }).length;
      return { ready: ready, total: g.length };
    }
    var c = counts(sub);
    var teamCount = S ? S.teams.length : 2;

    box.innerHTML = [
      '<div class="cls-card">',
      "<h1>وضع الفصل</h1>",
      '<p class="lead">المعلم هو المضيف والحكم: بيفتح الشاشة على البروجكتر، والفرق فصول، ',
      "وهو اللي بيكشف الإجابة ويحتسب النقاط. الأسئلة من المنهج.</p>",
      '<div class="cls-field"><label for="clsSubject">المادة</label>',
      '<select id="clsSubject">',
      subs.map(function (x) {
        var cc = counts(x.name);
        return '<option value="' + esc(x.name) + '"' + (x.name === sub ? " selected" : "") + ">" +
          esc(x.name) + " — " + ar(cc.ready) + " فئة جاهزة</option>";
      }).join(""),
      "</select></div>",
      '<div class="cls-note" id="clsReady"></div>',
      '<div class="cls-field"><label>عدد الفرق (فصول)</label><div class="cls-teampick" id="clsTeamPick">',
      [2, 3, 4].map(function (n) {
        return '<button type="button" data-n="' + n + '"' + (n === teamCount ? ' class="on"' : "") + ">" + ar(n) + "</button>";
      }).join(""),
      "</div></div>",
      '<div class="cls-field"><label>أسماء الفصول</label><div class="cls-names" id="clsNames"></div></div>',
      '<div class="cls-actions"><button class="cls-btn primary big" id="clsStart">ابدأ المباراة</button>',
      (hasResume() ? '<button class="cls-btn big" id="clsResumeBtn">استكمال آخر مباراة</button>' : ""),
      "</div>",
      "</div>"
    ].join("");
    box.classList.add("on");

    var names = [];
    for (var i = 0; i < 4; i++) names.push("فصل " + ["أ", "ب", "ج", "د"][i]);
    if (S && S.teams) S.teams.forEach(function (t, i) { names[i] = t.name; });

    function paintReady() {
      var s = $("#clsSubject").value;
      var cc = counts(s);
      var n = $("#clsReady");
      if (cc.ready >= 6) {
        n.className = "cls-note";
        n.textContent = "المادة دي فيها " + ar(cc.ready) + " فئة جاهزة — اللوحة هتاخد " + ar(6) + " فئات × ٦ خانات (٢٠٠ / ٤٠٠ / ٦٠٠).";
      } else if (cc.ready > 0) {
        n.className = "cls-note warn";
        n.textContent = "المادة دي فيها " + ar(cc.ready) + " فئة جاهزة بس من " + ar(cc.total) +
          ". اللوحة هتكمل من فئات أقل من ٦ أسئلة، والخانات اللي ملهاش سؤال هتتقفل.";
      } else {
        n.className = "cls-note bad";
        n.textContent = "المادة دي ملهاش أسئلة كفاية لوضع الفصل. اختار مادة تانية.";
      }
    }
    function paintNames() {
      var box2 = $("#clsNames");
      box2.innerHTML = "";
      for (var i = 0; i < teamCount; i++) {
        var row = el("div", "row");
        var dot = el("span", "dot");
        dot.style.background = TEAM_COLORS[i % TEAM_COLORS.length];
        var inp = el("input");
        inp.type = "text";
        inp.value = names[i];
        inp.maxLength = 22;
        inp.setAttribute("aria-label", "اسم الفصل " + ar(i + 1));
        inp.oninput = function (i2) { return function (e) { names[i2] = e.target.value; }; }(i);
        row.appendChild(dot); row.appendChild(inp);
        box2.appendChild(row);
      }
    }
    $("#clsSubject").onchange = function () { paintReady(); };
    $("#clsTeamPick").querySelectorAll("button").forEach(function (b) {
      b.onclick = function () {
        teamCount = +b.getAttribute("data-n");
        $("#clsTeamPick").querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        paintNames();
      };
    });
    $("#clsStart").onclick = function () {
      var subject = $("#clsSubject").value;
      var seed = String(nowMs()).slice(-6);
      S = newState(subject, names.slice(0, teamCount), seed);
      box.classList.remove("on");
      saveNow(); renderAll();
    };
    var rb = $("#clsResumeBtn");
    if (rb) rb.onclick = function () { box.classList.remove("on"); renderAll(); };

    paintReady();
    paintNames();
  }

  function hasResume() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return false;
      var s = JSON.parse(raw);
      return !!(s && s.cells && s.cells.some(function (c) { return !c.used; }) && s.teams);
    } catch (e) { return false; }
  }

  function showEnd() {
    var box = $("#clsEnd");
    if (!box) return;
    var rank = S.teams.map(function (t, i) { return { t: t, i: i }; })
      .sort(function (a, b) { return b.t.score - a.t.score; });
    var top = rank[0] && rank[0].t.score;
    box.innerHTML = [
      '<div class="cls-card">',
      "<h1>النتيجة</h1>",
      '<div class="cls-rank">',
      rank.map(function (r, k) {
        return '<div class="r' + (r.t.score === top && top > 0 ? " first" : "") + '">' +
          '<span class="pos">' + ar(k + 1) + "</span>" +
          '<span class="nm">' + esc(r.t.name) + "</span>" +
          (r.t.score === top && top > 0 ? '<span class="crown">★</span>' : "") +
          '<span class="sc">' + ar(r.t.score) + " نقطة</span></div>";
      }).join(""),
      "</div>",
      '<p class="lead">النتيجة اتحفظت على الجهاز. اعتمادها في مسابقة الفصول الأسبوعية بيتم من لوحة المعلم.</p>',
      '<div class="cls-actions"><button class="cls-btn primary big" id="clsAgain">مباراة جديدة</button>',
      '<button class="cls-btn big" id="clsClose">اقفل وضع الفصل</button></div>',
      "</div>"
    ].join("");
    box.classList.add("on");
    $("#clsAgain").onclick = function () {
      box.classList.remove("on");
      S = null;
      showSetup();
    };
    $("#clsClose").onclick = function () { close(); };
  }

  /* ---------------------------------------------------------------- التشغيل */
  function start(hostMode) {
    mode = hostMode ? "host" : "display";
    buildRoot();
    root.className = mode === "host" ? "host on" : "display on";
    document.documentElement.style.overflow = "hidden";

    if ("BroadcastChannel" in window) {
      try { ch = new BroadcastChannel(CH); } catch (e) { ch = null; }
    }
    if (ch) {
      ch.onmessage = function (ev) {
        var d = ev.data || {};
        if (d.t === "state" && mode === "display" && d.s) {
          S = d.s;
          renderAll();
        } else if (d.t === "hello" && mode === "host" && S) {
          try { ch.postMessage({ t: "state", s: S }); } catch (e) {}
        }
      };
    }

    if (mode === "display") {
      var raw = null;
      try { raw = localStorage.getItem(LIVE) || localStorage.getItem(KEY); } catch (e) {}
      if (raw) {
        try { S = JSON.parse(raw); } catch (e) {}
      }
      if (ch) { try { ch.postMessage({ t: "hello" }); } catch (e) {} }
      if (!S) {
        var box = $("#clsSetup");
        box.innerHTML = '<div class="cls-card"><h1>شاشة العرض</h1><p class="lead">مستنية المباراة تبدأ من شاشة المضيف.</p></div>';
        box.classList.add("on");
      } else {
        renderAll();
      }
      // لو مفيش رسالة وصلت، اطلب الحالة كل ٥ ثواني
      setInterval(function () { if (ch && !S) { try { ch.postMessage({ t: "hello" }); } catch (e) {} } }, 5000);
      return;
    }

    // host: كمّل جلسة قديمة لو موجودة
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved) {
      try {
        var st = JSON.parse(saved);
        if (st && st.cells && st.teams) S = st;
      } catch (e) {}
    }
    if (S && !S.finished) {
      var rs = $("#clsResume");
      rs.innerHTML = '<div class="cls-card"><h1>فيه مباراة مفتوحة</h1>' +
        '<p class="lead">' + esc(S.subject) + " · " + ar(S.cells.filter(function (c) { return c.used; }).length) +
        " من " + ar(S.cells.length) + " خانة اتلعبت · " +
        S.teams.map(function (t) { return esc(t.name) + " " + ar(t.score); }).join(" · ") + "</p>" +
        '<div class="cls-actions"><button class="cls-btn primary big" id="clsGoOn">كمّل المباراة</button>' +
        '<button class="cls-btn big" id="clsNew">مباراة جديدة</button></div></div>';
      rs.classList.add("on");
      $("#clsGoOn").onclick = function () { rs.classList.remove("on"); renderAll(); };
      $("#clsNew").onclick = function () {
        rs.classList.remove("on");
        S = null;
        try { localStorage.removeItem(KEY); } catch (e) {}
        showSetup();
      };
    } else {
      S = null;
      showSetup();
    }

    if (ticker) clearInterval(ticker);
    ticker = setInterval(function () {
      if (!S || !S.active || !S.t || !S.t.run) return;
      paintTimer();
    }, 250);

    document.addEventListener("keydown", function (e) {
      if (mode !== "host" || !S || !root.classList.contains("on")) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      var k = e.key;
      if (k === " " || k === "Enter") { if (S.active) { e.preventDefault(); reveal(); } }
      else if (k === "1") { if (S.active) { e.preventDefault(); judge(true); } }
      else if (k === "2") { if (S.active) { e.preventDefault(); judge(false); } }
      else if (k === "p" || k === "P") { if (S.active) togglePause(); }
      else if (k === "h" || k === "H") { toggleDock(); }
      else if (k === "Escape") { if (S.active) closeActive("lose"); }
    });
  }

  function close() {
    if (root) { root.className = ""; }
    document.documentElement.style.overflow = "";
    if (ticker) { clearInterval(ticker); ticker = null; }
  }

  function open(opts) {
    opts = opts || {};
    if (root && root.classList.contains("on")) return;
    start(opts.mode === "display" ? false : true);
  }

  window.MadinaClass = {
    open: open,
    close: close,
    get state() { return S; },
    _build: buildBoard,
    _docs: allDocs
  };

  // تشغيل تلقائي من الرابط فقط
  try {
    var qs = new URLSearchParams(location.search);
    var cv = qs.get("class");
    if (cv === "display") start(false);
    else if (cv === "host" || cv === "1") start(true);
  } catch (e) {}
})();
