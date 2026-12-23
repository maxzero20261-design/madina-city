/* ============================================================================
   مدينة العلم — تحدي اليوم (الطبقة اليومية)
   ملف مستقل بيضيف: تحدي ٥ أسئلة يومي، ستريك بتجميد، ومهمة تعويض.
   بيعتمد على: S (حالة اللعبة) · save() · $ · DOCS · DOCBY · toast() من app1.js
   مفيش أي تعديل على منطق موجود — الملف ده بيضيف فقط.
   ============================================================================ */
(function () {
  "use strict";
  if (window.MadinaDaily) return;

  var DAY_MS = 86400000;
  var OPEN_HOUR = 15;   // ٣ العصر
  var CLOSE_HOUR = 24;  // ١٢ بالليل
  var COUNT = 5;
  var PASS_CATCHUP = 4; // ٤ من ٥ ترجّع الستريك

  /* ---------- أدوات ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dayKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dayKey(new Date()); }
  function yesterday() { var d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); }
  function monthKey() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1); }
  function parseDay(k) { var p = (k || "").split("-"); return new Date(+p[0], (+p[1]) - 1, +p[2]); }
  function diffDays(a, b) { return Math.round((parseDay(b) - parseDay(a)) / DAY_MS); }
  var WNUM = { 3: "تلاتة", 4: "أربعة", 5: "خمسة", 6: "ستة", 7: "سبعة", 8: "تمانية", 9: "تسعة", 10: "عشرة" };
  function wnum(n) { return WNUM[n] || n2ar(n); }

  function n2ar(v) { return String(v).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function hash32(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- بنك الأسئلة ---------- */
  function bank() {
    var docs = (typeof DOCS !== "undefined" && DOCS) ? DOCS : [];
    var entered = (S && S.entered) ? S.entered : {};
    var pool = [], fallback = [];
    docs.forEach(function (doc) {
      if (!doc || !doc.questions || !doc.questions.length) return;
      doc.questions.forEach(function (q, i) {
        if (!q || !q.q || !q.a || !q.a.length) return;
        var item = { doc: doc.id, i: i, q: q.q, a: q.a, c: q.c, why: q.why || "" };
        fallback.push(item);
        if (entered[doc.id] || (S && S.opened && S.opened[doc.id])) pool.push(item);
      });
    });
    return pool.length >= COUNT ? pool : fallback;
  }

  function pickQuestions(day, size) {
    var all = bank();
    if (!all.length) return [];
    var r = rng(hash32("madina-daily|" + day));
    var idx = all.map(function (_, i) { return i; });
    for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return idx.slice(0, Math.min(size, all.length)).map(function (i) { return all[i]; });
  }

  /* ---------- الحالة ---------- */
  function blank(day) {
    return {
      day: day, qs: [], ans: [], done: false, started: 0,
      streak: { n: 0, last: null },
      freeze: { month: monthKey(), used: 0 },
      catchup: null, share: false, best: 0
    };
  }

  function daily() {
    if (!S) return blank(today());
    if (!S.daily || typeof S.daily !== "object") S.daily = blank(today());
    var d = S.daily;
    if (!d.streak) d.streak = { n: 0, last: null };
    if (!d.freeze) d.freeze = { month: monthKey(), used: 0 };
    if (d.freeze.month !== monthKey()) { d.freeze = { month: monthKey(), used: 0 }; }
    if (!Array.isArray(d.ans)) d.ans = [];
    if (!Array.isArray(d.qs)) d.qs = [];
    if (d.day !== today()) {
      // يوم جديد: صفّر محاولة اليوم بس (الستريك والتعويض بيتحسبوا في ensure)
      d.day = today(); d.qs = []; d.ans = []; d.done = false; d.started = 0; d.share = false;
    }
    return d;
  }

  function windowOpen() {
    var h = new Date().getHours();
    return h >= OPEN_HOUR && h < CLOSE_HOUR;
  }

  /* الستريك: بيحسب الفجوة، بيستهلك تجميد لو ينفع، وبيفتح تعويض لو اتكسر */
  function settleStreak(d) {
    var last = d.streak.last;
    if (!last || last === today()) return;
    var gap = diffDays(last, today()) - 1; // عدد الأيام اللي فاتت من غير تحدي
    if (gap <= 0) return;
    var avail = Math.max(0, 2 - d.freeze.used);
    if (gap <= avail) {
      d.freeze.used += gap;
      d.streak.last = yesterday(); // التجميد بيغطي الأيام الفايتة
      return;
    }
    // مفيش تجميد كفاية: الستريك بيتصفّر، وبيفتح تعويض على يوم واحد (امبارح)
    if (d.streak.n > 0) d.catchup = { day: yesterday(), done: false, passed: false };
    d.streak.n = 0;
    d.streak.last = null;
  }

  function ensure() {
    var d = daily();
    settleStreak(d);
    if (!d.qs.length) d.qs = pickQuestions(d.day, COUNT);
    return d;
  }

  /* ---------- الواجهة ---------- */
  var root = null;

  function css() {
    if ($("#dyCss")) return;
    var st = document.createElement("style");
    st.id = "dyCss";
    st.textContent = [
      ".dy-fab{position:fixed;left:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:6px;height:44px;padding:0 12px;border-radius:var(--rad-20);border:1px solid var(--frame);background:var(--grad-panel);color:var(--parch);font:700 11px var(--ui-font);box-shadow:0 6px 18px rgba(0,0,0,.45)}",
      ".dy-fab b{color:var(--gold-soft);font-size:12px}",
      ".dy-fab.done{border-color:var(--green)}",
      ".dy-fab .dy-dot{width:8px;height:8px;border-radius:50%;background:var(--gold);box-shadow:0 0 6px var(--gold)}",
      ".dy-fab.done .dy-dot{background:var(--green);box-shadow:0 0 6px var(--green)}",
      ".dy-sheet{position:fixed;inset:0;z-index:120;display:none;background:rgba(6,4,2,.86);padding:10px}",
      ".dy-sheet.on{display:flex;align-items:flex-end;justify-content:center}",
      ".dy-card{width:100%;max-width:420px;max-height:92vh;overflow:auto;background:var(--grad-panel);border:1px solid var(--frame);border-radius:var(--rad-14) var(--rad-14) 0 0;padding:12px 12px calc(14px + env(safe-area-inset-bottom));color:var(--parch)}",
      ".dy-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}",
      ".dy-h .t{font:800 14px var(--ui-font);color:var(--gold-soft)}",
      ".dy-x{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--sand);font-size:16px;line-height:1}",
      ".dy-sub{font:400 10px var(--ui-font);color:var(--muted);margin-bottom:10px;line-height:1.7}",
      ".dy-q{font:700 12px var(--ui-font);line-height:1.85;margin:6px 0 10px}",
      ".dy-opt{display:block;width:100%;min-height:44px;margin-bottom:8px;padding:10px 12px;border-radius:var(--rad-10);border:1px solid var(--line);background:var(--ink-2);color:var(--parch);font:400 11px var(--ui-font);text-align:right;line-height:1.7}",
      ".dy-opt.ok{border-color:var(--green);color:var(--green)}",
      ".dy-opt.bad{border-color:var(--red);color:var(--red)}",
      ".dy-opt[disabled]{opacity:.85}",
      ".dy-fb{margin:8px 0 10px;padding:9px 10px;border-radius:var(--rad-8);border:1px solid var(--line);background:rgba(255,255,255,.03);font:400 10px var(--ui-font);line-height:1.8}",
      ".dy-fb.ok{border-color:var(--green)} .dy-fb.bad{border-color:var(--red)}",
      ".dy-btn{width:100%;min-height:44px;border-radius:var(--rad-10);border:1px solid var(--frame);background:var(--grad-panel);color:var(--gold-soft);font:700 12px var(--ui-font);margin-top:4px}",
      ".dy-btn.gold{background:linear-gradient(180deg,var(--gold-soft),var(--gold));color:var(--ink-0);border-color:var(--gold)}",
      ".dy-row{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:10px 0}",
      ".dy-pips{display:flex;gap:5px} .dy-pips i{width:9px;height:9px;border-radius:50%;background:var(--line);display:block}",
      ".dy-pips i.ok{background:var(--green)} .dy-pips i.bad{background:var(--red)} .dy-pips i.cur{outline:1px solid var(--gold)}",
      ".dy-big{font:800 26px var(--ui-font);color:var(--gold-soft);text-align:center;margin:6px 0}",
      ".dy-note{font:400 9.5px var(--ui-font);color:var(--muted);text-align:center;line-height:1.8}",
      ".dy-grid{display:flex;gap:6px;justify-content:center;margin:2px 0 4px}",
      ".dy-grid i{width:26px;height:26px;border-radius:var(--rad-3);display:flex;align-items:center;justify-content:center;font:700 12px var(--ui-font);font-style:normal;border:1px solid var(--line)}",
      ".dy-grid i.ok{background:var(--green);color:var(--ink-0);border-color:var(--green)}",
      ".dy-grid i.no{background:var(--red);color:var(--parch);border-color:var(--red)}",
      ".dy-share{width:100%;min-height:64px;margin-top:8px;padding:8px;border-radius:var(--rad-8);border:1px dashed var(--line);background:var(--ink-0);color:var(--sand);font:400 10px var(--ui-font);line-height:1.7;resize:none}",
      "@media (min-width:520px){.dy-sheet{align-items:center} .dy-card{border-radius:var(--rad-14)}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function card(children) {
    if (!root) {
      root = el("div", "dy-sheet");
      root.addEventListener("click", function (e) { if (e.target === root) close(); });
      document.body.appendChild(root);
    }
    root.innerHTML = "";
    var c = el("div", "dy-card");
    var h = el("div", "dy-h");
    var t = el("div", "t", "تحدي اليوم");
    var x = el("button", "dy-x", "×");
    x.type = "button"; x.setAttribute("aria-label", "إغلاق"); x.onclick = close;
    h.appendChild(t); h.appendChild(x);
    c.appendChild(h);
    children.forEach(function (n) { c.appendChild(n); });
    root.appendChild(c);
    root.classList.add("on");
    return c;
  }

  function close() { if (root) root.classList.remove("on"); }

  function open() {
    css();
    var d = ensure();
    save();
    if (d.done) return result();
    if (d.catchup && !d.catchup.done && d.catchup.day === yesterday()) return catchupOffer();
    if (!windowOpen()) return closedWindow();
    return quiz(0);
  }

  function closedWindow() {
    var c = card([]);
    var big = el("div", "dy-big", "لسه مقفول");
    var n = el("div", "dy-note", "تحدي اليوم بيفتح ٣ العصر ويقفل ١٢ بالليل. الأسئلة الخمسة ثابتة لطلبة صفك النهارده — محاولة واحدة.");
    c.appendChild(big); c.appendChild(n);
    var b = el("button", "dy-btn", "تمام");
    b.type = "button"; b.onclick = close; c.appendChild(b);
  }

  function quiz(from) {
    var d = ensure();
    if (!d.qs.length) {
      var c = card([]);
      c.appendChild(el("div", "dy-big", "مفيش أسئلة"));
      c.appendChild(el("div", "dy-note", "لسه مفيش أسئلة متاحة. افتح وثيقة الأول عشان تتجمع الأسئلة."));
      var b = el("button", "dy-btn", "تمام"); b.type = "button"; b.onclick = close; c.appendChild(b);
      return;
    }
    if (!d.started) d.started = Date.now();
    var i = Math.min(from, d.qs.length - 1);
    var q = d.qs[i];

    var c = card([]);
    var pips = el("div", "dy-pips");
    for (var k = 0; k < d.qs.length; k++) {
      var p = el("i", d.ans[k] === true ? "ok" : (d.ans[k] === false ? "bad" : (k === i ? "cur" : "")));
      pips.appendChild(p);
    }
    var row = el("div", "dy-row");
    row.appendChild(el("div", "dy-sub", "سؤال " + n2ar(i + 1) + " من " + n2ar(d.qs.length)));
    row.appendChild(pips);
    c.appendChild(row);
    c.appendChild(el("div", "dy-q", q.q));

    var locked = typeof d.ans[i] === "boolean";
    q.a.forEach(function (opt, oi) {
      var b = el("button", "dy-opt", opt);
      b.type = "button";
      if (locked) {
        b.disabled = true;
        if (oi === q.c) b.classList.add("ok");
      }
      b.onclick = function () { pick(i, oi); };
      c.appendChild(b);
    });

    if (locked) {
      var fb = el("div", "dy-fb " + (d.ans[i] ? "ok" : "bad"), (d.ans[i] ? "صح. " : "غلط. ") + (q.why || ""));
      c.appendChild(fb);
      var nb = el("button", "dy-btn gold", i < d.qs.length - 1 ? "السؤال اللي بعده" : "شوف نتيجتك");
      nb.type = "button";
      nb.onclick = function () { if (i < d.qs.length - 1) quiz(i + 1); else finish(); };
      c.appendChild(nb);
    } else {
      c.appendChild(el("div", "dy-note", "محاولة واحدة — اختار وإجابة السؤال بتتقفل."));
    }
  }

  function pick(i, oi) {
    var d = ensure();
    if (typeof d.ans[i] === "boolean") return;
    var q = d.qs[i];
    var ok = (oi === q.c);
    d.ans[i] = ok;
    try { if (typeof masteryHit === "function" && q.doc) masteryHit({ id: q.doc }, q.i, ok); } catch (e) {}
    save();
    quiz(i);
  }

  function finish() {
    var d = ensure();
    var score = d.ans.filter(function (v) { return v === true; }).length;
    d.done = true;
    if (d.streak.last !== today()) {
      var gap = d.streak.last ? diffDays(d.streak.last, today()) : 999;
      d.streak.n = (gap === 1) ? (d.streak.n || 0) + 1 : 1;
      d.streak.last = today();
    }
    if (score > (d.best || 0)) d.best = score;
    save();
    result();
  }

  function result() {
    var d = ensure();
    var score = d.ans.filter(function (v) { return v === true; }).length;
    var c = card([]);
    c.appendChild(el("div", "dy-note", "إجابة صح"));
    var head = (score === d.qs.length) ? "كلهم صح" : (score === 0 ? "ولا واحد صح" : n2ar(score) + " من " + wnum(d.qs.length));
    c.appendChild(el("div", "dy-big", head));

    var g = el("div", "dy-grid");
    d.ans.forEach(function (v) {
      var cell = el("i", v === true ? "ok" : (v === false ? "no" : ""));
      cell.textContent = v === true ? "✓" : (v === false ? "✕" : "");
      g.appendChild(cell);
    });
    c.appendChild(g);
    c.appendChild(el("div", "dy-note", "من أصل " + wnum(d.qs.length) + " · ستريكك " + n2ar(d.streak.n) + " يوم · تجميد متاح " + n2ar(Math.max(0, 2 - d.freeze.used)) + " من ٢"));

    var grid = "";
    d.ans.forEach(function (v) { grid += v === true ? "🟩" : (v === false ? "🟥" : "⬜"); });
    var text = "تحدي اليوم — مدينة العلم\n" + grid + "\n" + n2ar(score) + "/" + n2ar(d.qs.length) + " · ستريك " + n2ar(d.streak.n) + " يوم\n" + d.day;
    var ta = el("textarea", "dy-share");
    ta.value = text; ta.readOnly = true; ta.setAttribute("rows", "4");
    c.appendChild(ta);

    var cp = el("button", "dy-btn", "انسخ النتيجة");
    cp.type = "button";
    cp.onclick = function () {
      ta.select(); ta.setSelectionRange(0, 9999);
      var done = false;
      try { done = document.execCommand("copy"); } catch (e) { done = false; }
      if (!done && navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { toast("اتنسخت — ابعتها لصاحبك"); }, function () { toast("انسخها بإيدك من الصندوق", "bad"); }); return; }
      toast(done ? "اتنسخت — ابعتها لصاحبك" : "انسخها بإيدك من الصندوق", done ? null : "bad");
    };
    c.appendChild(cp);

    var b = el("button", "dy-btn gold", "تمام");
    b.type = "button"; b.onclick = close; c.appendChild(b);
    refreshFab();
  }

  function catchupOffer() {
    var d = ensure();
    var c = card([]);
    c.appendChild(el("div", "dy-big", "مهمة تعويض"));
    c.appendChild(el("div", "dy-note", "فاتك يوم من غير تجميد. بدل ما الستريك يبدأ من صفر، حل ٥ أسئلة من درس امبارح — لو جبت ٤ صح، الستريك بيرجع."));
    var b = el("button", "dy-btn gold", "يلا نصلّح");
    b.type = "button";
    b.onclick = function () { catchupQuiz(0); };
    c.appendChild(b);
    var s = el("button", "dy-btn", "سيبها لبكرة");
    s.type = "button"; s.onclick = function () { d.catchup = null; save(); close(); };
    c.appendChild(s);
  }

  function catchupQuiz(from) {
    var d = ensure();
    var qs = d.catchup.qs || (d.catchup.qs = pickQuestions(d.catchup.day, COUNT));
    var ans = d.catchup.ans || (d.catchup.ans = []);
    var i = Math.min(from, qs.length - 1);
    var q = qs[i];
    var c = card([]);
    c.appendChild(el("div", "dy-sub", "مهمة تعويض · سؤال " + n2ar(i + 1) + " من " + n2ar(qs.length)));
    c.appendChild(el("div", "dy-q", q.q));
    var locked = typeof ans[i] === "boolean";
    q.a.forEach(function (opt, oi) {
      var b = el("button", "dy-opt", opt);
      b.type = "button";
      if (locked) { b.disabled = true; if (oi === q.c) b.classList.add("ok"); }
      b.onclick = function () {
        if (typeof ans[i] === "boolean") return;
        ans[i] = (oi === q.c);
        save();
        catchupQuiz(i);
      };
      c.appendChild(b);
    });
    if (locked) {
      c.appendChild(el("div", "dy-fb " + (ans[i] ? "ok" : "bad"), (ans[i] ? "صح. " : "غلط. ") + (q.why || "")));
      var nb = el("button", "dy-btn gold", i < qs.length - 1 ? "اللي بعده" : "شوف النتيجة");
      nb.type = "button";
      nb.onclick = function () {
        if (i < qs.length - 1) return catchupQuiz(i + 1);
        var score = ans.filter(function (v) { return v === true; }).length;
        d.catchup.done = true;
        d.catchup.passed = score >= PASS_CATCHUP;
        if (d.catchup.passed) { d.streak.n = 1; d.streak.last = yesterday(); }
        save();
        var c2 = card([]);
        c2.appendChild(el("div", "dy-big", d.catchup.passed ? "رجعت" : "معلش"));
        c2.appendChild(el("div", "dy-note", d.catchup.passed
          ? "الستريك رجع. كمّل النهارده وهو بيكمل معاك."
          : "الستريك بدأ من جديد — ومش مشكلة. تحدي النهارده لسه مستنيك."));
        var b2 = el("button", "dy-btn gold", "تمام"); b2.type = "button"; b2.onclick = function () { close(); open(); }; c2.appendChild(b2);
        refreshFab();
      };
      c.appendChild(nb);
    }
  }

  /* ---------- تاب «تحدي اليوم» جوه شاشة تحدي ---------- */
  function renderTabPanel() {
    var box = $("#tahDaily");
    if (!box) return;
    var d = daily();
    box.innerHTML = "";
    var wrap = el("div", "mpanel");
    wrap.style.margin = "8px 10px";
    var catchupNow = !!(d.catchup && !d.catchup.done && d.catchup.day === yesterday());
    var canStart = !!(d.done || catchupNow || windowOpen());
    var st;
    if (d.done) st = "خلصت تحدي النهارده · شوف نتيجتك";
    else if (catchupNow) st = "عندك مهمة تعويض من امبارح";
    else if (windowOpen()) st = "٥ أسئلة · محاولة واحدة · لحد ١٢ بالليل";
    else st = "بيفتح ٣ العصر — استنى الميعاد";
    wrap.appendChild(el("div", "dy-note", "تحدي اليوم"));
    var b1 = el("div", "dy-big", d.done ? "خلص" : (canStart ? "جاهز" : "مقفول"));
    b1.style.margin = "4px 0";
    wrap.appendChild(b1);
    wrap.appendChild(el("div", "dy-note", st));
    var b = el("button", "dy-btn gold", d.done ? "شوف النتيجة" : (canStart ? "ابدأ" : "بيفتح ٣ العصر"));
    b.type = "button";
    b.style.marginTop = "8px";
    if (!canStart) { b.disabled = true; b.style.opacity = "0.55"; b.style.cursor = "default"; }
    else b.onclick = open;
    wrap.appendChild(b);
    box.appendChild(wrap);
  }

  function mountTab() {
    var tabs = $("#tahTabs"), screen = $("#tahaddiScreen");
    if (!tabs || !screen || $("#tahDaily")) return;
    var b = el("button", "ttab");
    b.type = "button";
    b.dataset.ttab = "daily";
    b.textContent = "تحدي اليوم";
    b.addEventListener("click", function () { setTimeout(renderTabPanel, 0); });
    tabs.appendChild(b);
    var p = el("div", "tahpanel");
    p.id = "tahDaily";
    screen.appendChild(p);
    try { if (typeof TAH_TABS !== "undefined") TAH_TABS.push("daily"); } catch (e) {}
    renderTabPanel();
  }

  /* ---------- الزر العائم ---------- */
  function fab() {
    var b = $("#dyFab");
    if (b) return b;
    css();
    b = el("button", "dy-fab");
    b.id = "dyFab"; b.type = "button";
    b.innerHTML = '<span class="dy-dot"></span><span>تحدي اليوم</span><b id="dyFabN">٠</b>';
    b.onclick = open;
    document.body.appendChild(b);
    return b;
  }

  function refreshFab() {
    var b = fab();
    var d = daily();
    var n = $("#dyFabN");
    if (n) n.textContent = n2ar(d.streak.n || 0);
    b.classList.toggle("done", !!d.done);
    b.title = d.done ? "خلصت تحدي النهارده" : "تحدي اليوم — ٥ أسئلة";
    renderTabPanel();
  }

  var bootTries = 0;
  function boot() {
    if (!S || typeof DOCS === "undefined") {
      if (bootTries++ < 30) setTimeout(boot, 100);
      return;
    }
    css();
    ensure();
    refreshFab();
    mountTab();
    save();
  }

  window.MadinaDaily = { open: open, ensure: ensure, state: function () { return daily(); }, boot: boot };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 0);
})();
