/* ===== مدينة العلم — جرس الإشعارات =====
   شريط علوي رفيع + جرس بعدّاد + شيت إشعارات.
   بيشتغل من غير أي باك إند لسه: لو الدوال مش موجودة، الجرس بيفضل عادي
   من غير عدّاد والقايمة بتقول «مفيش إشعارات جديدة». */
(function () {
  "use strict";
  if (window.MadinaNotify) return;

  var SB = "https://vocrgfaeemyacgmukkxp.supabase.co/rest/v1/rpc/";
  var KEY = "sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  var ICON = {
    bell: '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><path d="M4 10h16v10H4z"/><path d="M4 10l2-4h12l2 4"/><path d="M12 6v14"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v18"/></svg>',
    rev: '<svg viewBox="0 0 24 24"><path d="M4 9h11a4 4 0 0 1 0 8H9"/><path d="M8 5L4 9l4 4"/></svg>'
  };

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function token() {
    try { var g = JSON.parse(localStorage.getItem("madina_student_v1") || "null"); return g && g.token ? g.token : null; }
    catch (e) { return null; }
  }
  function rpc(name, body) {
    var t = token();
    if (!t) return Promise.resolve(null);
    var payload = { p_token: t };
    if (body) for (var k in body) payload[k] = body[k];
    return fetch(SB + name, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json().catch(function () { return null; });
    }).catch(function () { return null; });
  }

  var state = { items: [], unread: 0, open: false };

  function typeIcon(t) {
    t = String(t || "").toLowerCase();
    if (t.indexOf("grant") >= 0 || t.indexOf("code") >= 0) return ICON.gift;
    if (t.indexOf("doc") >= 0 || t.indexOf("lesson") >= 0) return ICON.book;
    if (t.indexOf("review") >= 0 || t.indexOf("due") >= 0) return ICON.rev;
    return ICON.bell;
  }
  function when(v) {
    if (!v) return "";
    var d = new Date(v);
    if (isNaN(d.getTime())) return "";
    var diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60) return "دلوقتي";
    if (diff < 3600) return "من " + ar(Math.round(diff / 60)) + " دقيقة";
    if (diff < 86400) return "من " + ar(Math.round(diff / 3600)) + " ساعة";
    if (diff < 172800) return "امبارح";
    return ar(d.getDate()) + "/" + ar(d.getMonth() + 1);
  }

  /* إشعار «مراجعة مستنية» من شاشة راجع غلطك (محلي، من غير سيرفر) */
  function localReview() {
    try {
      var d = window.MadinaStudy && window.MadinaStudy.revDue ? window.MadinaStudy.revDue() : [];
      if (d && d.length) {
        return [{ id: "local-review", type: "review", title: "عندك " + ar(d.length) + " سؤال مستني المراجعة", body: "افتح «راجع غلطك» من شاشة المذاكرة", created_at: new Date().toISOString(), read_at: null, local: true }];
      }
    } catch (e) {}
    return [];
  }

  function merge(list) {
    var items = localReview().concat(list || []);
    state.items = items;
    state.unread = items.filter(function (x) { return !x.read_at; }).length;
    paintBadge();
  }

  function paintBadge() {
    var b = document.getElementById("ntfBell");
    if (!b) return;
    var badge = b.querySelector(".ntf-badge");
    if (state.unread > 0) {
      b.classList.add("has");
      if (badge) badge.textContent = state.unread > 9 ? "+" + ar(9) : ar(state.unread);
    } else {
      b.classList.remove("has");
    }
  }

  function render() {
    var list = document.querySelector(".ntf-list");
    if (!list) return;
    if (!state.items.length) {
      list.innerHTML = '<div class="ntf-empty">مفيش إشعارات جديدة</div>';
      return;
    }
    var h = "";
    state.items.forEach(function (it, i) {
      h += '<button type="button" class="ntf-item' + (it.read_at ? " read" : "") + '" data-i="' + i + '">' +
        '<span class="ntf-ico">' + typeIcon(it.type) + "</span>" +
        '<span class="ntf-tx"><b>' + esc(it.title || "إشعار") + "</b>" +
        "<small>" + esc(it.body || "") + (it.body && it.created_at ? " · " : "") + esc(when(it.created_at)) + "</small></span>" +
        '<span class="ntf-dot"></span></button>';
    });
    list.innerHTML = h;
    list.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { openItem(+b.getAttribute("data-i")); });
    });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function openItem(i) {
    var it = state.items[i];
    if (!it) return;
    if (it.id && !it.local && !it.read_at) {
      rpc("notif_student_read", { p_id: it.id }).then(function () {
        it.read_at = new Date().toISOString();
        merge(state.items.filter(function (x) { return x !== it; }));
        render();
      });
    }
    if (it.type === "review") {
      close();
      try { if (window.MadinaStudy && window.MadinaStudy.openReview) window.MadinaStudy.openReview(); } catch (e) {}
    }
  }

  function markAll() {
    var any = state.items.filter(function (x) { return !x.local && !x.read_at; });
    if (!any.length) { merge(state.items); render(); return; }
    rpc("notif_student_read", { p_all: true }).then(function () {
      var now = new Date().toISOString();
      state.items.forEach(function (x) { if (!x.local) x.read_at = now; });
      merge(state.items.filter(function (x) { return x.local ? true : true; }));
      state.items.forEach(function (x) { if (!x.local) x.read_at = now; });
      render();
    });
  }

  function open() {
    var w = document.getElementById("ntfWrap");
    if (!w) return;
    w.classList.add("on");
    state.open = true;
    rpc("notif_student_list", {}).then(function (rows) {
      var list = [];
      if (Array.isArray(rows)) list = rows;
      else if (rows && Array.isArray(rows.data)) list = rows.data;
      merge(list);
      render();
    });
    render();
  }
  function close() {
    var w = document.getElementById("ntfWrap");
    if (w) w.classList.remove("on");
    state.open = false;
  }

  function buildSheet() {
    if (document.getElementById("ntfWrap")) return;
    var w = document.createElement("div");
    w.id = "ntfWrap";
    w.className = "ntf-wrap";
    w.innerHTML = '<div class="ntf-bd"></div><div class="ntf-sheet" role="dialog" aria-label="الإشعارات">' +
      '<div class="ntf-head"><b>الإشعارات</b>' +
      '<button type="button" id="ntfAll">تحديد الكل</button>' +
      '<button type="button" id="ntfX">إغلاق</button></div>' +
      '<div class="ntf-list"><div class="ntf-empty">مفيش إشعارات جديدة</div></div></div>';
    document.body.appendChild(w);
    w.querySelector(".ntf-bd").addEventListener("click", close);
    w.querySelector("#ntfX").addEventListener("click", close);
    w.querySelector("#ntfAll").addEventListener("click", markAll);
  }

  function cityName() {
    try {
      var t = String(document.title || "").split("—")[0].trim();
      return t || "مدينة العلم";
    } catch (e) { return "مدينة العلم"; }
  }

  /* الجرس: أيقونة صغيرة جوّه هيدر اللعبة جنب الأفاتار، من غير ما نلمس شبكة الهيدر */
  function stackVitals() { /* التكديس بالـCSS */ }

  function buildBell() {
    if (document.getElementById("ntfBell")) return;
    var b = document.createElement("button");
    b.id = "ntfBell";
    b.type = "button";
    b.setAttribute("aria-label", "الإشعارات");
    b.innerHTML = ICON.bell + '<span class="ntf-badge">٠</span>';
    b.addEventListener("click", function (e) { e.stopPropagation(); open(); });
    var chips = document.getElementById("tbChips");
    if (chips) {
      chips.appendChild(b);
      try {
        new MutationObserver(function () {
          if (chips && !chips.contains(b)) chips.appendChild(b);
        }).observe(chips, { childList: true });
      } catch (e) {}
    } else {
      (document.getElementById("topbar") || document.body).appendChild(b);
    }
  }

  function start() {
    stackVitals();
    buildBell();
    buildSheet();
    rpc("notif_student_unread", {}).then(function (n) {
      var c = 0;
      if (typeof n === "number") c = n;
      else if (Array.isArray(n) && typeof n[0] === "number") c = n[0];
      else if (n && typeof n.count === "number") c = n.count;
      else if (n && typeof n.unread === "number") c = n.unread;
      if (c > 0) { state.unread = c; state.items = []; paintBadge(); }
      else merge([]);
    });
  }

  window.MadinaNotify = { open: open, close: close, refresh: start };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
