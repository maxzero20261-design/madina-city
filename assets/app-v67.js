/* v66 — شاشة المدينة: شريط مهام أفقي تحت الشريط العلوي، وإخفاء شريط الوثيقة وصف المواد القديم،
   وأزرار الزوم/الأرض الزراعية على مسافة ثابتة من حدود الخريطة بدل آخر الشاشة.
   ملف مستقل عن app1.js عشان الرجوع يبقى بسطر واحد في madina-city.html. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  if (!app) return;

  /* ١) حاوية الشريط */
  var strip = document.getElementById('missionsStrip');
  if (!strip) {
    strip = document.createElement('div');
    strip.className = 'tasks-strip';
    strip.id = 'missionsStrip';
    strip.setAttribute('aria-label', 'مهامك');
    app.insertBefore(strip, app.firstChild);
  }

  /* ٢) إخفاء شريط الوثيقة وصف المواد (بيفضلوا في الـDOM عشان كود اللعبة ميكسرش) */
  /* الصفحة ممكن تكون من غير #tasks و#unitsBar؛ كود اللعبة بيكتب فيهم، فبنعملهم مخفيين
     عشان boot ما يقعش (ده كان بيخلي الخريطة تطلع فاضية). */
  var legacyBanner = document.querySelector('#app .top .tasks');
  if (!legacyBanner) {
    var topRow = app.querySelector('.top');
    if (topRow) {
      legacyBanner = document.createElement('div');
      legacyBanner.className = 'tasks';
      legacyBanner.id = 'tasks';
      topRow.appendChild(legacyBanner);
    }
  }
  var legacyUnits = document.getElementById('unitsBar');
  if (!legacyUnits) {
    legacyUnits = document.createElement('div');
    legacyUnits.className = 'units';
    legacyUnits.id = 'unitsBar';
    app.appendChild(legacyUnits);
  }
  function hide(el) {
    if (!el) return;
    el.style.display = 'none';
    el.setAttribute('aria-hidden', 'true');
  }
  hide(legacyBanner);
  hide(legacyUnits);

  /* ٣) رسم المهام في الشريط */
  function navIcoFor(go) {
    try {
      var map = { city: 'city', map: 'tahaddi', market: 'market', curriculum: 'curriculum', bag: 'bag' };
      var b = document.querySelector('.navbar .nav[data-screen="' + (map[go] || 'city') + '"]');
      var im = b && b.querySelector('.nico');
      return im ? im.outerHTML : '';
    } catch (e) { return ''; }
  }
  function renderStrip() {
    var el = document.getElementById('missionsStrip');
    if (!el) return;
    var list = null;
    try { list = MISSIONS; } catch (e) { list = null; }
    if (!list || !list.length) return;
    var cur = null;
    try { cur = currentMission(); } catch (e) { cur = null; }
    el.innerHTML = '';
    for (var i = 0; i < list.length; i++) {
      (function (m) {
        var done = false;
        try { done = !!m.done(); } catch (e) { done = false; }
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'tstrip' + (done ? ' done' : '') + (m === cur ? ' now' : '');
        var ic = document.createElement('span');
        ic.className = 'tstrip-ico';
        ic.innerHTML = navIcoFor(m.go);
        card.appendChild(ic);
        var body = document.createElement('span');
        body.className = 'tstrip-body';
        var nm = document.createElement('span');
        nm.className = 'tstrip-name';
        nm.textContent = m.t || '';
        body.appendChild(nm);
        var sub = document.createElement('span');
        sub.className = 'tstrip-sub';
        sub.textContent = done ? 'خلصت' : (m === cur ? 'المهمة الحالية' : 'بعد كده');
        body.appendChild(sub);
        card.appendChild(body);
        if (done) {
          var x = document.createElement('span');
          x.className = 'tstrip-xp';
          x.textContent = '✓';
          card.appendChild(x);
        }
        card.onclick = function () {
          if (done) return;
          if (m.go === 'map') openTahaddi('map');
          else if (m.go === 'market') showScreen('market');
          else if (m.go === 'curriculum') showScreen('curriculum');
          else if (m.go === 'bag') showScreen('bag');
          else if (!isStamped('u1-l1-c1')) openDocument(DOCBY['u1-l1-c1']);
        };
        el.appendChild(card);
      })(list[i]);
    }
    var now = el.querySelector('.tstrip.now');
    if (now && now.scrollIntoView) {
      try { now.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    }
  }
  renderStrip();
  /* كل مرة اللعبة ترسم شريط الوثيقة القديم، نحدّث شريطنا */
  if (legacyBanner && window.MutationObserver) {
    try {
      new MutationObserver(function () { renderStrip(); })
        .observe(legacyBanner, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }

  /* ٤) أزرار الخريطة على مسافة ثابتة من حدود الخريطة */
  var zbW = 0, zbH = 0, fbW = 0, fbH = 0;
  function placeButtons() {
    try {
      if (typeof ox === 'undefined' || typeof scale === 'undefined') return;
      var n = gridSize();
      var L = iso(0, n), R = iso(n, 0), B = iso(n, n);
      var left = ox + L[0] * scale, right = ox + R[0] * scale, bottom = oy + B[1] * scale;
      var zb = document.querySelector('#app .zoombar');
      if (zb) {
        if (!zbW) { zbW = zb.offsetWidth || 32; zbH = zb.offsetHeight || 69; }
        var x = Math.round(left + 10), y = Math.round(bottom - zbH - 10);
        x = Math.max(4, Math.min(cw - zbW - 4, x));
        y = Math.max(4, Math.min(ch - zbH - 4, y));
        zb.style.left = x + 'px';
        zb.style.top = y + 'px';
        zb.style.bottom = 'auto';
      }
      var fb = document.querySelector('#app .farmbtn');
      if (fb) {
        if (!fbW) { fbW = fb.offsetWidth || 65; fbH = fb.offsetHeight || 42; }
        var fx = Math.round(right - fbW - 10), fy = Math.round(bottom - fbH - 10);
        fx = Math.max(4, Math.min(cw - fbW - 4, fx));
        fy = Math.max(4, Math.min(ch - fbH - 4, fy));
        fb.style.left = fx + 'px';
        fb.style.top = fy + 'px';
        fb.style.right = 'auto';
        fb.style.bottom = 'auto';
      }
    } catch (e) {}
  }
  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    var run = function () { queued = false; placeButtons(); };
    if (window.requestAnimationFrame) requestAnimationFrame(run); else setTimeout(run, 16);
  }
  /* أي تكبير/تصغير أو سحب أو لمس للخريطة يعيد التموضع */
  var canvas = document.getElementById('scene');
  if (canvas) {
    ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'touchmove'].forEach(function (t) {
      try { canvas.addEventListener(t, schedule, { passive: true }); } catch (e) { canvas.addEventListener(t, schedule, false); }
    });
  }
  ['zin', 'zout'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', function () { placeButtons(); setTimeout(placeButtons, 80); });
  });
  if (typeof window.layout === 'function') {
    var origLayout = window.layout;
    window.layout = function () { origLayout(); placeButtons(); };
  }
  if (window.ResizeObserver) {
    try {
      new ResizeObserver(function () { zbW = 0; zbH = 0; fbW = 0; fbH = 0; placeButtons(); })
        .observe(document.getElementById('stage'));
    } catch (e) {}
  }

  /* ٦) أيقونة المادة في هيدر المادة (.curhero) — ٢٤px على شمال الاسم */
  function paintHeroIcon() {
    try {
      var hero = document.querySelector('#currScroll .curhero');
      if (!hero || hero.querySelector('.curhero-ico')) return;
      var h = hero.querySelector('.h');
      var b = h && h.querySelector('b');
      if (!h || !b) return;
      var name = (b.textContent || '').trim(), id = null;
      try {
        for (var i = 0; i < CUR_TABS.length; i++) {
          if ((CUR_TABS[i].name || '').trim() === name) { id = CUR_TABS[i].id; break; }
        }
      } catch (e) {}
      if (!id) { try { id = curTab; } catch (e) { return; } }
      if (typeof subjIco !== 'function') return;
      var wrap = document.createElement('span');
      wrap.className = 'curhero-ico';
      wrap.style.cssText = 'display:inline-block;vertical-align:middle;margin-right:6px;line-height:0';
      wrap.innerHTML = subjIco(id);
      if (!wrap.firstChild) return;
      h.appendChild(wrap);
    } catch (e) {}
  }
  var currScroll = document.getElementById('currScroll');
  if (currScroll && window.MutationObserver) {
    try { new MutationObserver(paintHeroIcon).observe(currScroll, { childList: true, subtree: true }); } catch (e) {}
  }
  paintHeroIcon();

  /* ٥) بعد ما اللعبة تجهّز أبعاد الرسم (syncArt) نعيد حساب المقاس — وإلا الخريطة تتقيس على الافتراضي وتطلع مكبّرة */
  function relayout() {
    try {
      if (typeof resize === 'function') resize();
      if (typeof applySize === 'function' && cw > 1 && ch > 1) applySize(cw, ch, dpr || 1);
    } catch (e) {}
    placeButtons();
    renderStrip();
  }
  if (window.requestAnimationFrame) {
    requestAnimationFrame(function () { requestAnimationFrame(relayout); });
  }
  setTimeout(relayout, 60);
  setTimeout(relayout, 400);
  setTimeout(relayout, 1500);
})();
