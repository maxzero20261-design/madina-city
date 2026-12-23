/* ============================================================
   brand.js — تخصيص اللعبة من إعدادات الإدارة
   بيقرا game_config_public (مفتاح brand) ويطبّق:
   اسم المدرسة في شاشة الدخول، الشعار في الشريط، الألوان،
   نص الترحيب، وتشغيل/إيقاف السوق والمزاد والتحدي.
   لو مفيش إعدادات أو الطلب فشل: مفيش أي تغيير — الشكل الحالي بالحرف.
   ============================================================ */
(function () {
  'use strict';
  var SUPA = 'https://vocrgfaeemyacgmukkxp.supabase.co';
  var ANON = 'sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl';
  var KEY = 'brand';

  function isHex(v) { return typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v.trim()); }
  function rgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function hex(c) {
    return '#' + c.map(function (n) {
      var s = Math.max(0, Math.min(255, Math.round(n))).toString(16);
      return s.length === 1 ? '0' + s : s;
    }).join('');
  }
  function mix(a, b, t) {
    var A = rgb(a), B = rgb(b);
    return hex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
  }

  function applyColors(primary, gold) {
    var root = document.documentElement.style;
    if (isHex(primary)) {
      var p = primary.trim();
      root.setProperty('--gold', p);
      root.setProperty('--gold-mid', mix(p, '#000000', 0.15));
      root.setProperty('--gold-deep', mix(p, '#000000', 0.35));
      root.setProperty('--gold-soft', mix(p, '#ffffff', 0.55));
      root.setProperty('--gold-pale', mix(p, '#ffffff', 0.78));
      root.setProperty('--grad-gold', 'linear-gradient(' + mix(p, '#ffffff', 0.22) + ',' + mix(p, '#000000', 0.12) + ')');
    }
    if (isHex(gold)) {
      var g = gold.trim();
      root.setProperty('--gold-bright', g);
      root.setProperty('--gold-vivid', g);
      root.setProperty('--sand-bright', mix(g, '#ffffff', 0.35));
    }
  }

  function addLogo(url) {
    if (!url || document.getElementById('brandLogo')) return;
    var av = document.getElementById('tbAv');
    if (!av || !av.parentNode) return;
    var img = document.createElement('img');
    img.id = 'brandLogo';
    img.src = url;
    img.alt = '';
    img.style.cssText = 'width:24px;height:24px;border-radius:7px;object-fit:cover;flex:0 0 auto;border:1px solid rgba(255,255,255,.18)';
    img.onerror = function () { img.remove(); };
    av.parentNode.insertBefore(img, av.nextSibling);
  }

  function setLoginName(name) {
    if (!name) return;
    var sheet = document.getElementById('loginSheet');
    if (!sheet || sheet.querySelector('.brand-school')) return;
    var title = sheet.querySelector('.doc-title');
    if (!title || !title.parentNode) return;
    var line = document.createElement('div');
    line.className = 'brand-school';
    line.textContent = name;
    line.style.cssText = 'font-weight:800;font-size:19px;text-align:center;margin:2px 0 10px;color:var(--gold-bright,#f2c53d)';
    title.parentNode.insertBefore(line, title);
    var t = document.getElementById('title');
    if (t) t.textContent = name + ' — النسخة اللي بتتلعب';
  }

  function showWelcome(text) {
    if (!text) return;
    try { if (sessionStorage.getItem('brand_welcome_seen') === '1') return; } catch (e) {}
    var app = document.getElementById('app');
    if (!app || document.getElementById('brandWelcome')) return;
    var bar = document.createElement('div');
    bar.id = 'brandWelcome';
    bar.textContent = text;
    bar.style.cssText = 'margin:8px 10px 0;padding:10px 12px;border-radius:12px;font-size:13px;font-weight:700;line-height:1.5;' +
      'background:linear-gradient(180deg,rgba(201,162,39,.18),rgba(201,162,39,.08));' +
      'border:1px solid rgba(201,162,39,.45);color:var(--parch,#f6e8c9);cursor:pointer';
    bar.title = 'اضغط للإخفاء';
    bar.onclick = function () {
      bar.remove();
      try { sessionStorage.setItem('brand_welcome_seen', '1'); } catch (e) {}
    };
    app.insertBefore(bar, app.firstChild);
  }

  function hideSection(cfg) {
    if (cfg.show_market === false) {
      var nm = document.getElementById('navMarket');
      if (nm) nm.style.display = 'none';
    }
    if (cfg.show_daily === false) {
      var nd = document.getElementById('navSeven');
      if (nd) nd.style.display = 'none';
    }
    if (cfg.show_auction === false) {
      var kill = function () {
        var tabs = document.getElementById('mkTabs');
        if (!tabs) return;
        Array.prototype.forEach.call(tabs.children, function (b) {
          if ((b.textContent || '').indexOf('المزاد') >= 0 && b.style.display !== 'none') {
            b.style.display = 'none';
            if (b.classList.contains('on') || b.getAttribute('aria-selected') === 'true') {
              var first = Array.prototype.find.call(tabs.children, function (x) { return x.style.display !== 'none'; });
              if (first) first.click();
            }
          }
        });
      };
      kill();
      try {
        new MutationObserver(kill).observe(document.body, { childList: true, subtree: true });
      } catch (e) {}
    }
    // لو الشاشة المفتوحة بقت مقفولة، رجّع للمدينة
    var cur = document.body.getAttribute('data-screen');
    if ((cur === 'market' && cfg.show_market === false) || (cur === 'tahaddi' && cfg.show_daily === false)) {
      var city = document.getElementById('navCity');
      if (city) city.click();
    }
  }

  function apply(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    applyColors(cfg.color_primary, cfg.color_gold);
    addLogo(cfg.logo_url);
    setLoginName(cfg.school_name);
    showWelcome(cfg.welcome_text);
    hideSection(cfg);
    try { document.documentElement.setAttribute('data-brand', '1'); } catch (e) {}
  }

  function boot() {
    try {
      fetch(SUPA + '/rest/v1/rpc/game_config_public', {
        method: 'POST',
        headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' },
        body: '{}'
      })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.sections || !j.sections[KEY]) return;
          apply(j.sections[KEY]);
        })
        .catch(function () { /* مفيش إعدادات — الشكل الحالي */ });
    } catch (e) { /* الشكل الحالي */ }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
