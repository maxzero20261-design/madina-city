/* ===== مدينة العلم — كود المعلم بيفتح كتاب =====
   الطالب بيكتب الكود اللي معلمه ادّاه، والكتاب بيتفتح له على طول:
   الملكية بتتكتب في S.owned — نفس المكان اللي الشراء بيكتب فيه —
   فشاشة المنهج والسوق بيشوفوا الكتاب مملوك من غير أي كود زيادة.

   السيرفر: student_book_code_redeem (migration_v40_book_codes.sql)
   بيرجّع { ok, book_id, book_name, docs:[...] }.
   ===== */
(function () {
  "use strict";
  if (window.MadinaBookCode) return;

  var SB = "https://vocrgfaeemyacgmukkxp.supabase.co/rest/v1/rpc/";
  var KEY = "sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl";
  var AR = "٠١٢٣٤٥٦٧٨٩";

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) {
      return AR[+d];
    });
  }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function sess() {
    try {
      return JSON.parse(localStorage.getItem("madina_student_v1") || "null");
    } catch (e) {
      return null;
    }
  }
  function toast(msg, kind) {
    try {
      if (typeof window.toast === "function") window.toast(msg, kind);
    } catch (e) {}
  }
  var MSG = {
    code_not_found: "الكود مش موجود — راجع الحروف مع معلمك",
    code_expired: "الكود ده انتهت مدته",
    code_inactive: "الكود ده متوقف",
    code_used_up: "الكود خلص عدد مرات استخدامه",
    already_used: "انت استخدمت الكود ده قبل كده",
    not_your_teacher: "الكود ده لمعلم تاني",
    not_your_class: "الكود ده لفصل تاني",
    book_not_found: "الكتاب مش موجود في المنهج",
    book_has_no_docs: "الكتاب ده لسه من غير وثائق",
    bad_token: "الجلسة انتهت — ادخل بكود الطالب تاني",
    student_inactive: "حسابك متوقف",
    not_a_book_code: "ده كود ذهب أو نقاط، مش كود كتاب",
    missing_code: "اكتب الكود الأول",
  };
  function why(code) {
    return MSG[code] || "الكود مش مقبول — جرّب تاني أو كلّم معلمك";
  }

  function gameState() {
    try {
      if (typeof S !== "undefined" && S) return S;
    } catch (e) {}
    return window.S || null;
  }

  function unlock(docs, bookName) {
    var G = gameState();
    if (!G) return 0;
    G.owned = G.owned || {};
    var n = 0;
    (docs || []).forEach(function (id) {
      if (!G.owned[id]) {
        G.owned[id] = true;
        n++;
      }
    });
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
    toast(
      "اتفتح «" +
        (bookName || "الكتاب") +
        "» — " +
        ar(n || (docs || []).length) +
        " وثيقة بقت معاك",
      "good",
    );
    return n;
  }

  var sheet = null;
  function build() {
    if (sheet) return sheet;
    sheet = el("div", "sheet");
    sheet.id = "bookCodeSheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    var box = el("div", "box");
    var head = el("div", "doc-head");
    head.appendChild(el("span", "doc-kind", "كود من معلمك"));
    head.appendChild(el("span", "doc-lesson", "يفتح كتاب كامل"));
    box.appendChild(head);
    box.appendChild(el("div", "doc-title", "اكتب كود الكتاب"));
    var note = el(
      "div",
      "login-note",
      "الكود بيبدأ بـ BOOK- وبيفتح الكتاب كله من غير ذهب. الكود بيتستخدم مرة واحدة.",
    );
    box.appendChild(note);
    var inp = el("input", "login-input");
    inp.id = "bookCodeInput";
    inp.type = "text";
    inp.autocomplete = "off";
    inp.autocapitalize = "characters";
    inp.spellcheck = false;
    inp.placeholder = "BOOK-XXXXX";
    inp.maxLength = 24;
    box.appendChild(inp);
    var msg = el("div", "login-msg");
    msg.id = "bookCodeMsg";
    box.appendChild(msg);
    var go = el("button", "btn block", "افتح الكتاب");
    go.id = "bookCodeGo";
    go.type = "button";
    go.onclick = submit;
    box.appendChild(go);
    var close = el("button", "btn ghost block", "إلغاء");
    close.type = "button";
    close.style.marginTop = "8px";
    close.onclick = hide;
    box.appendChild(close);
    sheet.appendChild(box);
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) hide();
    });
    inp.addEventListener("keydown", function (e) {
      if ("Enter" === e.key) {
        e.preventDefault();
        submit();
      }
    });
    document.body.appendChild(sheet);
    return sheet;
  }

  function show() {
    var s = build();
    var m = document.getElementById("bookCodeMsg");
    if (m) m.textContent = "";
    s.classList.add("on");
    setTimeout(function () {
      var i = document.getElementById("bookCodeInput");
      if (i) i.focus();
    }, 60);
  }
  function hide() {
    if (sheet) sheet.classList.remove("on");
  }

  var busy = false;
  function submit() {
    if (busy) return;
    var inp = document.getElementById("bookCodeInput");
    var msg = document.getElementById("bookCodeMsg");
    var code = String((inp && inp.value) || "")
      .trim()
      .toUpperCase();
    if (!code) {
      if (msg) msg.textContent = MSG.missing_code;
      return;
    }
    var s = sess();
    if (!s || !s.token) {
      if (msg)
        msg.textContent = "ادخل بكود الطالب الأول عشان الكتاب يتسجل على حسابك";
      return;
    }
    busy = true;
    if (msg) msg.textContent = "بنجرّب الكود…";
    fetch(SB + "student_book_code_redeem", {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_token: s.token, p_code: code }),
    })
      .then(function (r) {
        return r
          .json()
          .catch(function () {
            return null;
          })
          .then(function (j) {
            return { ok: r.ok, status: r.status, j: j };
          });
      })
      .then(function (res) {
        busy = false;
        var j = res.j;
        if (res.ok && j && j.ok) {
          hide();
          unlock(j.docs, j.book_name);
          return;
        }
        var err =
          (j && (j.message || j.error || j.code)) ||
          (res.status === 404 ? "code_not_found" : "");
        var text = MSG[err] || why(err);
        if (msg) msg.textContent = text;
      })
      .catch(function () {
        busy = false;
        if (msg) msg.textContent = "مش قادر أوصل للسيرفر — جرّب تاني";
      });
  }

  /* زر «عندك كود من معلمك؟» جوه السوق (تاب الكتب) وشاشة المنهج */
  function mount(container) {
    if (!container || container.querySelector("#bookCodeRow")) return;
    var row = el("button", "baghint");
    row.id = "bookCodeRow";
    row.type = "button";
    row.innerHTML =
      "عندك <b>كود من معلمك</b>؟ اكتبه وهيفتح لك الكتاب كله من غير ذهب";
    row.onclick = show;
    container.insertBefore(row, container.firstChild);
  }

  window.MadinaBookCode = { mount: mount, open: show, close: hide };
})();
