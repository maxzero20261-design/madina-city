/* ============================================================================
   app-classbooks.js — منهج الفصل
   ----------------------------------------------------------------------------
   المعلم بيحدد كتب فصله، والطالب اللي في الفصل بيلاقيها مفتوحة من غير ذهب.

   • الطالب: بنقرا student_class_books(التوكن) وبنكتب وثائق الكتب في S.owned —
     نفس مكان ملكية الشراء، عشان شاشة المنهج والسوق يفتحوها على طول.
     الملكية دي قابلة للسحب: بنحتفظ بـ S.classGranted، وأول ما المعلم يشيل
     كتاب بنشيل وثائقه من S.owned من غير ما نلمس اللي اشتُري.
   • المعلم: لوحة «كتب الفصل» في شاشة المضيف، بتقرا الفصل من لينك الجلسة
     (?class=host&cls=<class_id>&h=<host_token>) وبتحفظ بـ teacher_class_books_set.
   ========================================================================== */
(function () {
  "use strict";
  if (window.MadinaClassBooks) return;

  var SB = "https://vocrgfaeemyacgmukkxp.supabase.co/rest/v1/rpc/";
  var KEY = "sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl";
  var AR = "٠١٢٣٤٥٦٧٨٩";

  function ar(n) {
    return String(n == null ? "" : n).replace(/[0-9]/g, function (d) {
      return AR[+d];
    });
  }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function st() {
    try {
      if (typeof S !== "undefined" && S) return S;
    } catch (e) {}
    return window.S || null;
  }
  function sess() {
    try {
      return JSON.parse(localStorage.getItem("madina_student_v1") || "null");
    } catch (e) {
      return null;
    }
  }
  function rpc(name, body) {
    return fetch(SB + name, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
    }).then(function (r) {
      return r
        .json()
        .catch(function () {
          return null;
        })
        .then(function (j) {
          return { ok: r.ok, status: r.status, j: j };
        });
    });
  }
  function toast(msg, kind) {
    try {
      if (typeof window.toast === "function") window.toast(msg, kind);
    } catch (e) {}
  }

  /* ------------------------------------------------------------- حالة الطالب */
  var state = { books: [], docs: [], classId: null, at: 0, busy: false };

  function apply() {
    var G = st();
    if (!G) return;
    G.owned = G.owned || {};
    var now = {};
    (state.docs || []).forEach(function (id) {
      now[id] = true;
    });
    var prev = Array.isArray(G.classGranted) ? G.classGranted : [];
    var changed = false;
    // اسحب بس اللي احنا فتحناه، واللي بقى مش مطلوب من الفصل
    var keep = [];
    prev.forEach(function (id) {
      if (now[id]) keep.push(id);
      else if (G.owned[id]) {
        delete G.owned[id];
        changed = true;
      }
    });
    // افتح المطلوب دلوقتي، وسجّل بس اللي احنا اللي فتحناه
    Object.keys(now).forEach(function (id) {
      if (!G.owned[id]) {
        G.owned[id] = true;
        keep.push(id);
        changed = true;
      }
    });
    G.classGranted = keep.filter(function (v, i, a) {
      return a.indexOf(v) === i;
    });
    if (changed) {
      try {
        if (typeof window.save === "function") window.save();
      } catch (e) {}
      try {
        if (typeof window.renderTop === "function") window.renderTop();
      } catch (e) {}
      try {
        if (typeof window.renderCurriculum === "function")
          window.renderCurriculum(true);
      } catch (e) {}
      try {
        if (typeof window.renderMarket === "function") window.renderMarket();
      } catch (e) {}
      try {
        if (typeof window.renderTasks === "function") window.renderTasks();
      } catch (e) {}
    }
  }

  function refresh(silent) {
    var s = sess();
    if (!s || !s.token) {
      state = { books: [], docs: [], classId: null, at: Date.now(), busy: false };
      apply();
      return Promise.resolve(state);
    }
    if (state.busy) return Promise.resolve(state);
    state.busy = true;
    return rpc("student_class_books", { p_token: s.token })
      .then(function (res) {
        state.busy = false;
        if (!res.ok || !res.j || !res.j.ok) {
          if (!silent) {
            var c = res.j && (res.j.message || res.j.code);
            if (c === "bad_token") toast("الجلسة انتهت — ادخل بكود الطالب تاني", "bad");
          }
          return state;
        }
        state.books = res.j.books || [];
        state.docs = res.j.docs || [];
        state.classId = res.j.class_id || null;
        state.at = Date.now();
        apply();
        return state;
      })
      .catch(function () {
        state.busy = false;
        return state;
      });
  }

  function isClassBook(bookId) {
    return (state.books || []).some(function (b) {
      return b && b.book_id === bookId;
    });
  }
  function badge(bookId) {
    if (!isClassBook(bookId)) return null;
    var b = el("span", "cb-badge", "مطلوب من معلمك");
    b.title = "الكتاب ده من كتب فصلك — مفتوح من غير ذهب";
    return b;
  }

  function curTabs() {
    try {
      if (typeof CUR_TABS !== "undefined" && CUR_TABS) return CUR_TABS;
    } catch (e) {}
    return window.CUR_TABS || [];
  }
  function curBooks() {
    try {
      if (typeof CUR_BOOKS !== "undefined" && CUR_BOOKS) return CUR_BOOKS;
    } catch (e) {}
    return window.CUR_BOOKS || [];
  }

  /* ------------------------------------------------------------ شاشة المضيف */
  var HOST = { classId: null, token: null, books: [], picked: {}, root: null };

  function urlBits() {
    try {
      var q = new URLSearchParams(location.search);
      return {
        cls: q.get("cls") || q.get("class_id") || q.get("c") || "",
        h: q.get("h") || q.get("host") || q.get("t") || "",
      };
    } catch (e) {
      return { cls: "", h: "" };
    }
  }

  function hostPanel(root) {
    if (!root || root.__cbPanel) return;
    root.__cbPanel = true;
    var bits = urlBits();
    HOST.classId = bits.cls || null;
    HOST.token = bits.h || null;

    var wrap = el("div", "cb-panel");
    wrap.id = "cbPanel";
    var head = el("div", "cb-head");
    head.appendChild(el("b", "", "كتب الفصل"));
    var hint = el(
      "span",
      "cb-hint",
      HOST.classId
        ? "الطلاب في فصلك بيلاقوا الكتب دي مفتوحة"
        : "افتح شاشة المضيف من لينك الجلسة عشان تحدد كتب الفصل",
    );
    head.appendChild(hint);
    wrap.appendChild(head);

    var body = el("div", "cb-body");
    body.id = "cbBody";
    wrap.appendChild(body);
    root.appendChild(wrap);

    if (!HOST.classId) {
      body.appendChild(
        el("div", "cb-note", "مفيش فصل مربوط باللينك ده — الكتب بتتحدد من جلسة الفصل."),
      );
      return;
    }
    renderHost();
    loadHostBooks();
  }

  function renderHost() {
    var body = document.getElementById("cbBody");
    if (!body) return;
    body.innerHTML = "";
    var tabs = curTabs();
    var books = curBooks();
    if (!books.length) {
      body.appendChild(el("div", "cb-note", "قايمة المنهج لسه مش محمّلة"));
      return;
    }
    var save = el("button", "cls-btn", "حفظ كتب الفصل");
    save.type = "button";
    save.onclick = function () {
      save.disabled = true;
      save.textContent = "بيحفظ…";
      var ids = Object.keys(HOST.picked).filter(function (k) {
        return HOST.picked[k];
      });
      rpc("teacher_class_books_set", {
        p_class_id: HOST.classId,
        p_book_ids: ids,
        p_host_token: HOST.token,
      })
        .then(function (res) {
          save.disabled = false;
          save.textContent = "حفظ كتب الفصل";
          if (res.ok && res.j && res.j.ok) {
            toast(
              "اتحفظت كتب الفصل — " + ar(ids.length) + " كتاب للطلاب",
              "good",
            );
            renderHost();
          } else {
            var c = (res.j && (res.j.message || res.j.code)) || "";
            toast(
              c === "not_allowed"
                ? "مش مسموح — افتح شاشة المضيف من لينك الجلسة"
                : "مش قادر أحفظ — جرّب تاني",
              "bad",
            );
          }
        })
        .catch(function () {
          save.disabled = false;
          save.textContent = "حفظ كتب الفصل";
          toast("مش قادر أوصل للسيرفر", "bad");
        });
    };

    tabs.forEach(function (t) {
      var group = el("div", "cb-group");
      group.appendChild(el("div", "cb-tab", t.name));
      var grid = el("div", "cb-grid");
      books
        .filter(function (b) {
          return b.tab === t.id;
        })
        .forEach(function (b) {
          var lab = el("label", "cb-item" + (HOST.picked[b.id] ? " on" : ""));
          var cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = !!HOST.picked[b.id];
          cb.onchange = function () {
            HOST.picked[b.id] = cb.checked;
            lab.classList.toggle("on", cb.checked);
          };
          lab.appendChild(cb);
          lab.appendChild(el("span", "", b.name || b.id));
          grid.appendChild(lab);
        });
      group.appendChild(grid);
      body.appendChild(group);
    });

    var foot = el("div", "cb-foot");
    foot.appendChild(save);
    body.appendChild(foot);
  }

  function loadHostBooks() {
    if (!HOST.classId) return;
    rpc("class_books_list", { p_class_id: HOST.classId })
      .then(function (res) {
        if (res.ok && res.j && res.j.ok) {
          HOST.picked = {};
          (res.j.books || []).forEach(function (b) {
            HOST.picked[b.book_id] = true;
          });
          renderHost();
        }
      })
      .catch(function () {});
  }

  window.MadinaClassBooks = {
    refresh: refresh,
    books: function () {
      return state.books.slice();
    },
    docs: function () {
      return state.docs.slice();
    },
    isClassBook: isClassBook,
    badge: badge,
    hostPanel: hostPanel,
    loadHostBooks: loadHostBooks,
  };

  /* ------------------------------------------------------------- التشغيل */
  var tries = 0;
  function boot() {
    if (typeof S === "undefined" && !window.S) {
      if (tries++ < 30) setTimeout(boot, 200);
      return;
    }
    refresh(true);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 0);
})();
