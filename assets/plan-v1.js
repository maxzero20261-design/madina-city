/* ===== plan-v1.js · طبقة تنفيذ خطة مدينة العلم — المرحلة الأولى =====
 بتتحمّل بعد باقي السكربتات. مفيش تعديل على منطق اللعبة نفسه هنا:
 ١) الدوري الصغير بدل الترتيب العام (أسماء مستعارة، ٣٠ لاعب، بدون مركز عام)
 ٢) زر «وضع بدون تلعيب»
 ٣) عرض سقف المكافأة اليومي (١٢ دقيقة) — الحساب نفسه في app1.js
 v1 — ٢٤ ديسمبر ٢٠٢٦ */
(function(){
 "use strict";
 var NG_KEY = "madina-nogamify-v1";
 var CAP_KEY = "madina-reward-v1";
 var CAP_MS = 12 * 60 * 1000;
 var AR = "٠١٢٣٤٥٦٧٨٩";

 function ar(n){ return String(Math.round(Number(n)||0)).replace(/[0-9]/g, function(d){ return AR[+d]; }); }
 function q(s,r){ return (r||document).querySelector(s); }
 function qa(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
 function txt(el,s){ if(el && el.textContent !== s) el.textContent = s; }
 function say(msg,kind){ try{ if(typeof window.toast === "function") window.toast(msg, kind||"good"); }catch(e){} }

 /* ---------- ١) وضع بدون تلعيب ---------- */
 function ngOn(){ try{ return localStorage.getItem(NG_KEY) === "1"; }catch(e){ return false; } }
 function applyNG(){
 var on = ngOn();
 document.documentElement.classList.toggle("no-gamify", on);
 var b = q("#planNg");
 if(b){
 b.textContent = on ? "وضع بدون تلعيب: شغّال ✓" : "وضع بدون تلعيب: مقفول";
 b.setAttribute("aria-pressed", on ? "true" : "false");
 }
 }
 function wireNG(){
 var menu = q("#avMenu");
 if(!menu) return;
 var b = q("#planNg");
 if(!b){
 b = document.createElement("button");
 b.type = "button";
 b.id = "planNg";
 b.onclick = function(e){
 e.preventDefault(); e.stopPropagation();
 var next = !ngOn();
 try{ localStorage.setItem(NG_KEY, next ? "1" : "0"); }catch(_){}
 applyNG();
 if(next){
 var board = q("#tahBoard");
 if(board && board.classList.contains("on")){
 var mapBtn = q('#tahTabs [data-ttab="map"]');
 if(mapBtn) mapBtn.click();
 }
 }
 say(next ? "اتقفل التلعيب — التعلّم زي ما هو" : "التلعيب رجع زي الأول");
 try{ if(typeof window.hide === "function") window.hide("#avMenu"); }catch(_){}
 };
 menu.appendChild(b);
 }
 applyNG();
 }

 /* ---------- ٢) سقف المكافأة اليومي ---------- */
 function capInfo(){
 try{
 var j = JSON.parse(localStorage.getItem(CAP_KEY) || "null") || {};
 var used = Number(j.ms) || 0;
 return { used: used, cap: CAP_MS, hit: used >= CAP_MS };
 }catch(e){ return { used: 0, cap: CAP_MS, hit: false }; }
 }
 function paintCap(){
 var panel = q("#tahBoard .panel");
 if(!panel) return;
 var n = q("#planCap", panel);
 var st = capInfo();
 if(!st.hit){ if(n) n.remove(); return; }
 if(!n){
 n = document.createElement("div");
 n.id = "planCap";
 n.className = "plan-cap";
 panel.appendChild(n);
 }
 txt(n, "سقف مكافأة اليوم خلص (" + ar(Math.round(st.cap/60000)) + " دقيقة) — الأسئلة والتعلّم مفتوحين براحتك.");
 }

 /* ---------- ٣) الدوري الصغير ---------- */
 function alias(name){
 var s = String(name || ""), h = 0, i;
 for(i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
 return "صيّاد " + ar(100 + (h % 900));
 }
 function boardCopy(){
 var panel = q("#tahBoard");
 if(!panel) return;
 txt(q(".hlabel", panel), "دوري فصلك");
 txt(q(".counter", panel), "٣٠ لاعب متقاربين");
 txt(q(".doc-title", panel), "دوري صغير — مش ترتيب عام");
 var head = q("#lbHead", panel);
 if(head){
 var sp = qa("span", head);
 if(sp[0]) txt(sp[0], "المركز");
 if(sp[1]) txt(sp[1], "اللاعب");
 if(sp[2]) txt(sp[2], "الإتقان");
 }
 var note = q("#lbNote", panel);
 if(note) txt(note, "الدوري ٣٠ لاعب متقاربين المستوى بأسماء مستعارة. مفيش ترتيب عام دائم، ومفيش نقاط على كل فعل.");
 var empty = q(".lb-empty", panel);
 if(empty){
 txt(q("b", empty), "دوريك محتاج لاعبين مسجلين");
 txt(q("span", empty), "الدوري بيظهر لما تدخل بكود معلمك. اللعبة والتعلّم شغالين عادي من غيره.");
 }
 }
 function rows(){
 var list = q("#lbList");
 if(!list) return;
 qa(".lbr", list).forEach(function(row, i){
 if(row.__plan) return;
 row.__plan = 1;
 var nm = q(".lb-nm b", row);
 if(nm){ var cur=nm.textContent.trim(); if(cur.indexOf("صيّاد")!==0) txt(nm, alias(cur)); }
 var sub = q(".lb-nm i", row);
 var mastered = "٠";
 if(sub){
 var m = /^(\d+)/.exec(sub.textContent.trim());
 if(m) mastered = ar(m[1]);
 txt(sub, "لاعب في دوريك");
 }
 var rk = q(".lb-rk", row);
 if(rk) txt(rk, ar(i + 1));
 var pt = q(".lb-pt", row);
 if(pt){
 pt.className = "lb-ms";
 pt.textContent = mastered;
 var u = document.createElement("i");
 u.textContent = "وثيقة";
 pt.appendChild(u);
 }
 row.setAttribute("title", "لاعب في دوريك — الاسم مستعار");
 });
 }
 function refresh(){ boardCopy(); rows(); paintCap(); }

 function boot(){
 wireNG();
 refresh();
 var list = q("#lbList");
 if(list && window.MutationObserver){
 new MutationObserver(function(){ refresh(); }).observe(list, { childList: true, subtree: true });
 }
 var tabs = q("#tahTabs");
 if(tabs) tabs.addEventListener("click", function(){ setTimeout(refresh, 80); });
 setInterval(paintCap, 15000);
 }

 if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
 else boot();

 window.MADINA_PLAN = { cap: capInfo, refresh: refresh, noGamify: ngOn };
})();


/* ===== طبقة تكييف مؤقتة — TODO: تتشال لما app1.js يتعدّل من أصله =====
   بتحوّل نداء class_leaderboard (اللي بيرجّع top/me) لنداء class_league
   (٣٠ لاعب بأسماء مستعارة)، وبتحوّل الردّ لشكل الصفوف اللي app1.js بيفهمه.
   دفاعية: أي خطأ أو شكل غير متوقع بيرجع للنداء القديم زي ما هو.
   التاريخ: ٢٤ ديسمبر ٢٠٢٦ */
(function(){
  "use strict";
  if (window.__planLeagueShim) return;
  window.__planLeagueShim = 1;
  var SB = "https://vocrgfaeemyacgmukkxp.supabase.co";
  var orig = window.fetch;
  if (typeof orig !== "function") return;

  window.fetch = function(input, init){
    var url = "";
    try{ url = (typeof input === "string") ? input : ((input && input.url) || ""); }catch(e){}
    if (url.indexOf("/rest/v1/rpc/class_leaderboard") < 0 || !init || String(init.method || "").toUpperCase() !== "POST"){
      return orig.apply(window, arguments);
    }
    var tok = "";
    try{ tok = (JSON.parse(init.body || "{}") || {}).p_token || ""; }catch(e){}
    if (!tok) return orig.apply(window, arguments);

    return orig.call(window, SB + "/rest/v1/rpc/class_league", {
      method: "POST",
      headers: init.headers || {"Content-Type": "application/json"},
      body: JSON.stringify({p_token: tok, p_size: 30})
    }).then(function(r){
      if (!r || !r.ok) throw new Error("league_http_" + (r && r.status));
      return r.json();
    }).then(function(d){
      if (!d || d.ok === false || !Array.isArray(d.top)) throw new Error("league_shape");
      var rows = d.top.map(function(x){
        return {name: x.alias, points: 0, level: 1, mastered: x.mastered, correct: x.correct};
      });
      if (d.me && d.me.alias){
        window.__planMe = String(d.me.alias);
        rows.forEach(function(x){ if (x.name === window.__planMe) x.me = true; });
      }
      return new Response(JSON.stringify({ok: true, league: "small", size: d.size || rows.length, rows: rows, me: d.me || null}), {
        status: 200, headers: {"Content-Type": "application/json"}
      });
    }).catch(function(){
      return orig.call(window, input, init);   /* fallback للنداء القديم */
    });
  };

  /* تمييز صفّي أنا بعد ما app1.js يرسم الصفوف */
  function markMe(){
    var me = window.__planMe;
    if (!me) return;
    var list = document.getElementById("lbList");
    if (!list) return;
    Array.prototype.forEach.call(list.querySelectorAll(".lbr"), function(row){
      var b = row.querySelector(".lb-nm b");
      if (b && b.textContent.trim() === me) row.classList.add("me");
    });
  }
  setInterval(markMe, 1200);
})();
