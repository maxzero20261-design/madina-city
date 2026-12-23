/* ============================================================================
   app-week.js — مسابقة الفصول الأسبوعية (الطبقة الاجتماعية)
   بيضيف كارت صغير في شاشة المدينة: مركز فصلك، الفرق للي فوقك، والجائزة.
   البيانات من السيرفر: student_week_board — النقاط من attempts مش من المتصفح.
   لو الدالة مش موجودة على القاعدة (404) الكارت مايظهرش خالص — صفر كسر.
   ملف مستقل: مش بيلمس أي كود موجود.
   ============================================================================ */
(function () {
  "use strict";
  if (window.MadinaWeek) return;

  var SUPA = "https://vocrgfaeemyacgmukkxp.supabase.co";
  var ANON = "sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl";
  var off = false;          /* الدالة مش موجودة — بلاش نحاول تاني */
  var cache = null;         /* آخر رد ناجح */
  var lastAt = 0;
  var busy = false;
  var card = null;

  function $(s) { return document.querySelector(s); }
  function ar(v) {
    return String(v == null ? "" : v).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }
  function token() {
    try {
      if (typeof window.econToken === "function") {
        var t = window.econToken();
        if (t) return t;
      }
    } catch (e) {}
    try {
      var raw = localStorage.getItem("madina-city-v1");
      if (!raw) return null;
      var st = JSON.parse(raw);
      return (st && st.token) || null;
    } catch (e) { return null; }
  }
  function fmtDay(iso) {
    try {
      var d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString("ar-EG", { day: "numeric", month: "short" });
    } catch (e) { return String(iso || ""); }
  }

  function css() {
    if (document.getElementById("wkCss")) return;
    var st = document.createElement("style");
    st.id = "wkCss";
    st.textContent = [
      ".wk-card{margin:0;padding:10px 12px;border-radius:14px;cursor:pointer;box-sizing:border-box;max-width:620px;align-self:flex-start;",
      "background:linear-gradient(180deg,rgba(201,162,39,.16),rgba(201,162,39,.06));",
      "border:1px solid rgba(201,162,39,.45);color:var(--parch,#f6e8c9);",
      "font-family:var(--ui-font,inherit);text-align:start;display:block;width:100%}",
      ".wk-card:active{transform:scale(.995)}",
      ".wk-card:focus-visible{outline:2px solid var(--gold-bright,#f2c53d);outline-offset:2px}",
      ".wk-row1{display:flex;align-items:center;justify-content:space-between;gap:8px}",
      ".wk-k{font-size:12px;font-weight:800;letter-spacing:.2px;color:var(--gold-bright,#f2c53d)}",
      ".wk-r{font-size:11px;font-weight:700;color:var(--parch-2,#e6d7b8);opacity:.85}",
      ".wk-main{margin-top:4px;font-size:14px;font-weight:800;line-height:1.45}",
      ".wk-sub{margin-top:2px;font-size:12px;line-height:1.5;color:var(--sand-soft,#b9a684)}",
      ".wk-sheet .box{max-width:430px}",
      ".wk-head{display:flex;align-items:center;justify-content:space-between;gap:8px}",
      ".wk-list{margin-top:10px;display:flex;flex-direction:column;gap:6px;max-height:46vh;overflow:auto}",
      ".wk-item{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;",
      "background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);font-size:13px}",
      ".wk-item.mine{border-color:rgba(201,162,39,.55);background:rgba(201,162,39,.14)}",
      ".wk-pos{width:26px;flex:0 0 26px;text-align:center;font-weight:800;color:var(--gold-bright,#f2c53d)}",
      ".wk-name{flex:1;font-weight:700}",
      ".wk-pts{font-weight:800;color:var(--parch,#f6e8c9)}",
      ".wk-pts i{font-style:normal;font-size:10px;opacity:.7;margin-inline-start:3px}",
      ".wk-note{margin-top:10px;font-size:11.5px;line-height:1.6;color:var(--sand-soft,#b9a684);text-align:center}",
      ".wk-big{margin-top:8px;font-size:20px;font-weight:900;color:var(--gold-bright,#f2c53d);text-align:center}",
      ""
    ].join("");
    document.head.appendChild(st);
  }

  function paint() {
    var d = cache;
    if (!d || !d.ok || d.enabled === false || !d.me) { hideCard(); return; }
    var me = d.me;
    var rank = Number(me.rank) || 0;
    var total = (d.board || []).length;
    var gap = Number(me.gap) || 0;
    var head, main, sub;
    head = ar(d.prize_gold) + " ذهب للفايز";
    var zero = !Number(me.points) && !Number(me.above_points);
    if (zero) {
      main = "مسابقة الأسبوع لسه ما بدأتش";
      sub = "أول ما طلبة فصلك يجاوبوا صح، فصلك يطلع في الترتيب";
    } else if (rank === 1) {
      main = "فصلك الأول في المدرسة 🏆";
      sub = "فصلك عامل " + ar(me.points) + " نقطة الأسبوع ده";
    } else {
      main = "فصلك في المركز " + ar(rank) + (total ? " من " + ar(total) : "");
      sub = "ناقصكم " + ar(gap) + " نقطة تعدّوا " + (me.above_name || "اللي فوقكم");
    }
    var extra = "نقاطك " + ar(me.my_points) + " الأسبوع ده";

    if (!card || !document.body.contains(card)) buildCard();
    if (!card) return;
    card.innerHTML = "";
    var r1 = document.createElement("div"); r1.className = "wk-row1";
    var k = document.createElement("span"); k.className = "wk-k"; k.textContent = "مسابقة الأسبوع";
    var r = document.createElement("span"); r.className = "wk-r"; r.textContent = head;
    r1.appendChild(k); r1.appendChild(r);
    var m = document.createElement("div"); m.className = "wk-main"; m.textContent = main;
    var s = document.createElement("div"); s.className = "wk-sub"; s.textContent = sub;
    var s2 = document.createElement("div"); s2.className = "wk-sub"; s2.textContent = extra;
    card.appendChild(r1); card.appendChild(m); card.appendChild(s); card.appendChild(s2);
    card.hidden = false;
  }

  function buildCard() {
    var top = $("#app .top") || document.getElementById("app");
    if (!top) return;
    var tasks = document.getElementById("tasks");
    card = document.createElement("div");
    card.id = "wkCard";
    card.className = "wk-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "مسابقة الأسبوع — افتح ترتيب الفصول");
    card.addEventListener("click", openSheet);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSheet(); }
    });
    if (tasks && tasks.parentNode === top) tasks.insertAdjacentElement("afterend", card);
    else top.appendChild(card);
  }

  function hideCard() {
    if (card) card.hidden = true;
  }

  /* ------------------------------ الشيت ------------------------------ */
  var sheet = null, opener = null;

  function buildSheet() {
    sheet = document.createElement("div");
    sheet.className = "sheet wk-sheet";
    sheet.id = "wkSheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-labelledby", "wkTitle");
    var box = document.createElement("div");
    box.className = "box";
    sheet.appendChild(box);
    sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });
    document.body.appendChild(sheet);
  }

  function openSheet() {
    if (!cache || !cache.ok) return;
    css();
    if (!sheet) buildSheet();
    opener = document.activeElement;
    var box = sheet.querySelector(".box");
    box.innerHTML = "";
    var d = cache, me = d.me || {};
    var head = document.createElement("div"); head.className = "wk-head";
    var t = document.createElement("div"); t.className = "doc-title"; t.id = "wkTitle"; t.textContent = "مسابقة الأسبوع";
    var x = document.createElement("button"); x.type = "button"; x.className = "btn"; x.textContent = "إغلاق";
    x.setAttribute("aria-label", "إغلاق"); x.onclick = closeSheet;
    head.appendChild(t); head.appendChild(x);
    box.appendChild(head);

    var wk = d.week || {};
    var sub = document.createElement("div"); sub.className = "wk-note";
    sub.style.textAlign = "start";
    sub.textContent = "أسبوع " + fmtDay(wk.start) + " — " + fmtDay(wk.end) + " · النقاط = ٥ لكل إجابة صح";
    box.appendChild(sub);

    var zeroAll = !Number(me.points) && !Number(me.above_points);
    var big = document.createElement("div"); big.className = "wk-big";
    big.textContent = zeroAll
      ? "لسه مفيش نقاط الأسبوع ده"
      : (Number(me.rank) === 1 ? "فصلك الأول" : "فصلك في المركز " + ar(me.rank || "—"));
    box.appendChild(big);

    var gapTxt = document.createElement("div"); gapTxt.className = "wk-note";
    gapTxt.textContent = zeroAll
      ? "الترتيب بيتحرك بأول إجابة صح من طلبة الفصول"
      : (Number(me.rank) === 1
          ? "إنتوا الأول — حافظوا على الفرق"
          : "ناقصكم " + ar(me.gap || 0) + " نقطة تعدّوا " + (me.above_name || "اللي فوقكم"));
    box.appendChild(gapTxt);

    var list = document.createElement("div"); list.className = "wk-list";
    (d.board || []).forEach(function (row) {
      var it = document.createElement("div");
      it.className = "wk-item" + (row.mine ? " mine" : "");
      var pos = document.createElement("span"); pos.className = "wk-pos"; pos.textContent = ar(row.rank);
      var nm = document.createElement("span"); nm.className = "wk-name"; nm.textContent = row.class_name;
      var pts = document.createElement("span"); pts.className = "wk-pts";
      pts.textContent = ar(row.points);
      var u = document.createElement("i"); u.textContent = " نقطة"; pts.appendChild(u);
      it.appendChild(pos); it.appendChild(nm); it.appendChild(pts);
      list.appendChild(it);
    });
    box.appendChild(list);

    var note = document.createElement("div"); note.className = "wk-note";
    note.textContent = "الفصل الفايز بياخد " + ar(d.prize_gold) + " ذهب لكل طالب، بيتوزّع آخر الأسبوع.";
    box.appendChild(note);

    sheet.classList.add("on");
    try { x.focus(); } catch (e) {}
    document.addEventListener("keydown", onKey, true);
  }

  function closeSheet() {
    if (!sheet) return;
    sheet.classList.remove("on");
    document.removeEventListener("keydown", onKey, true);
    try { if (opener && opener.focus) opener.focus(); } catch (e) {}
  }

  function onKey(e) {
    if (!sheet || !sheet.classList.contains("on")) return;
    if (e.key === "Escape") { e.preventDefault(); closeSheet(); return; }
    if (e.key !== "Tab") return;
    var f = sheet.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------ البيانات ------------------------------ */
  function load(force) {
    if (off || busy) return;
    if (!force && cache && Date.now() - lastAt < 120000) { paint(); return; }
    var tk = token();
    if (!tk) { hideCard(); return; }
    busy = true;
    try {
      fetch(SUPA + "/rest/v1/rpc/student_week_board", {
        method: "POST",
        headers: { apikey: ANON, Authorization: "Bearer " + ANON, "Content-Type": "application/json" },
        body: JSON.stringify({ p_token: tk })
      })
        .then(function (res) {
          if (res.status === 404) { off = true; hideCard(); return null; }
          return res.json().catch(function () { return null; });
        })
        .then(function (j) {
          busy = false;
          if (!j) { hideCard(); return; }
          if (j.code === "PGRST202" || j.code === "42883") { off = true; hideCard(); return; }
          if (!j.ok || j.enabled === false || !j.me) { cache = null; hideCard(); return; }
          cache = j; lastAt = Date.now();
          paint();
        })
        .catch(function () { busy = false; });
    } catch (e) { busy = false; }
  }

  function boot() {
    css();
    load(false);
    var nav = document.getElementById("navCity");
    if (nav) nav.addEventListener("click", function () { load(false); });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") load(false);
    });
    window.MadinaWeek = { refresh: function () { load(true); }, open: openSheet };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
