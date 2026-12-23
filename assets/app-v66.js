/* v66 — شاشة المدينة: شريط مهام أفقي تحت الشريط العلوي، إزالة شريط الوثيقة وصف المواد،
   وأزرار الزوم/الأرض الزراعية مربوطة بحدود الخريطة نفسها بدل آخر الشاشة.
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

  /* ٢) شيل شريط الوثيقة وصف المواد من الشاشة */
  var banner = document.querySelector('#app .top .tasks');
  if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
  var units = document.getElementById('unitsBar');
  if (units && units.parentNode) units.parentNode.removeChild(units);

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
    if (!el || typeof MISSIONS === 'undefined') return;
    var cur = null;
    try { cur = currentMission(); } catch (e) { cur = null; }
    el.innerHTML = '';
    MISSIONS.forEach(function (m) {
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
    });
    var now = el.querySelector('.tstrip.now');
    if (now && now.scrollIntoView) {
      try { now.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    }
  }
  if (typeof window.renderTasks === 'function') window.renderTasks = renderStrip;
  renderStrip();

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
  setTimeout(placeButtons, 60);
  setTimeout(placeButtons, 400);
})();
