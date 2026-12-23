/* ===== مدينة العلم — شاشة المذاكرة =====
   ملف مستقل بيتحمّل بعد app1.js. مش بيغيّر أي منطق موجود:
   بياخد فتح الوثيقة (openDocument) ويعرضها في شاشة قراءة كاملة بدل الشيت،
   وبيحفظ الملاحظات والوقوف والوقت في S.study (نفس مفتاح الحفظ madina-city-v1). */
(function () {
  "use strict";
  if (window.MadinaStudy) return;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  var ICON = {
    exit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M9 12h9"/><path d="M12 9l-3 3 3 3"/></svg>',
    book: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v18"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20h4l9-9-4-4-9 9z"/><path d="M14 5l2-2 4 4-2 2"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.3"/><path d="M12 17h.01"/></svg>',
    flag: '<svg viewBox="0 0 24 24"><path d="M5 21V4h9l-1 3h7l-2 5 2 5h-7l-1-3H5"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    font: '<svg viewBox="0 0 24 24"><path d="M5 19l5-14 5 14"/><path d="M7 14h6"/><path d="M17 19h4"/></svg>',
    dict: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M9 7h7"/><path d="M9 11h7"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M8 6h12"/><path d="M8 12h12"/><path d="M8 18h12"/><path d="M4 6h.01"/><path d="M4 12h.01"/><path d="M4 18h.01"/></svg>',
    time: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/></svg>',
    bookmark: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12v16l-6-4-6 4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M4 20h4l10-10-4-4L4 16z"/></svg>',
    warn: '<svg viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    sound: '<svg viewBox="0 0 24 24"><path d="M4 9v6h3l5 4V5L7 9z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7"/><path d="M18.5 6a8 8 0 0 1 0 12"/></svg>',
    stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    rev: '<svg viewBox="0 0 24 24"><path d="M4 9h11a4 4 0 0 1 0 8H9"/><path d="M8 5L4 9l4 4"/></svg>'
  };

  function ar(n) { return String(Math.round(n)).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function toLatin(s) { return String(s).replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function $(sel) { return document.querySelector(sel); }
  /* S / DOCS / DOCBY معرّفين بـ let/const في app1.js — مش على window */
  function gS() { try { return S; } catch (e) { return null; } }
  function gDOCS() { try { return DOCS || []; } catch (e) { return []; } }
  function gDOCBY() { try { return DOCBY || null; } catch (e) { return null; } }
  function saveGame() { try { if (typeof save === "function") save(); } catch (e) {} }

  /* ---- المعادلات: أرقام لاتينية جوه span معزول ---- */
  /* أرقام لاتينية في نص عربي عادي → عربي-هندي (من غير ما نلمس المعادلات/الكود/اللينكات) */
  function arDigitsIn(root) {
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        var p = n.parentNode;
        if (!p || !p.closest) return;
        if (p.closest(".ltr,code,pre,a,script,style")) return;
        if (!/[0-9]/.test(n.nodeValue)) return;
        n.nodeValue = n.nodeValue.replace(/[0-9]/g, function (d) { return AR[+d]; });
      });
    } catch (e) {}
  }
  function fmtMath(html) {
    if (!html) return "";
    var d = document.createElement("div");
    d.innerHTML = (typeof window.safeH === "function" ? window.safeH(html) : String(html));
    var list = d.querySelectorAll(".ltr");
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (/[\u0621-\u064A]/.test(el.textContent)) {
        el.removeAttribute("dir");
        el.style.unicodeBidi = "";
        el.style.direction = "rtl";
      } else {
        el.setAttribute("dir", "ltr");
        el.style.unicodeBidi = "bidi-override";
        el.style.direction = "ltr";
      }
    }
    arDigitsIn(d);
    return d.innerHTML;
  }
  /* نفس التصليح على شيت الأسئلة الأصلي (نص السؤال والاختيارات والتفسير) */
  function fixQuizMath() {
    ["#qText", "#qOpts", "#qFb"].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      var list = el.querySelectorAll(".ltr");
      for (var i = 0; i < list.length; i++) {
        var n = list[i];
        if (/[\u0621-\u064A]/.test(n.textContent)) {
          n.removeAttribute("dir");
          n.style.unicodeBidi = "";
          n.style.direction = "rtl";
        } else {
          n.setAttribute("dir", "ltr");
          n.style.unicodeBidi = "bidi-override";
          n.style.direction = "ltr";
        }
      }
      arDigitsIn(el);
    });
  }
  if (typeof window.renderQuestion === "function") {
    var _rq = window.renderQuestion;
    window.renderQuestion = function () {
      var r = _rq.apply(this, arguments);
      try { fixQuizMath(); } catch (e) {}
      return r;
    };
  }

  /* ---- الحالة ---- */
  function ST() {
    var s = gS();
    if (!s) return { notes: {}, asks: {}, pos: {}, secs: {}, night: false, font: 1 };
    if (!s.study || typeof s.study !== "object") s.study = {};
    var t = s.study;
    if (!t.notes || typeof t.notes !== "object") t.notes = {};
    if (!t.asks || typeof t.asks !== "object") t.asks = {};
    if (!t.pos || typeof t.pos !== "object") t.pos = {};
    if (!t.secs || typeof t.secs !== "object") t.secs = {};
    if (typeof t.night !== "boolean") t.night = false;
    if (typeof t.font !== "number") t.font = 1;
    return t;
  }
  function persist() { saveGame(); }
  function toastMsg(m, k) { try { if (typeof window.toast === "function") window.toast(m, k); } catch (e) {} }

  /* ---- حالة الشاشة ---- */
  var root = null, E = {}, cur = null, selIdx = -1;
  var timer = { left: 25 * 60, running: false, iv: null, acc: 0 };
  var quiz = null, lastFocus = null, speakOn = false;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function bookOf(doc) {
    if (doc && doc.origin === "curriculum") return "منهج المذاكرة";
    return "كتاب المدينة";
  }

  /* ---- بناء الشاشة مرة واحدة ---- */
  function build() {
    if (root) return;
    root = el("div");
    root.id = "studyScreen";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "شاشة المذاكرة");
    root.innerHTML =
      '<div class="sd-top">' +
        '<div class="sd-who"><div class="sd-book" id="sdBook"></div><div class="sd-title" id="sdTitle"></div></div>' +
        '<div class="sd-prog"><div class="sd-track"><i id="sdFill"></i></div>' +
          '<div class="sd-pct"><span id="sdPct">٠٪</span><small id="sdPos"></small></div></div>' +
        '<button class="sd-stop" id="sdStop" type="button" data-act="stop" aria-label="إيقاف المؤقت">' + ICON.stop + '<b>إيقاف</b></button>' +
        '<button class="sd-exit" id="sdExit" type="button" aria-label="خروج وحفظ — هيحفظ مكانك في الدرس ويقفل الشاشة" title="هيحفظ مكانك في الدرس ويقفل الشاشة">' + ICON.exit + '<b class="sd-exit-long">خروج وحفظ</b><b class="sd-exit-short">خروج</b></button>' +
      '</div>' +
      '<div class="sd-main">' +
        '<div class="sd-content" id="sdScroll"><article class="sd-page" id="sdPage"></article></div>' +
        '<aside class="sd-rail" id="sdRail">' +
          '<button class="sd-tool" type="button" data-act="note">' + ICON.pen + '<span>تحديد<br>وملاحظة</span></button>' +
          '<button class="sd-tool" type="button" data-act="quiz">' + ICON.help + '<span>اختبر<br>نفسك</span><i class="sd-badge" id="sdQuizBadge" hidden></i></button>' +
          '<button class="sd-tool" type="button" data-act="ask">' + ICON.flag + '<span>مش<br>فاهم</span><i class="sd-badge" id="sdAskBadge" hidden></i></button>' +
          '<button class="sd-tool" type="button" data-act="timer" id="sdTimerTool">' + ICON.clock + '<b class="sd-clock" id="sdClock">٢٥:٠٠</b><span>مؤقت</span></button>' +
          '<button class="sd-tool more" type="button" data-act="more">' + ICON.dots + '<span>المزيد</span></button>' +
        '</aside>' +
      '</div>' +
      '<div class="sd-bar" id="sdBar">' +
        '<button class="sd-mini" type="button" data-act="note">' + ICON.pen + '<span>تحديد</span></button>' +
        '<button class="sd-mini" type="button" data-act="quiz">' + ICON.help + '<span>اختبر</span></button>' +
        '<button class="sd-mini" type="button" data-act="ask">' + ICON.flag + '<span>مش فاهم</span><i class="sd-badge" id="sdAskBadge2" hidden></i></button>' +
        '<button class="sd-mini" type="button" data-act="timer" id="sdTimerMini">' + ICON.clock + '<span id="sdClock2">٢٥:٠٠</span></button>' +
        '<button class="sd-mini more" type="button" data-act="more">' + ICON.dots + '<span>المزيد</span></button>' +
      '</div>' +
      '<div class="sd-veil" id="sdVeil"></div>' +
      '<div class="sd-sheetwrap"><div class="sd-sheet" id="sdSheet"><div class="grab"></div><div id="sdSheetBody"></div></div></div>';
    document.body.appendChild(root);

    E = {
      exit: $("#sdExit"), fill: $("#sdFill"), pct: $("#sdPct"), pos: $("#sdPos"), stop: $("#sdStop"),
      book: $("#sdBook"), title: $("#sdTitle"), scroll: $("#sdScroll"), page: $("#sdPage"),
      rail: $("#sdRail"), bar: $("#sdBar"), clock: $("#sdClock"), clock2: $("#sdClock2"),
      timerTool: $("#sdTimerTool"), timerMini: $("#sdTimerMini"),
      veil: $("#sdVeil"), sheet: $("#sdSheet"), sheetBody: $("#sdSheetBody"),
      quizBadge: $("#sdQuizBadge"), askBadge: $("#sdAskBadge"), askBadge2: $("#sdAskBadge2")
    };

    E.exit.addEventListener("click", close);
    root.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-act]");
      if (!b) return;
      var act = b.getAttribute("data-act");
      if (act === "note") actNote();
      else if (act === "ask") actAsk();
      else if (act === "timer") toggleTimer();
      else if (act === "stop") { stopTimer(); toastMsg("المؤقت وقف"); }
      else if (act === "quiz") startQuiz();
      else if (act === "more") openMore();
    });
    E.veil.addEventListener("click", closeSheet);
    E.scroll.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- رسم الوثيقة ---- */
  function render(doc) {
    if (!doc) return;
    build();
    if (cur && cur.id !== doc.id) stopTimer();
    cur = doc;
    selIdx = -1;
    var s = ST();
    var body = doc.body || [];
    var pos = s.pos[doc.id] || null;
    var st0 = gS();
    var stamped = !!(st0 && st0.stamped && st0.stamped[doc.id]);

    /* الشريط العلوي */
    E.book.innerHTML = ICON.book + "<b>" + esc(doc.subject || "درس") + "</b><i></i><span>" + esc(bookOf(doc)) + "</span>";
    E.title.textContent = doc.title || "درس";
    E.title.title = doc.title || "";

    /* الصفحة */
    var qn = (doc.questions || []).length;
    var h = '<div class="sd-meta"><span class="sd-chip">' + esc(doc.subject || "درس") + "</span><i></i><span>" +
      esc(bookOf(doc)) + "</span>" + (doc.lesson ? "<i></i><span>" + esc(doc.lesson) + "</span>" : "") +
      (qn ? "<i></i><span>" + ar(qn) + " أسئلة</span>" : "") + "</div>";
    h += "<h1>" + esc(doc.title || "") + "</h1>";
    if (pos && pos.i > 0) {
      h += '<div class="sd-resume"><span>' + ICON.bookmark + "وقفت هنا آخر مرة · <b>الفقرة " + ar(pos.i + 1) + "</b></span><em></em></div>";
    }
    for (var i = 0; i < body.length; i++) {
      h += '<p class="sd-p" data-i="' + i + '">' + fmtMath(body[i]) + "</p>";
    }
    /* آخر الصفحة */
    h += summaryHTML(doc);
    loadSummaries();
    var dueNow = revDue().length;
    if (dueNow) h += '<div class="sd-revpill"><button type="button" data-revpill="1">راجع غلطك — ' + ar(dueNow) + " مستنية</button></div>";
    if (stamped) {
      h += '<div class="sd-foot"><div class="sd-next done"><div><small>الوثيقة دي مختمة</small><b>رجعت تراجعها — تمام</b></div>' +
        '<button type="button" data-foot="quiz">اختبر نفسك</button></div></div>';
    } else if (qn) {
      h += '<div class="sd-foot"><div class="sd-next"><div><small>لما تخلص مذاكرة</small><b>ابدأ الأسئلة وختم الوثيقة</b></div>' +
        '<button type="button" data-foot="start">ابدأ الأسئلة (' + ar(qn) + ")</button></div></div>";
    } else {
      h += '<div class="sd-foot"><div class="sd-next"><div><small>الأسئلة لسه مش منزّلة</small><b>المذاكرة شغالة عادي</b></div></div></div>';
    }
    E.page.innerHTML = h;

    /* فقرات + علامات */
    var ps = E.page.querySelectorAll(".sd-p");
    for (var k = 0; k < ps.length; k++) {
      ps[k].addEventListener("click", onParaClick);
    }
    /* شارة المراجعة: بنحسبها بعد الرسم عشان لو البيانات لسه بتتحمّل */
    setTimeout(function () {
      try {
        var n = revDue().length;
        if (!n || !E.page || E.page.querySelector("[data-revpill]")) return;
        var foot = E.page.querySelector(".sd-foot");
        var box = document.createElement("div");
        box.className = "sd-revpill";
        box.innerHTML = '<button type="button" data-revpill="1">راجع غلطك — ' + ar(n) + " مستنية</button>";
        if (foot && foot.parentNode) foot.parentNode.insertBefore(box, foot);
        else E.page.appendChild(box);
        var btn = box.querySelector("[data-revpill]");
        if (btn) btn.addEventListener("click", function () { openReview(); });
      } catch (e) {}
    }, 60);
    var rp = E.page.querySelector("[data-revpill]");
    if (rp) rp.addEventListener("click", function () { openReview(); });
    E.page.querySelectorAll("[data-foot]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.getAttribute("data-foot") === "start") startQuestions();
        else startQuiz();
      });
    });
    paintMarks();
    paintHeader();
    resetDwell();
    requestAnimationFrame(markVisible);
    setTimeout(markVisible, 400);

    /* فتح الشاشة */
    root.classList.add("on");
    document.body.classList.add("sd-studying");
    root.classList.toggle("sd-night", !!s.night);
    root.classList.remove("sd-fs-0", "sd-fs-1", "sd-fs-2");
    root.classList.add("sd-fs-" + (s.font | 0));
    closeSheet();
    paintClock();
    E.scroll.scrollTop = 0;
    restorePos();
    paintHeader();
    setTimeout(function () { restorePos(); paintHeader(); }, 80);
    document.body.style.overflow = "hidden";
  }

  function restorePos() {
    if (!cur) return;
    var s = ST(), pos = s.pos[cur.id];
    if (!pos || !(pos.i > 0)) return;
    var target = E.page.querySelector('.sd-p[data-i="' + pos.i + '"]');
    if (!target) return;
    var delta = target.getBoundingClientRect().top - E.scroll.getBoundingClientRect().top;
    E.scroll.scrollTop = Math.max(0, E.scroll.scrollTop + delta - 18);
  }

  function paintHeader() {
    if (!cur) return;
    var s = ST();
    var total = (cur.body || []).length || 1;
    var pos = s.pos[cur.id] || { seen: [] };
    /* التقدم من موضع التمرير — مش من عدد الفقرات اللي ظهرت */
    var sc = E.scroll;
    var max = sc ? (sc.scrollHeight - sc.clientHeight) : 0;
    var scrollable = max > 4;
    var pct = scrollable ? Math.min(100, Math.max(0, Math.round(sc.scrollTop * 100 / max))) : 100;
    E.fill.style.width = pct + "%";
    E.pct.textContent = ar(pct) + "٪";
    var notes = (s.notes[cur.id] || []).length, asks = (s.asks[cur.id] || []).length;
    var at = pos.i != null ? pos.i + 1 : 1;
    E.pos.textContent = scrollable
      ? "الفقرة " + ar(at) + " من " + ar(total)
      : ar(total) + " فقرات · الدرس كله قدامك";
    if (E.askBadge) { E.askBadge.hidden = !asks; E.askBadge.textContent = ar(asks); }
    if (E.askBadge2) { E.askBadge2.hidden = !asks; E.askBadge2.textContent = ar(asks); }
    var qcount = (cur.questions || []).length;
    if (E.quizBadge) { E.quizBadge.hidden = !qcount; E.quizBadge.textContent = ar(qcount); }
  }

  /* ---- تعليم الفقرات وملاحظاتها ---- */
  function paintMarks() {
    if (!cur) return;
    var s = ST();
    var notes = s.notes[cur.id] || [], asks = s.asks[cur.id] || [];
    var byNote = {}, byAsk = {};
    notes.forEach(function (n) { byNote[n.i] = n; });
    asks.forEach(function (a) { byAsk[a.i] = a; });
    var ps = E.page.querySelectorAll(".sd-p");
    for (var k = 0; k < ps.length; k++) {
      var p = ps[k], i = +p.getAttribute("data-i");
      p.classList.toggle("has-note", !!byNote[i]);
      p.classList.toggle("has-ask", !!byAsk[i]);
      var old = p.querySelectorAll(".sd-tag, .sd-note, .sd-askline");
      for (var z = 0; z < old.length; z++) old[z].remove();
      if (byAsk[i]) {
        var t1 = el("span", "sd-tag ask", ICON.warn + "مش فاهم");
        p.appendChild(t1);
      }
      if (byNote[i]) {
        var t2 = el("span", "sd-tag note", ICON.pin + "ملاحظتي");
        p.appendChild(t2);
        var card = el("div", "sd-note");
        card.innerHTML = '<div class="txt">' + esc(byNote[i].txt) + "</div>" +
          "<small>على الفقرة " + ar(i + 1) + (byNote[i].ts ? " · " + whenText(byNote[i].ts) : "") +
          ' <button class="del" type="button" data-del="' + i + '">امسح</button></small>';
        card.querySelector("[data-del]").addEventListener("click", function (ev) {
          ev.stopPropagation();
          delNote(+this.getAttribute("data-del"));
        });
        p.parentNode.insertBefore(card, p.nextSibling);
      }
    }
  }

  function whenText(ts) {
    var d = Math.floor((Date.now() - ts) / 60000);
    if (d < 1) return "دلوقتي";
    if (d < 60) return "من " + ar(d) + " دقيقة";
    var h = Math.floor(d / 60);
    if (h < 24) return "من " + ar(h) + " ساعة";
    return "من " + ar(Math.floor(h / 24)) + " يوم";
  }

  function onParaClick(ev) {
    if (ev.target.closest(".del")) return;
    selectPara(+this.getAttribute("data-i"));
  }

  function selectPara(i) {
    selIdx = i;
    var ps = E.page.querySelectorAll(".sd-p");
    for (var k = 0; k < ps.length; k++) ps[k].classList.toggle("sel", +ps[k].getAttribute("data-i") === i);
    var bar = E.page.querySelector(".sd-selbar");
    if (!bar) {
      bar = el("div", "sd-selbar");
      bar.innerHTML = '<span id="sdSelTxt"></span>' +
        '<button type="button" class="gold" data-sel="note">ملاحظة</button>' +
        '<button type="button" class="warn" data-sel="ask">مش فاهم</button>' +
        '<button type="button" data-sel="cancel">إلغاء</button>';
      bar.addEventListener("click", function (ev) {
        var b = ev.target.closest("[data-sel]");
        if (!b) return;
        var a = b.getAttribute("data-sel");
        if (a === "note") actNote();
        else if (a === "ask") actAsk();
        else selectPara(-1);
      });
    }
    var target = E.page.querySelector('.sd-p[data-i="' + i + '"]');
    if (i < 0 || !target) {
      if (bar.parentNode) bar.parentNode.removeChild(bar);
      return;
    }
    var lbl = bar.querySelector("#sdSelTxt");
    if (lbl) lbl.textContent = "الفقرة " + ar(i + 1) + " مختارة";
    target.parentNode.insertBefore(bar, target.nextSibling);
  }

  function actNote() {
    if (selIdx < 0) return toastMsg("دوس على الفقرة اللي عايز تعلّق عليها الأول");
    var s = ST(), list = s.notes[cur.id] || (s.notes[cur.id] = []);
    var found = null;
    for (var i = 0; i < list.length; i++) if (list[i].i === selIdx) found = list[i];
    openNoteModal(selIdx, found ? found.txt : "");
  }
  function actAsk() {
    if (selIdx < 0) return toastMsg("دوس على الفقرة اللي مش فاهمها الأول");
    var s = ST(), list = s.asks[cur.id] || (s.asks[cur.id] = []);
    for (var i = 0; i < list.length; i++) {
      if (list[i].i === selIdx) {
        list.splice(i, 1);
        persist(); paintMarks(); paintHeader();
        return toastMsg("شيلنا العلامة");
      }
    }
    list.push({ i: selIdx, ts: Date.now(), pending: true });
    persist(); paintMarks(); paintHeader();
    toastMsg("اتسجلت «مش فاهم» — مستنية ربط بلوحة المعلم", "good");
  }
  function delNote(i) {
    var s = ST(), list = s.notes[cur.id] || [];
    s.notes[cur.id] = list.filter(function (n) { return n.i !== i; });
    persist(); paintMarks(); paintHeader();
    toastMsg("اتمسحت الملاحظة");
  }

  /* ---- تتبع القراءة والتقدم ---- */
  var dwell = {};
  function visibleIdx() {
    if (!E.scroll || !E.page) return [];
    var r = E.scroll.getBoundingClientRect(), out = [];
    E.page.querySelectorAll(".sd-p").forEach(function (p) {
      var b = p.getBoundingClientRect();
      var h = Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top);
      if (h > 0 && h >= Math.min(b.height, 44) * 0.6) out.push(+p.getAttribute("data-i"));
    });
    return out;
  }
  function markVisible() {
    if (!cur) return;
    var s = ST();
    var pos = s.pos[cur.id] || (s.pos[cur.id] = { seen: [] });
    if (!pos.seen) pos.seen = [];
    visibleIdx().forEach(function (i) {
      if (pos.seen.indexOf(i) >= 0 || dwell[i]) return;
      dwell[i] = setTimeout(function () {
        dwell[i] = null;
        if (!cur) return;
        if (visibleIdx().indexOf(i) < 0) return;
        var s2 = ST(), p2 = s2.pos[cur.id] || (s2.pos[cur.id] = { seen: [] });
        if (!p2.seen) p2.seen = [];
        if (p2.seen.indexOf(i) < 0) { p2.seen.push(i); paintHeader(); }
      }, 1200);
    });
  }
  function resetDwell() {
    for (var k in dwell) { if (dwell.hasOwnProperty(k)) clearTimeout(dwell[k]); }
    dwell = {};
  }

  var scrollT = null;
  function onScroll() {
    if (!cur) return;
    markVisible();
    paintHeader();
    if (scrollT) return;
    scrollT = setTimeout(function () {
      scrollT = null;
      if (!cur) return;
      var s = ST();
      var pos = s.pos[cur.id] || (s.pos[cur.id] = { seen: [] });
      var top = E.scroll.scrollTop + 40, best = 0;
      E.page.querySelectorAll(".sd-p").forEach(function (p) {
        if (p.offsetTop <= top) best = +p.getAttribute("data-i");
      });
      if (pos.i !== best) { pos.i = best; paintHeader(); }
      persist();
    }, 500);
  }

  /* ---- المؤقت ---- */
  function paintClock() {
    var m = Math.floor(timer.left / 60), sec = timer.left % 60;
    var txt = ar(m) + ":" + (sec < 10 ? "٠" : "") + ar(sec);
    if (E.clock) E.clock.textContent = txt;
    if (E.clock2) E.clock2.textContent = txt;
    if (E.timerTool) E.timerTool.classList.toggle("running", timer.running);
    if (E.timerMini) E.timerMini.classList.toggle("running", timer.running);
    paintFocus();
  }
  function toggleTimer() {
    if (timer.running) { stopTimer(); toastMsg("المؤقت وقف"); return; }
    if (timer.left <= 0) timer.left = 25 * 60;
    timer.running = true;
    timer.iv = setInterval(function () {
      timer.left--;
      if (cur) {
        var s = ST();
        s.secs[cur.id] = (s.secs[cur.id] || 0) + 1;
        timer.acc++;
        if (timer.acc % 30 === 0) persist();
      }
      if (timer.left <= 0) {
        stopTimer();
        timer.left = 0;
        paintClock();
        persist();
        toastMsg("خلصت ٢٥ دقيقة مذاكرة · خد بريك ٥ دقايق", "good");
        timer.left = 25 * 60;
        return;
      }
      paintClock();
    }, 1000);
    paintClock();
    toastMsg("المؤقت شغال · ٢٥ دقيقة");
  }
  function stopTimer() {
    timer.running = false;
    if (timer.iv) { clearInterval(timer.iv); timer.iv = null; }
    persist();
    paintClock();
  }

  /* ---- الأسئلة الأصلية (الختم) ---- */
  function startQuestions() {
    savePos();
    root.classList.remove("on");
    document.body.classList.remove("sd-studying");
    document.body.style.overflow = "";
    setTimeout(function () {
      try {
        if (typeof window.beginQuestions === "function") window.beginQuestions();
      } catch (e) { toastMsg("تعذر فتح الأسئلة", "bad"); }
    }, 60);
  }

  /* ---- اسمع الدرس (speechSynthesis) ---- */
  function plainText() {
    var t = (cur.body || []).map(function (b) {
      return String(b).replace(/<[^>]*>/g, " ").replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); });
    }).join(". ");
    return (cur.title ? cur.title + ". " : "") + t;
  }
  function stopSpeak() {
    speakOn = false;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function toggleSpeak(scope) {
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) {
      return toastMsg("جهازك مش بيدعم القراءة الصوتية", "bad");
    }
    if (speakOn) { stopSpeak(); toastMsg("وقفنا القراءة"); if (scope) refreshMore(scope); return; }
    var u = new SpeechSynthesisUtterance(plainText());
    u.lang = "ar-EG";
    u.rate = 0.95;
    var vs = [];
    try { vs = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var arv = null;
    for (var i = 0; i < vs.length; i++) { if (/^ar/i.test(vs[i].lang || "")) { arv = vs[i]; break; } }
    if (arv) u.voice = arv;
    u.onend = function () { speakOn = false; };
    u.onerror = function () { speakOn = false; toastMsg("القراءة الصوتية مش شغالة على الجهاز ده — جرّب من إعدادات الصوت", "bad"); };
    speakOn = true;
    try { window.speechSynthesis.speak(u); } catch (e) { speakOn = false; return toastMsg("القراءة الصوتية مش شغالة", "bad"); }
    toastMsg(arv ? "بسمعك الدرس" : "بسمعك الدرس — مفيش صوت عربي مثبت على الجهاز");
    if (scope) refreshMore(scope);
  }

  /* ---- وضع التركيز: المؤقت شغال = مفيش أدوات ---- */
  function paintFocus() {
    if (!root) return;
    root.classList.toggle("sd-focus", !!timer.running);
  }

  /* ---- خلاصة الدرس: ٥ نقاط من نص الدرس ---- */
  function sentences(html) {
    var d = document.createElement("div");
    d.innerHTML = (typeof window.safeH === "function" ? window.safeH(html) : String(html || ""));
    var t = (d.textContent || "").replace(/\s+/g, " ").trim();
    if (!t) return [];
    var parts = t.split(/(?<=[.!؟؛])\s+/);
    var out = [];
    parts.forEach(function (x) {
      x = x.trim();
      if (x.length <= 12) return;
      /* جملة طويلة أوي: نقسمها عند أقرب فاصلة قبل ١٢٠ حرف */
      while (x.length > 150) {
        var cut = x.lastIndexOf("،", 120);
        if (cut < 40) cut = x.lastIndexOf(" ", 120);
        if (cut < 40) break;
        out.push(x.slice(0, cut + 1).trim());
        x = x.slice(cut + 1).trim();
      }
      if (x.length > 12) out.push(x);
    });
    return out;
  }
  function summaryPoints(doc) {
    try {
      var dsm = window.DOC_SUMMARIES;
      if (dsm && doc && doc.id && Array.isArray(dsm[doc.id]) && dsm[doc.id].length) {
        return dsm[doc.id].slice(0, 6).map(function (x) { return String(x).trim(); }).filter(Boolean);
      }
    } catch (e) {}
    var body = doc.body || [], out = [], seen = {};
    var push = function (s) {
      var k = s.slice(0, 40);
      if (seen[k]) return;
      seen[k] = 1;
      out.push(s.length > 120 ? s.slice(0, 117).replace(/[\s،]+$/, "") + "…" : s);
    };
    for (var i = 0; i < body.length && out.length < 5; i++) {
      var ss = sentences(body[i]);
      if (ss.length) push(ss[0]);                    // الجملة الأولى من كل فقرة = الفكرة الأساسية
    }
    for (var j = 0; j < body.length && out.length < 5; j++) {
      var rest = sentences(body[j]).slice(1);
      for (var k = 0; k < rest.length && out.length < 5; k++) push(rest[k]);
    }
    return out.slice(0, 5);
  }
  /* أنماط الخلاصة: بنحقنها من هنا عشان متعتمدش على تحديث ملف الستايل */
  function injectSummaryCss() {
    if (document.getElementById("sdSumCss")) return;
    var st = document.createElement("style");
    st.id = "sdSumCss";
    st.textContent = ".sd-sum{margin:14px 0 0;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}" +
      ".sd-sum h3{display:flex;align-items:center;gap:6px;margin:0 0 8px;font-size:12.5px;font-weight:700;color:#d4af37}" +
      ".sd-sum h3 svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:1.8}" +
      ".sd-sum ul{margin:0;padding-inline-start:16px;display:flex;flex-direction:column;gap:6px}" +
      ".sd-sum li{font-size:12.5px;line-height:1.6;opacity:.92}";
    document.head.appendChild(st);
  }
  var sumQueued = false;
  function loadSummaries() {
    if (window.DOC_SUMMARIES || document.getElementById("sdSumScript") || sumQueued) return;
    sumQueued = true;
    /* مش بنحمّله مع فتح الدرس: ٣٦ كيلو على نت الفصل بتأخر أول فقرة. بنستنى الجهاز يفضى. */
    var go = function () {
      if (window.DOC_SUMMARIES || document.getElementById("sdSumScript")) return;
      var sc = document.createElement("script");
      sc.id = "sdSumScript";
      sc.src = "summaries.js";
      sc.onload = function () { try { refreshSummaryCard(); } catch (e) {} };
      document.head.appendChild(sc);
    };
    if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 2500 });
    else setTimeout(go, 1500);
  }
  function refreshSummaryCard() {
    if (!cur || !E.page) return;
    var node = document.createElement("div");
    node.innerHTML = summaryHTML(cur);
    var fresh = node.firstElementChild;
    var old = E.page.querySelector(".sd-sum");
    if (old && fresh) { old.parentNode.replaceChild(fresh, old); return; }
    if (!old && fresh) {
      var foot = E.page.querySelector(".sd-foot");
      if (foot && foot.parentNode) foot.parentNode.insertBefore(fresh, foot);
      else E.page.appendChild(fresh);
    }
  }
  function summaryHTML(doc) {
    injectSummaryCss();
    var pts = summaryPoints(doc);
    if (!pts.length) return "";
    var h = '<div class="sd-sum"><h3>' + ICON.list + " خلاصة الدرس</h3><ul>";
    pts.forEach(function (p) { h += "<li>" + fmtMath(esc(p)) + "</li>"; });
    return h + "</ul></div>";
  }

  /* ---- راجع غلطك: مراجعة متباعدة (١ / ٣ / ٧ أيام) ---- */
  var REV_STEPS = [1, 3, 7];
  function dkey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function today() { return dkey(new Date()); }
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return dkey(d); }
  function revStore() {
    var s = gS(); if (!s) return {};
    if (!s.study || typeof s.study !== "object") s.study = {};
    if (!s.study.rev || typeof s.study.rev !== "object") s.study.rev = {};
    return s.study.rev;
  }
  function revKey(docId, qi) { return docId + "#" + qi; }
  function tokenOf() {
    try { var g = JSON.parse(localStorage.getItem("madina_student_v1") || "null"); return g && g.token ? g.token : null; }
    catch (e) { return null; }
  }
  function pushRev() {
    var t = tokenOf(); if (!t) return;
    var m = revStore(), items = [];
    Object.keys(m).forEach(function (k) {
      var r = m[k], sp = k.lastIndexOf("#");
      items.push({ doc: k.slice(0, sp), q: +k.slice(sp + 1), stage: r.s | 0, due: r.due, wrong: r.w | 0, right: r.g | 0, graduated: false });
    });
    if (!items.length) return;
    try {
      fetch("https://vocrgfaeemyacgmukkxp.supabase.co/rest/v1/rpc/student_review_sync", {
        method: "POST",
        headers: { apikey: "sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl", "Content-Type": "application/json" },
        body: JSON.stringify({ p_token: t, p_items: items })
      }).catch(function () {});
    } catch (e) {}
  }
  function revRecord(docId, qi, ok) {
    if (!docId || qi == null || qi < 0 || isNaN(qi)) return;
    var m = revStore(), k = revKey(docId, qi), r = m[k];
    if (!ok) {
      r = m[k] = r || { s: 0, w: 0, g: 0 };
      r.s = 0; r.w = (r.w | 0) + 1; r.due = addDays(1);
    } else {
      if (!r) return;                 // صح من غير ما يغلط قبل كده: مفيش حاجة نراجعها
      r.g = (r.g | 0) + 1;
      if ((r.s | 0) >= 2) { delete m[k]; persist(); pushRev(); return; }   // خلص المراحل
      r.s = (r.s | 0) + 1;
      r.due = addDays(REV_STEPS[r.s]);
    }
    persist(); pushRev();
  }
  function revDue() {
    var m = revStore(), t = today(), out = [];
    Object.keys(m).forEach(function (k) {
      var r = m[k];
      if (!r || !r.due || r.due > t) return;
      var sp = k.lastIndexOf("#"), docId = k.slice(0, sp), qi = +k.slice(sp + 1);
      var by = gDOCBY(), doc = by ? by[docId] : null;
      if (!doc) {
        var all = gDOCS();
        for (var i = 0; i < all.length; i++) { if (all[i].id === docId) { doc = all[i]; break; } }
      }
      if (!doc || !doc.questions || !doc.questions[qi]) return;
      out.push({ doc: doc, qi: qi, q: doc.questions[qi], stage: r.s | 0 });
    });
    return out;
  }
  function openReview() {
    var due = revDue();
    var h = "<h3>راجع غلطك</h3>";
    if (!due.length) {
      h += '<div class="sub">مفيش حاجة مستنية المراجعة النهاردة. اللي بتغلط فيه بيرجعلك بعد يوم، وبعد ٣ أيام، وبعد أسبوع.</div>' +
        '<div class="sd-actions"><button type="button" data-close="1">تمام</button></div>';
      return openModal(h, bindClose);
    }
    h += '<div class="sub">' + ar(due.length) + " أسئلة غلطت فيها قبل كده ومستنياك النهاردة.</div><div class=\"sd-revlist\">";
    due.slice(0, 20).forEach(function (it) {
      h += '<div class="sd-revrow"><b>' + esc(docTitle(it.doc)) + "</b><span>" +
        esc(String(it.q.q || "").replace(/<[^>]*>/g, "").slice(0, 90)) + "</span></div>";
    });
    h += "</div>" + '<div class="sd-actions"><button type="button" class="gold" data-revstart="1">ابدأ المراجعة (' + ar(Math.min(due.length, 10)) + ")</button>" +
      '<button type="button" data-close="1">بعدين</button></div>';
    openModal(h, function (box) {
      bindClose(box);
      var b = box.querySelector("[data-revstart]");
      if (b) b.addEventListener("click", function () { startReviewQuiz(box, due.slice(0, 10)); });
    });
  }
  function docTitle(doc) { return String((doc && (doc.title || doc.name)) || "درس").replace(/<[^>]*>/g, ""); }
  function startReviewQuiz(box, list) {
    quiz = {
      list: list.map(function (it) {
        var q = it.q;
        return { q: q.q, a: q.a, c: q.c, why: q.why, __doc: it.doc.id, __qi: it.qi };
      }),
      idx: 0, status: list.map(function () { return null; }), locked: false, review: true
    };
    renderQuiz();
  }

  /* ---- شيت المزيد ---- */
  function moreHTML(compact) {
    var s = ST();
    var notes = (s.notes[cur.id] || []).length, asks = (s.asks[cur.id] || []).length;
    var mins = Math.round((s.secs[cur.id] || 0) / 60);
    var dueN = revDue().length;
    return "<h2>أدوات المذاكرة</h2>" +
      (compact ? "" : row("timer", ICON.clock, "مؤقت ٢٥ دقيقة", timer.running ? "شغال دلوقتي · دوس توقفه" : "جلسة مذاكرة واحدة")) +
      row("speak", speakOn ? ICON.stop : ICON.sound, speakOn ? "وقّف القراءة" : "اسمع الدرس", speakOn ? "بيقرأ دلوقتي" : "صوت من المتصفح — مجاني") +
      row("rev", ICON.rev, "راجع غلطك", dueN ? ar(dueN) + " مستنية النهاردة" : "مفيش حاجة النهاردة", dueN ? ar(dueN) : "") +
      row("night", ICON.moon, "وضع ليلي", s.night ? "مشغّل — الصفحة أغمق" : "مطفي", s.night ? "شغال" : "") +
      row("font", ICON.font, "تكبير الخط", ["صغير", "متوسط", "كبير"][s.font | 0]) +
      row("dict", ICON.dict, "قاموس", "دوّر على أي كلمة في المنهج") +
      row("notes", ICON.list, "ملاحظاتي", "على الدرس ده", notes ? ar(notes) : "") +
      row("asks", ICON.warn, "اللي مش فاهمه", "مستنية ربط بلوحة المعلم", asks ? ar(asks) : "") +
      row("time", ICON.time, "وقت المذاكرة", "في الدرس ده", mins ? ar(mins) + " دقيقة" : "لسه");
  }
  function row(act, icon, title, sub, badge) {
    return '<button class="sd-row" type="button" data-more="' + act + '">' + icon +
      "<div><b>" + esc(title) + "</b><small>" + esc(sub) + "</small></div>" +
      (badge ? '<span class="sd-badge">' + esc(badge) + "</span>" : "") + "</button>";
  }
  function openMore() {
    var mobile = window.matchMedia("(max-width:900px)").matches;
    if (mobile) {
      E.sheetBody.innerHTML = moreHTML(true) + '<div class="sd-actions"><button type="button" data-more="close">تم</button></div>';
      bindMore(E.sheetBody);
      root.classList.add("sd-open");
    } else {
      openModal(moreHTML() + '<div class="sd-actions"><button type="button" data-more="close">تم</button></div>', bindMore);
    }
  }
  function bindMore(scope) {
    scope.querySelectorAll("[data-more]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-more");
        var s = ST();
        if (a === "close") { closeSheet(); closeModal(); return; }
        if (a === "timer") { toggleTimer(); closeSheet(); closeModal(); return; }
        if (a === "night") {
          s.night = !s.night; persist();
          root.classList.toggle("sd-night", s.night);
          refreshMore(scope); return;
        }
        if (a === "font") {
          s.font = ((s.font | 0) + 1) % 3; persist();
          root.classList.remove("sd-fs-0", "sd-fs-1", "sd-fs-2");
          root.classList.add("sd-fs-" + s.font);
          refreshMore(scope); return;
        }
        if (a === "speak") { toggleSpeak(scope); return; }
        if (a === "rev") { closeSheet(); closeModal(); openReview(); return; }
        if (a === "dict") { closeSheet(); openDict(); return; }
        if (a === "notes") { closeSheet(); openNotesList(); return; }
        if (a === "asks") { closeSheet(); openAsksList(); return; }
        if (a === "time") {
          var m = Math.round((s.secs[cur.id] || 0) / 60);
          toastMsg(m ? "ذاكرت " + ar(m) + " دقيقة في الدرس ده" : "لسه مفيش وقت متسجل");
          return;
        }
      });
    });
  }
  function refreshMore(scope) {
    var html = moreHTML(scope === E.sheetBody) + '<div class="sd-actions"><button type="button" data-more="close">تم</button></div>';
    if (scope === E.sheetBody) { E.sheetBody.innerHTML = html; bindMore(E.sheetBody); }
    else { var box = document.querySelector(".sd-modal.on .box"); if (box) { box.innerHTML = html; bindMore(box); } }
  }
  function closeSheet() { if (root) root.classList.remove("sd-open"); }

  /* ---- مودالات ---- */
  function modalRoot() {
    var m = document.getElementById("sdModal");
    if (!m) {
      m = el("div", "sd-modal");
      m.id = "sdModal";
      m.innerHTML = '<div class="box"></div>';
      m.addEventListener("click", function (ev) { if (ev.target === m) closeModal(); });
      document.body.appendChild(m);
    }
    return m;
  }
  function openModal(html, bind) {
    var m = modalRoot();
    var box = m.querySelector(".box");
    box.innerHTML = html;
    m.classList.add("on");
    if (bind) bind(box);
    lastFocus = document.activeElement;
  }
  function closeModal() {
    var m = document.getElementById("sdModal");
    if (m) m.classList.remove("on");
  }

  function openNoteModal(i, text) {
    var quote = (cur.body[i] || "").replace(/<[^>]*>/g, "");
    openModal(
      "<h3>ملاحظتك على الفقرة " + ar(i + 1) + "</h3>" +
      '<div class="sub">بتتحفظ على الدرس وترجعلك لما تفتحه تاني.</div>' +
      '<div class="qtext">' + esc(quote.slice(0, 160)) + (quote.length > 160 ? "…" : "") + "</div>" +
      '<textarea id="sdNoteTxt" placeholder="اكتب اللي فهمته أو اللي عايز تفتكره…"></textarea>' +
      '<div class="sd-actions"><button type="button" class="gold" id="sdNoteSave">حفظ الملاحظة</button>' +
      '<button type="button" id="sdNoteCancel">إلغاء</button></div>',
      function (box) {
        var ta = box.querySelector("#sdNoteTxt");
        ta.value = text || "";
        setTimeout(function () { ta.focus(); }, 60);
        box.querySelector("#sdNoteSave").addEventListener("click", function () {
          var v = ta.value.trim();
          var s = ST(), list = s.notes[cur.id] || (s.notes[cur.id] = []);
          list = list.filter(function (n) { return n.i !== i; });
          if (v) list.push({ i: i, txt: v, ts: Date.now() });
          s.notes[cur.id] = list;
          persist(); paintMarks(); paintHeader(); closeModal();
          toastMsg(v ? "الملاحظة اتحفظت" : "الملاحظة اتمسحت", "good");
        });
        box.querySelector("#sdNoteCancel").addEventListener("click", closeModal);
      }
    );
  }

  function openNotesList() {
    var s = ST(), list = (s.notes[cur.id] || []).slice().sort(function (a, b) { return a.i - b.i; });
    var h = "<h3>ملاحظاتي على الدرس</h3><div class=\"sub\">" + esc(cur.title || "") + "</div>";
    if (!list.length) h += '<div class="sd-empty">مفيش ملاحظات لسه.<br>دوس على أي فقرة واكتب ملاحظتك.</div>';
    else {
      h += '<div class="sd-list">';
      list.forEach(function (n) {
        var q = (cur.body[n.i] || "").replace(/<[^>]*>/g, "").slice(0, 90);
        h += '<div class="sd-li">' + esc(n.txt) + "<small>على الفقرة " + ar(n.i + 1) + " · " + esc(q) + "…</small></div>";
      });
      h += "</div>";
    }
    h += '<div class="sd-actions"><button type="button" data-close="1">تم</button></div>';
    openModal(h, bindClose);
  }
  function openAsksList() {
    var s = ST(), list = (s.asks[cur.id] || []).slice().sort(function (a, b) { return a.i - b.i; });
    var h = "<h3>اللي مش فاهمه</h3><div class=\"sub\">بيتسجل عندك على الجهاز، ومستني ربط بلوحة المعلم عشان يوصله.</div>";
    if (!list.length) h += '<div class="sd-empty">مفيش فقرات متعلّمة.<br>دوس على الفقرة اللي مش فاهمها واختار «مش فاهم».</div>';
    else {
      h += '<div class="sd-list">';
      list.forEach(function (a) {
        var q = (cur.body[a.i] || "").replace(/<[^>]*>/g, "").slice(0, 120);
        h += '<div class="sd-li">' + esc(q) + "…<small>الفقرة " + ar(a.i + 1) + " · " + whenText(a.ts) + " · مستنية ربط</small></div>";
      });
      h += "</div>";
    }
    h += '<div class="sd-actions"><button type="button" data-close="1">تم</button></div>';
    openModal(h, bindClose);
  }
  function bindClose(box) {
    box.querySelectorAll("[data-close]").forEach(function (b) {
      b.addEventListener("click", closeModal);
    });
  }

  /* ---- القاموس ---- */
  function openDict() {
    openModal(
      "<h3>قاموس</h3><div class=\"sub\">اكتب كلمة وهندور عليها في كل المنهج.</div>" +
      '<input type="text" id="sdDictQ" placeholder="اكتب كلمة…" />' +
      '<div id="sdDictOut"><div class="sd-empty">مثال: كسر، معادلة، خلية، ضوء</div></div>' +
      '<div class="sd-actions"><button type="button" data-close="1">تم</button></div>',
      function (box) {
        bindClose(box);
        var inp = box.querySelector("#sdDictQ"), out = box.querySelector("#sdDictOut"), t = null;
        inp.addEventListener("input", function () {
          if (t) clearTimeout(t);
          t = setTimeout(function () { dictSearch(inp.value.trim(), out); }, 220);
        });
        setTimeout(function () { inp.focus(); }, 60);
      }
    );
  }
  function dictSearch(q, out) {
    if (!q || q.length < 2) { out.innerHTML = '<div class="sd-empty">اكتب حرفين على الأقل</div>'; return; }
    var docs = gDOCS(), hits = [], seen = {};
    for (var i = 0; i < docs.length && hits.length < 8; i++) {
      var b = docs[i].body || [];
      for (var j = 0; j < b.length; j++) {
        var txt = String(b[j]).replace(/<[^>]*>/g, "");
        var idx = txt.indexOf(q);
        if (idx < 0) continue;
        var key = docs[i].id + ":" + j;
        if (seen[key]) continue;
        seen[key] = 1;
        var a = Math.max(0, idx - 40), s2 = txt.slice(a, a + 150);
        hits.push({ t: docs[i].title, sub: docs[i].subject, s: (a > 0 ? "…" : "") + s2 + "…" });
        if (hits.length >= 8) break;
      }
    }
    if (!hits.length) { out.innerHTML = '<div class="sd-empty">مفيش نتيجة لـ «' + esc(q) + '»</div>'; return; }
    var h = '<div class="sd-list">';
    hits.forEach(function (x) {
      h += '<div class="sd-li">' + esc(x.s) + "<small>" + esc(x.t) + " · " + esc(x.sub || "") + "</small></div>";
    });
    out.innerHTML = h + "</div>";
  }

  /* ---- اختبر نفسك (٣ أسئلة من بنك الدرس) ---- */
  function startQuiz() {
    if (!cur) return;
    var bank = (cur.questions || []).slice();
    if (!bank.length) return toastMsg("الدرس ده مفيش فيه أسئلة لسه", "bad");
    for (var i = bank.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = bank[i]; bank[i] = bank[j]; bank[j] = tmp;
    }
    bank = bank.slice(0, Math.min(3, bank.length)).map(function (q) {
      return { q: q.q, a: q.a, c: q.c, why: q.why, __doc: cur.id, __qi: (cur.questions || []).indexOf(q) };
    });
    quiz = { list: bank, idx: 0, status: bank.map(function () { return null; }), locked: false };
    renderQuiz();
  }
  function renderQuiz() {
    var q = quiz.list[quiz.idx];
    var dots = quiz.status.map(function (s) {
      return '<i class="dot ' + (s === 1 ? "ok" : s === 0 ? "bad" : "") + '"></i>';
    }).join("");
    var h = "<h3>اختبر نفسك</h3><div class=\"sub\">" + ar(quiz.list.length) + " أسئلة سريعة على الدرس — من غير ختم ولا مكافأة.</div>" +
      '<div class="sd-qprog"><span class="n">' + ar(quiz.idx + 1) + " من " + ar(quiz.list.length) + '</span><div class="dots">' + dots + "</div></div>" +
      '<div class="qtext">' + fmtMath(q.q) + "</div>";
    h += '<div id="sdOpts">';
    (q.a || []).forEach(function (opt, i) {
      h += '<button class="sd-opt" type="button" data-opt="' + i + '"><span class="k">' + ar(i + 1) + "</span><span>" + fmtMath(opt) + "</span></button>";
    });
    h += "</div><div id=\"sdQfb\"></div>" +
      '<div class="sd-actions"><button type="button" data-close="1">سيبني أرجع للمذاكرة</button></div>';
    openModal(h, function (box) {
      bindClose(box);
      box.querySelectorAll("[data-opt]").forEach(function (b) {
        b.addEventListener("click", function () { answerQuiz(+b.getAttribute("data-opt"), box); });
      });
    });
  }
  function answerQuiz(i, box) {
    if (quiz.locked) return;
    quiz.locked = true;
    var q = quiz.list[quiz.idx];
    var ok = i === (q.c | 0);
    try { window.attPush && window.attPush({ doc_id: (q.__doc || (cur && cur.id) || ""), question_id: String(q.__qi == null ? "" : q.__qi), q_text: String(q.q || "").replace(/<[^>]*>/g, "").slice(0, 200), choice: i, ok: ok }); } catch (e) {}
    quiz.status[quiz.idx] = ok ? 1 : 0;
    try { revRecord(q.__doc || (cur && cur.id), q.__qi, ok); } catch (e) {}
    box.querySelectorAll("[data-opt]").forEach(function (b) {
      var k = +b.getAttribute("data-opt");
      if (k === (q.c | 0)) b.classList.add("ok");
      else if (k === i) b.classList.add("bad");
    });
    var fb = box.querySelector("#sdQfb");
    fb.innerHTML = '<div class="sd-why' + (ok ? "" : " bad") + '">' +
      (ok ? "صح ✓ " : "مش صح — الصح: " + esc((q.a[q.c | 0] || "").replace(/<[^>]*>/g, "")) + ". ") +
      esc((q.why || "").replace(/<[^>]*>/g, "")) + "</div>";
    var last = quiz.idx >= quiz.list.length - 1;
    var acts = box.querySelector(".sd-actions");
    acts.innerHTML = '<button type="button" class="gold" id="sdQnext">' + (last ? "شوف النتيجة" : "السؤال اللي بعده") + "</button>";
    acts.querySelector("#sdQnext").addEventListener("click", function () {
      if (last) return quizResult(box);
      quiz.idx++;
      quiz.locked = false;
      renderQuiz();
    });
  }
  function quizResult(box) {
    var right = quiz.status.filter(function (s) { return s === 1; }).length;
    var total = quiz.list.length;
    var msg = right === total ? "كلهم صح — ماشي صح" : right === 0 ? "ولا واحد صح — راجع الدرس تاني" : ar(right) + " من " + ar(total);
    var h = "<h3>نتيجة الاختبار السريع</h3><div class=\"sub\">" + esc(cur.title || "") + "</div>" +
      '<div class="qtext" style="text-align:center;font-size:16px;font-weight:700">' + msg + "</div>" +
      '<div class="sd-actions"><button type="button" class="gold" data-close="1">رجّعني للمذاكرة</button></div>';
    var b2 = box;
    b2.innerHTML = h;
    bindClose(b2);
  }

  /* ---- إغلاق الشاشة ---- */
  function savePos() {
    if (!cur) return;
    var s = ST();
    var pos = s.pos[cur.id] || (s.pos[cur.id] = { seen: [] });
    var top = E.scroll.scrollTop + 40, best = 0;
    E.page.querySelectorAll(".sd-p").forEach(function (p) {
      if (p.offsetTop <= top) best = +p.getAttribute("data-i");
    });
    pos.i = best;
    pos.ts = Date.now();
    persist();
  }
  function close() {
    savePos();
    stopTimer();
    stopSpeak();
    closeModal();
    closeSheet();
    resetDwell();
    if (root) root.classList.remove("on");
    document.body.classList.remove("sd-studying");
    document.body.style.overflow = "";
  }

  /* ---- الربط باللعبة ---- */
  var api = {
    render: function (doc) { render(doc); return true; },
    close: close,
    fmtMath: fmtMath,
    refreshSummary: function(){ try { refreshSummaryCard(); } catch(e){} },
    summary: function(d){ try { return summaryPoints(d); } catch(e){ return []; } },
    revDue: function(){ try { return revDue(); } catch(e){ return 'ERR '+e.message; } },
    revStore: function(){ try { return revStore(); } catch(e){ return 'ERR '+e.message; } },
    openReview: function(){ try { openReview(); } catch(e){} }
  };
  window.MadinaStudy = api;

  /* أي سؤال غلط في اللعبة كلها (مش شاشة المذاكرة بس) يدخل قايمة المراجعة */
  try {
    var _hit = window.masteryHit;
    if (typeof _hit === "function") {
      window.masteryHit = function (doc, qi, ok) {
        try { revRecord(doc && doc.id, qi, !!ok); } catch (e) {}
        return _hit.apply(this, arguments);
      };
    }
  } catch (e) {}

  var _orig = window.openDocument;
  if (typeof _orig === "function") {
    window.openDocument = function (doc) {
      var by = gDOCBY();
      var d = doc || (by && by["u1-l1-c1"]) || null;
      var gs = gS();
      var stamped = !!(d && gs && gs.stamped && gs.stamped[d.id]);
      if (d && stamped) { render(d); return; }
      return _orig.apply(this, arguments);
    };
  }

  /* ---- جرس الإشعارات: بنحمّل ملفاته من هنا (مش من الـHTML) ---- */
  try {
    if (!document.getElementById("ntfCss")) {
      var lk = document.createElement("link");
      lk.id = "ntfCss"; lk.rel = "stylesheet"; lk.href = "assets/notify.css?v=2";
      document.head.appendChild(lk);
    }
    if (!window.MadinaNotify && !document.getElementById("ntfJs")) {
      var sj = document.createElement("script");
      sj.id = "ntfJs"; sj.src = "assets/app-notify.js?v=2"; sj.defer = true;
      document.head.appendChild(sj);
    }
  } catch (e) {}

  /* ---- أوفلاين: تسجيل service worker (الصفحة والملفات تتخزن على الجهاز) ---- */
  try {
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  } catch (e) {}

  /* ---- لينك مباشر لدرس: #lesson=<id> (اختياري &sheet=more) ---- */
  function deepLink() {
    try {
      var h = String(location.hash || "").replace(/^#/, "");
      if (h.indexOf("lesson=") < 0) return;
      var q = {};
      h.split("&").forEach(function (kv) {
        var i = kv.indexOf("=");
        if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1));
      });
      var by = gDOCBY();
      var doc = by && q.lesson ? by[q.lesson] : null;
      if (!doc) return;
      window.openDocument(doc);
      if (q.sheet === "more") setTimeout(openMore, 260);
    } catch (e) {}
  }
  if (document.readyState === "complete") setTimeout(deepLink, 500);
  else window.addEventListener("load", function () { setTimeout(deepLink, 500); });

  window.addEventListener("beforeunload", function () { try { savePos(); } catch (e) {} });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root && root.classList.contains("on")) {
      if (document.querySelector(".sd-modal.on")) closeModal();
      else close();
    }
  });
})();
