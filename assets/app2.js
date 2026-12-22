
/* ===== v22 — طبقة الأماكن على الخريطة + تفصيل الجغرافيا للطالب ===== */
/* كل النصوص هنا جغرافيا تعليمية مكتوبة لصفحة التفصيل. بيانات اللعبة (البونص، العائلة، الوثائق) بتتقري من gameContent زي ما هي. */

var V22_CITY_GEO = {
  cairo: {
    where: 'القاهرة على نهر النيل عند أول الدلتا، بين الصحرا الشرقية والصحرا الغربية. النيل هو شريان البلد: الشرب والزرع والسفر كله عليه.',
    teach: 'المدينة اللي على نهر بتكبر أسرع من اللي بعيد عنه، لأن المية والسفر والتجارة بيعدّوا من عندها.'
  },
  damascus: {
    where: 'دمشق في سهل الغوطة، وجبل قاسيون في شمالها، والمية بتيجيها من نهر بردى اللي بينزل من الجبل.',
    teach: 'المية اللي بتيجي من الجبل بتخلّي السهل اللي ورا المدينة أرض زرع، مش صحرا.'
  },
  baghdad: {
    where: 'بغداد على نهر دجلة في وسط العراق، في السهل اللي بين دجلة والفرات (ما بين النهرين).',
    teach: 'الأرض بين نهرين أرض رسوبية: النهر بيجيب الطمي ويرسّبه، فتبقى أخصب أرض حوالين المدينة.'
  },
  isfahan: {
    where: 'أصفهان في وسط هضبة إيران، على نهر زايندة، وارتفاعها حوالي ١٥٠٠ متر فوق سطح البحر.',
    teach: 'المدن اللي على ارتفاع عالي بتبقى أبرد في الشتا، والمطر فيها أقل من السواحل.'
  },
  bukhara: {
    where: 'بخارى واحة في سهل ما وراء النهر في وسط آسيا، على نهر زرافشان، وعلى طريق الحرير.',
    teach: 'الواحة معناها مية في وسط أرض جافة، وعشان كده قامت عليها مدن التجارة والقوافل.'
  },
  samarkand: {
    where: 'سمرقند في وادي نهر زرافشان، أرض خضرا وسط سهول وسط آسيا الجافة.',
    teach: 'الوادي الخصب بيجمّع الناس، والسوق بيجمّع التجار، فالمدينة بتكبر في نص الوادي.'
  },
  kairouan: {
    where: 'القيروان في سهل تونس الداخلي، بعيدة عن البحر، ومحاطة بسباسب (أرض مستوية جافة).',
    teach: 'المدينة اللي جوّه البلد بعيد عن البحر بتتأمّن أسهل، بس التجارة بتوصلها أبطأ من مدن الساحل.'
  },
  fez: {
    where: 'فاس في شمال المغرب عند سفح جبال الأطلس، على وادي فاس.',
    teach: 'المدينة تحت الجبل بتاخد ميّة الوادي، والجبل نفسه بيحميها من ناحية.'
  },
  cordoba: {
    where: 'قرطبة في الأندلس على نهر الوادي الكبير، عند سفح جبال سييرا مورينا.',
    teach: 'النهر الكبير بيخلّي المدينة مينا داخلي، فالسفن توصلها وهي بعيدة عن البحر.'
  }
};

var V22_DIST = [
  { id: 'd-cairo-scholars',   dx: -23, dy: 1,
    where: 'جنب النيل، حوالين الجامع والكتّاب.',
    geo: 'الحي على النيل وجواه الجامع والكتّاب، فالعلم والورق قريبين من الإيد.' },
  { id: 'd-fez-craft',        dx: 19, dy: -3,
    where: 'في نص المدينة القديمة، حيث الورش والدباغة.',
    geo: 'الصنعة محتاجة ميّة كتير، وفاس قايمة على وادي فيه ميّة.' },
  { id: 'd-kairouan-market',  dx: -20, dy: 3,
    where: 'في نص المدينة، على خط القوافل.',
    geo: 'القيروان في نص الطريق بين المشرق والمغرب، عشان كده بقت سوق قوافل.' },
  { id: 'd-baghdad-gardens',  dx: -20, dy: 6,
    where: 'على ضفة دجلة، حوالين البساتين والنخل.',
    geo: 'الأرض الرسوبية جنب دجلة أخصب أرض في العراق، عشان كده البساتين قامت هناك.' },
  { id: 'd-damascus-guard',   dx: 18, dy: 7,
    where: 'على طرف المدينة ناحية السهل، جنب السور.',
    geo: 'دمشق محمية بالجبل من الغرب، فالحرس بيراقب الطريق اللي جاي من السهل.' },
  { id: 'd-samarkand-well',   dx: -21, dy: 5,
    where: 'على مدخل المدينة، عند القناة والسقاية.',
    geo: 'مية سمرقند بتيجي من نهر زرافشان بقنوات، لأن الأرض حوالين المدينة جافة.' }
];

var geoOn = true;

function v22Chips(){
  return (typeof CONTENT !== 'undefined' && CONTENT) ? CONTENT : {};
}
function v22Cities(){
  var c = v22Chips();
  return (c.cities || []);
}
function v22Districts(){
  var c = v22Chips();
  var d = c.districts;
  return (d && d.districts) ? d.districts : [];
}
function v22FamName(fid){
  var c = v22Chips(), list = c.cardFamilies || [];
  for(var i = 0; i < list.length; i++){ if(list[i].id === fid) return list[i].name; }
  return fid;
}
function v22City(id){
  var list = v22Cities();
  for(var i = 0; i < list.length; i++){ if(list[i].id === id) return list[i]; }
  return null;
}
function v22Route(city){
  var out = [], cur = city, guard = 0;
  while(cur && guard++ < 12){
    out.unshift(cur.name);
    cur = cur.parent ? v22City(cur.parent) : null;
  }
  return out;
}

function geoBuild(){
  var inner = document.getElementById('mapInner');
  if(!inner) return;
  var old = document.getElementById('geoLayer');
  if(old && old.parentNode) old.parentNode.removeChild(old);
  var layer = document.createElement('div');
  layer.id = 'geoLayer';
  if(!geoOn) layer.className = 'off';
  var live = (typeof eraCities === 'function') ? eraCities().map(function(c){ return c.id; }) : null;
  var dd = v22Districts();
  V22_DIST.forEach(function(d){
    var data = null;
    for(var i = 0; i < dd.length; i++){ if(dd[i].id === d.id) data = dd[i]; }
    if(!data) return;
    var city = v22City(data.city);
    if(!city) return;
    if(live && live.length && live.indexOf(city.id) < 0) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'gpin';
    b.setAttribute('aria-label', data.name + ' — ' + city.name);
    b.style.left = (city.x + d.dx) + '%';
    b.style.top = (city.y + d.dy) + '%';
    var dot = document.createElement('span'); dot.className = 'gdot';
    var lb = document.createElement('span'); lb.className = 'glbl'; lb.textContent = data.name;
    b.appendChild(dot); b.appendChild(lb);
    b.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    b.addEventListener('click', function(e){ e.stopPropagation(); geoOpen('district', data.id); });
    layer.appendChild(b);
  });
  inner.appendChild(layer);
  if(!geoOn) layer.classList.add('off');
}

function geoSection(k, v){
  var d = document.createElement('div'); d.className = 'gsec';
  var a = document.createElement('div'); a.className = 'gk'; a.textContent = k;
  var b = document.createElement('div'); b.className = 'gv';
  if(v && v.nodeType === 1) b.appendChild(v); else b.textContent = v;
  d.appendChild(a); d.appendChild(b);
  return d;
}

function geoRouteEl(names, curName){
  var w = document.createElement('div'); w.className = 'groute';
  names.forEach(function(n, i){
    if(i){ var a = document.createElement('span'); a.className = 'garrow'; a.textContent = '←'; w.appendChild(a); }
    var s = document.createElement('span'); s.className = 'gr' + (n === curName ? ' now' : ''); s.textContent = n;
    w.appendChild(s);
  });
  return w;
}

function geoOpen(kind, id){
  var body = document.getElementById('geoBody');
  var kEl = document.getElementById('geoKind'), wEl = document.getElementById('geoWhere'), tEl = document.getElementById('geoTitle');
  if(!body || !tEl) return;
  body.innerHTML = '';
  var city = null, dist = null;
  if(kind === 'district'){
    for(var i = 0; i < V22_DIST.length; i++){ if(V22_DIST[i].id === id) dist = V22_DIST[i]; }
    if(!dist) return;
    var dd = v22Districts();
    var data = null;
    for(var j = 0; j < dd.length; j++){ if(dd[j].id === id) data = dd[j]; }
    if(!data) return;
    city = v22City(data.city);
    kEl.textContent = 'حي';
    wEl.textContent = city ? ('جوه ' + city.name) : 'الخريطة';
    tEl.textContent = data.name;
    body.appendChild(geoSection('فين', city ? ('جوه ' + city.name + ' — ' + dist.where) : dist.where));
    body.appendChild(geoSection('اللي جواه', 'عيلة ' + v22FamName(data.familyId) + ' · ' + data.bonus));
    if(city) body.appendChild(geoSection('الطريق من المدينة الأم', geoRouteEl(v22Route(city), city.name)));
    body.appendChild(geoSection('جغرافيا للطالب', dist.geo));
  } else {
    city = v22City(id);
    if(!city) return;
    var g = V22_CITY_GEO[city.id] || null;
    kEl.textContent = 'مدينة';
    wEl.textContent = city.tag || 'الخريطة';
    tEl.textContent = city.name;
    if(g) body.appendChild(geoSection('فين', g.where));
    body.appendChild(geoSection('جواه', 'وثائق مطلوبة: ' + ar(city.docsNeeded) + ' · ' + (city.note || city.tag || '')));
    body.appendChild(geoSection('الطريق من المدينة الأم', geoRouteEl(v22Route(city), city.name)));
    if(g) body.appendChild(geoSection('جغرافيا للطالب', g.teach));
    var dcity = null;
    var dlist = v22Districts();
    for(var k = 0; k < dlist.length; k++){ if(dlist[k].city === city.id) dcity = dlist[k]; }
    if(dcity) body.appendChild(geoSection('الحي اللي جواه', dcity.name + ' · ' + dcity.bonus));
  }
  var sh = document.getElementById('geoSheet');
  if(sh) sh.classList.add('on');
}

/* دائرة الأفاتار في الشريط العلوي */
function v22Avatar(){
  var cv = document.getElementById('tbAvCv');
  if(!cv) return;
  var g = cv.getContext('2d');
  g.clearRect(0, 0, 32, 32);
  g.imageSmoothingEnabled = false;
  g.fillStyle = '#1a1209'; g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#241a0d'; g.fillRect(0, 24, 32, 8);
  g.fillStyle = '#8a6a24'; g.fillRect(4, 25, 24, 7);
  g.fillStyle = '#9c7d2e'; g.fillRect(5, 24, 22, 7);
  g.fillStyle = '#b3903a'; g.fillRect(11, 24, 10, 7);
  g.fillStyle = '#a06b42'; g.fillRect(13, 20, 6, 5);
  g.fillStyle = '#cf9464'; g.fillRect(10, 9, 12, 12);
  g.fillStyle = '#b67a4c'; g.fillRect(10, 9, 12, 1);
  g.fillStyle = '#c08457'; g.fillRect(9, 11, 1, 8);
  g.fillStyle = '#2a1c10'; g.fillRect(9, 4, 14, 6);
  g.fillStyle = '#3a2715'; g.fillRect(10, 4, 12, 2);
  g.fillStyle = '#241708'; g.fillRect(13, 14, 2, 2); g.fillRect(18, 14, 2, 2);
  g.fillStyle = '#a06b42'; g.fillRect(15, 18, 2, 1);
  g.fillStyle = '#2a1c10'; g.fillRect(14, 20, 4, 1);
}

function v22TopPad(){
  var tb = document.getElementById('topbar');
  if(!tb) return;
  var h = Math.round(tb.getBoundingClientRect().height);
  if(h > 0) document.documentElement.style.setProperty('--v22tb', h + 'px');
}

(function(){
  var av = document.getElementById('tbAv');
  if(av){
    av.onclick = function(){
      if(typeof menuOpen === 'function'){
        var m = document.getElementById('menuSheet');
        if(m && m.classList.contains('on')) menuClose(); else menuOpen();
      }
    };
  }
  v22Avatar();
  v22TopPad();
  setTimeout(v22TopPad, 60);
  setTimeout(v22TopPad, 400);
  window.addEventListener('resize', v22TopPad);
  window.addEventListener('orientationchange', function(){ setTimeout(v22TopPad, 120); });

  var gb = document.getElementById('geoBtn');
  if(gb){
    gb.textContent = 'أماكن';
    gb.onclick = function(e){
      e.stopPropagation();
      geoOn = !geoOn;
      var layer = document.getElementById('geoLayer');
      if(layer) layer.classList.toggle('off', !geoOn);
      gb.style.opacity = geoOn ? '1' : '.55';
      try{ toast(geoOn ? 'الأماكن ظاهرة على الخريطة' : 'الأماكن اتخفت'); }catch(err){}
    };
  }
  var gc = document.getElementById('geoClose');
  if(gc) gc.onclick = function(){ document.getElementById('geoSheet').classList.remove('on'); };
  var gs = document.getElementById('geoSheet');
  if(gs) gs.addEventListener('click', function(e){ if(e.target.id === 'geoSheet') gs.classList.remove('on'); });

  geoBuild();
})();



/* ===== v23 — وحوش الأفعال الستة (مواصفة ١ · ٢٢ ديسمبر ٢٠٢٦) ===== */
/* القاعدة: التمكّن من الفهم بس (عادي · الشك ×١.٥ · الكذب المكتوب). الاستعجال والضجيج والكِبر والحسد بيروحوا تقرير الانتباه والنفس. */

var ACT = null;
var ACT_LAST = 0;

function aEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }
function aHash32(str){
  var h = 2166136261;
  for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0);
}
function aMonsters(){
  var m = (typeof CONTENT !== 'undefined' && CONTENT && CONTENT.monsters) ? CONTENT.monsters : null;
  return { settings: (m && m.settings) || {}, actions: (m && m.actions) || [] };
}
function aStore(){
  if(!S) return { battles:{}, timings:{}, metrics:{focus:{},attention:{}}, best:{} };
  S.battles = S.battles || {};
  S.timings = S.timings || {};
  S.metrics = S.metrics || {};
  S.metrics.focus = S.metrics.focus || { answered:0, correct:0, rushedRight:0, rushedWrong:0, waited:0, lieAutoRight:0, lieAutoWrong:0, prideRight:0, prideWrong:0, envyRight:0, envyWrong:0 };
  S.metrics.attention = S.metrics.attention || { noiseRight:0, noiseWrong:0, hideRight:0, hideWrong:0 };
  S.best = S.best || {};
  return S;
}
function aBump(group, key){
  var st = aStore(); if(!st.metrics[group]) return;
  st.metrics[group][key] = (st.metrics[group][key] || 0) + 1;
}
function aGold(n){
  if(!S || !S.res) return;
  S.res.gold = (S.res.gold || 0) + n;
  try{ renderTop(); }catch(e){}
}
function aFocus(n){
  if(!S || !S.res) return;
  S.res.health = Math.max(0, Math.round(S.res.health + n));
  try{ renderTop(); }catch(e){}
}

/* ---------- اختيار الوثيقة الحالية ---------- */
function aCurDoc(){
  if(typeof DOC !== 'undefined' && DOC && DOC.questions) return DOC;
  var bad = (S && S.mistakes) || {}, best = null, bestN = -1, count = {};
  Object.keys(bad).forEach(function(k){
    var d = bad[k] && bad[k].doc; if(!d) return;
    count[d] = (count[d] || 0) + 1;
    if(count[d] > bestN){ bestN = count[d]; best = d; }
  });
  if(best && typeof DOCBY !== 'undefined' && DOCBY[best]) return DOCBY[best];
  var docs = (typeof DOCS !== 'undefined' && DOCS) || [];
  for(var i = 0; i < docs.length; i++){ if(docs[i] && docs[i].questions && docs[i].questions.length) return docs[i]; }
  return null;
}

/* ---------- قوة كل فعل من بيانات الجهاز (مواصفة §٣) ---------- */
function aPower(actionId, doc){
  var st = aStore();
  if(!doc) return 0;
  var bad = S.mistakes || {};
  var mine = Object.keys(bad).filter(function(k){ return bad[k] && bad[k].doc === doc.id; }).map(function(k){ return bad[k]; });
  var counts = {};
  mine.forEach(function(r){ counts[r.i] = (counts[r.i] || 0) + 1; });
  var rep = Object.keys(counts).filter(function(i){ return counts[i] >= 2; }).length;
  var t = st.timings[doc.id] || null;
  var avg = t && t.samples ? (t.totalMs / t.samples) : 0;
  var allT = Object.keys(st.timings).map(function(k){ return st.timings[k]; }).filter(function(x){ return x && x.samples; });
  var med = 0;
  if(allT.length){
    var avgs = allT.map(function(x){ return x.totalMs / x.samples; }).sort(function(a, b){ return a - b; });
    med = avgs[Math.floor(avgs.length / 2)];
  }
  switch(actionId){
    case 'mon-kizb': return rep >= 1 ? Math.max(2, rep) : 0;
    case 'mon-shakk': {
      var dbl = mine.filter(function(r){ return counts[r.i] >= 2; }).length;
      return rep >= 2 ? 2 + (rep - 2) : 0;
    }
    case 'mon-isti3jal': {
      var fast = st.metrics.focus.rushedWrong || 0;
      if(fast >= 3) return Math.min(fast, 6);
      if(avg && med && avg < med * 0.5) return Math.max(2, Math.round(med / Math.max(1, avg)));
      return 0;
    }
    case 'mon-ghafla': {
      var sw = (st.metrics.attention.fastSwitches || 0);
      if(sw >= 3) return Math.min(2 + sw, 8);
      if(avg && med && avg < med * 0.5) return 2;
      return 0;
    }
    case 'mon-kibr': {
      var sk = (st.metrics.focus.skipped || 0);
      return (sk >= 2 && mine.length >= 1) ? Math.min(sk, 6) : 0;
    }
    case 'mon-hasad': {
      var reps = (st.battles['mon-hasad'] && st.battles['mon-hasad'].met) || 0;
      var cmp = (st.metrics.focus.envySeen || 0);
      if(!st.best[doc.id]) return 0;
      if(cmp >= 2 || reps >= 2) return 2 + Math.max(cmp, reps) - 2;
      return 0;
    }
  }
  return 0;
}

function aMonLv(a){
  if(a && typeof a._lvl === 'number' && a._lvl > 0) return a._lvl;
  return null;
}

/* ---------- شاشة تحدي الوحوش ---------- */
window.renderBeasts = function(){
  var box = document.getElementById('bzList'); if(!box) return;
  var doc = aCurDoc();
  var data = aMonsters();
  var title = document.getElementById('bzTitle'), body = document.getElementById('bzBody'), tag = document.getElementById('bzTag'), note = document.getElementById('bzNote');
  if(!doc){
    if(title) title.textContent = 'تحدي الوحوش';
    if(body) body.textContent = 'افتح وثيقة الأول، والوحش بيتبني من اللي غلطت فيه.';
    box.innerHTML = '';
    if(tag) tag.textContent = 'مستني';
    if(note) note.textContent = '';
    return;
  }
  var rows = [];
  data.actions.forEach(function(a){
    var p = aPower(a.id, doc);
    if(p > 0) rows.push({ a: a, p: p });
  });
  rows.sort(function(x, y){
    var lx = aMonLv(x.a), ly = aMonLv(y.a);
    if(lx === null && ly === null) return 0;
    if(lx === null) return 1;
    if(ly === null) return -1;
    return lx - ly;
  });
  if(title) title.textContent = 'تحدي الوحوش';
  if(body) body.textContent = 'الوثيقة: ' + doc.title + ' — كل فعل بيغيّر شكل السؤال، مش بيزوّد صورة.';
  if(tag) tag.textContent = rows.length ? (rows.length + ' جاهز') : 'مفيش';
  box.innerHTML = rows.map(function(r){
    var qn = Math.min(r.p, (doc.questions || []).length);
    return '<button class="edrow" data-act="' + aEsc(r.a.id) + '">' +
      '<span class="en">' + (aMonLv(r.a) === null ? 'وحش مستوى ؟' : 'وحش مستوى ' + ar(aMonLv(r.a))) + '</span>' +
      '<span class="et">' + aEsc(r.a.blurb) + ' · ' + ar(qn) + ' أسئلة</span></button>';
  }).join('') || '<div class="ednote">لسه مفيش فعل اتفتح على الوثيقة دي. غلط في نفس السؤال مرتين، أو استعجل، وساعتها الوحش بيظهر.</div>';
  Array.prototype.forEach.call(box.querySelectorAll('[data-act]'), function(b){
    b.onclick = function(){
      var a = data.actions.filter(function(x){ return x.id === b.getAttribute('data-act'); })[0];
      if(a) actStart(a, doc);
    };
  });
  if(note){
    note.textContent = 'التمكّن بيتحسب من الفهم بس. أي حاجة تانية بتتحسب لوحدها في تقرير الانتباه.';
  }
};

/* ---------- أدوات الميكانيكيات ---------- */
function aWrongIdx(q){
  var out = [];
  (q.a || []).forEach(function(o, i){ if(i !== q.c) out.push(i); });
  return out;
}
function aLieIdx(q){
  var w = aWrongIdx(q); if(!w.length) return -1;
  return w[aHash32(String(q.q)) % w.length];
}
function aLev(a, b){
  a = String(a); b = String(b);
  var m = a.length, n = b.length;
  if(!m || !n) return Math.max(m, n);
  var prev = [], cur = [], i, j;
  for(j = 0; j <= n; j++) prev[j] = j;
  for(i = 1; i <= m; i++){
    cur[0] = i;
    for(j = 1; j <= n; j++){
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    for(j = 0; j <= n; j++) prev[j] = cur[j];
  }
  return prev[n];
}
function aSim(a, b){
  var L = Math.max(String(a).length, String(b).length) || 1;
  return 1 - (aLev(a, b) / L);
}
function aNearForms(q, doc){
  var right = String((q.a || [])[q.c] || '').trim();
  var forms = [];
  function ok(f){
    f = String(f || '').trim();
    if(!f || f === right) return false;
    if((q.a || []).indexOf(f) >= 0) return false;
    if(forms.indexOf(f) >= 0) return false;
    if(aSim(f, right) > 0.85) return false;
    var r = f.length / (right.length || 1);
    if(r < 0.5 || r > 2.0) return false;
    return true;
  }
  var words = right.split(/\s+/).filter(Boolean);
  var nums = right.match(/\d+/);
  if(nums){
    var n = parseInt(nums[0], 10);
    var nv = n >= 100 ? n * 10 : n + 1;
    var f1 = right.replace(nums[0], String(nv));
    if(ok(f1)) forms.push(f1);
  }
  if(words.length >= 2){
    var last = words[words.length - 1];
    (q.a || []).forEach(function(o, i){
      if(i === q.c) return;
      var w2 = String(o).trim().split(/\s+/).filter(Boolean);
      if(w2.length !== words.length) return;
      var alt = w2[w2.length - 1];
      if(!alt || alt === last) return;
      var f = words.slice(0, -1).concat(alt).join(' ');
      if(ok(f)) forms.push(f);
    });
  }
  if(words.length >= 3 && forms.length < 2){
    ['دائمًا', 'في الغالب', 'أحيانًا'].forEach(function(t){
      if(forms.length >= 3) return;
      var f = right + ' ' + t;
      if(ok(f)) forms.push(f);
    });
  }
  return forms.slice(0, 3);
}
function aNoiseLine(doc, q){
  if(q.noise) return q.noise;
  var body = String((doc && (doc.body || doc.text)) || '');
  var sents = body.split(/[.!؟\n]+/).map(function(x){ return x.replace(/^[\s،,؛;:.\-]+/, '').replace(/[\s،,؛;:.\-]+$/, '').trim(); }).filter(function(x){ return x.length > 18; });
  if(!sents.length) return '';
  var mine = (String(q.q) + ' ' + (q.a || []).join(' ') + ' ' + String(q.why || '')).split(/\s+/);
  var best = '', bestScore = 1e9;
  sents.forEach(function(s){
    var w = s.split(/\s+/), hit = 0;
    w.forEach(function(x){ if(mine.indexOf(x) >= 0) hit++; });
    var score = w.length ? hit / w.length : 1;
    if(score < bestScore){ bestScore = score; best = s; }
  });
  return best;
}

/* ---------- شيت المعركة ---------- */
function aSheet(){
  var sh = document.getElementById('actSheet');
  if(sh) return sh;
  sh = document.createElement('div');
  sh.className = 'sheet'; sh.id = 'actSheet';
  sh.innerHTML = '<div class="box">' +
    '<div class="doc-head"><span class="doc-kind" id="actKind">فعل</span><span class="doc-lesson" id="actFrom"></span></div>' +
    '<div class="doc-title" id="actName">—</div>' +
    '<div class="btbars"><div class="btbar"><i id="actHp" style="width:100%"></i></div><div class="btbar php"><i id="actPhp" style="width:100%"></i></div></div>' +
    '<div class="actrow"><span>التركيز</span><b id="actHpV">١٠٠٪</b></div>' +
    '<div class="actrow"><span>قوة الفعل</span><b id="actPhpV">—</b></div>' +
    '<div id="actExtra"></div>' +
    '<div class="btq" id="actQ">—</div>' +
    '<div id="actOpts"></div>' +
    '<div class="feedback" id="actFb"></div>' +
    '<button class="btn ghost block" id="actClose" style="margin-top:8px">انسحاب</button>' +
  '</div>';
  document.body.appendChild(sh);
  sh.addEventListener('click', function(e){ if(e.target.id === 'actSheet') actEnd(true); });
  return sh;
}

function actStart(action, doc){
  aSheet();
  var qs = (doc.questions || []).map(function(q, i){ return { q: q, i: i }; });
  if(!qs.length){ toast('الوثيقة دي مفيش فيها أسئلة'); return; }
  var power = Math.max(1, Math.min(aPower(action.id, doc) || 2, qs.length));
  ACT = { a: action, doc: doc, qs: qs.slice(0, power), i: 0, hp: power, max: power, php: 100,
          right: 0, wrong: 0, mode: action.mode, t0: Date.now(), rushLeft: 0, used: {}, help: false, order: null };
  var st = aStore();
  st.battles[action.id] = st.battles[action.id] || { met:0, won:0, lost:0, lastAt:null };
  st.battles[action.id].met++;
  st.battles[action.id].lastAt = new Date().toISOString();
  if(action.id === 'mon-hasad') aBump('focus', 'envySeen');
  document.getElementById('actKind').textContent = 'معركة';
  document.getElementById('actFrom').textContent = doc.title;
  var _lv = aMonLv(action);
  document.getElementById('actName').textContent = (_lv === null ? 'وحش مستوى ؟' : 'وحش مستوى ' + ar(_lv));
  show('#actSheet');
  actRender();
}

function actRender(){
  if(!ACT) return;
  var q = ACT.qs[ACT.i].q;
  var extra = document.getElementById('actExtra');
  var box = document.getElementById('actOpts');
  var fb = document.getElementById('actFb');
  fb.className = 'feedback hidden'; fb.innerHTML = '';
  document.getElementById('actHp').style.width = Math.max(0, (ACT.hp / ACT.max) * 100) + '%';
  document.getElementById('actPhp').style.width = Math.max(0, ACT.php) + '%';
  document.getElementById('actHpV').textContent = ar(Math.round(S.res.health)) + '٪';
  document.getElementById('actPhpV').textContent = ar(ACT.hp) + ' من ' + ar(ACT.max);
  document.getElementById('actQ').innerHTML = aEsc(q.q);
  extra.innerHTML = '';
  box.innerHTML = '';
  ACT.help = false;
  ACT.t0 = Date.now();

  var opts = (q.a || []).map(function(t, i){ return { t: t, i: i }; });
  var rightIdx = q.c;

  /* الكذب */
  if(ACT.mode === 'lie'){
    var li = aLieIdx(q);
    if(li >= 0){
      var line = document.createElement('div');
      line.className = 'actline lie';
      line.textContent = '«كل اللي قبلك بيقولوا إن الإجابة ' + (q.a[li] || '') + '»';
      extra.appendChild(line);
      ACT.lieIdx = li;
    }
  }

  /* الشك */
  if(ACT.mode === 'doubt'){
    var forms = aNearForms(q, ACT.doc);
    if(forms.length >= 2){
      var all = forms.map(function(f){ return { t: f, i: -1 }; });
      all.splice(aHash32(String(q.q) + 'pos') % (all.length + 1), 0, { t: q.a[q.c], i: q.c });
      opts = all;
      rightIdx = -1;
      opts.forEach(function(o, i){ if(o.i === q.c) rightIdx = i; });
    } else {
      try{ aStore().metrics.attention.doubtDegraded = (S.metrics.attention.doubtDegraded || 0) + 1; }catch(e){}
    }
  }

  /* الغفلة */
  if(ACT.mode === 'noise' || ACT.mode === 'hide'){
    var nl = aNoiseLine(ACT.doc, q);
    if(nl){
      var nz = document.createElement('div');
      nz.className = 'actline noise';
      nz.textContent = nl;
      extra.appendChild(nz);
    }
  }

  /* الكِبر */
  if(ACT.mode === 'pride'){
    var pr = document.createElement('div');
    pr.className = 'actline pride';
    pr.textContent = '«إنت فاهم.» محاولة واحدة، ومفيش شرح قبل ما تجاوب.';
    extra.appendChild(pr);
  }

  /* الحسد */
  if(ACT.mode === 'envy'){
    var b = (aStore().best[ACT.doc.id]) || null;
    if(b){
      var ev = document.createElement('div');
      ev.className = 'actline envy';
      ev.textContent = 'أحسن نتيجة ليك هنا: ' + ar(b.correct) + '/' + ar(b.total) + (b.ms ? (' في ' + ar(Math.round(b.ms / 60000)) + ' دقايق') : '');
      extra.appendChild(ev);
    }
  }

  /* الاستعجال */
  if(ACT.mode === 'rush'){
    var secs = (aMonsters().settings.rushSeconds) || 6;
    var rb = document.createElement('button');
    rb.className = 'rushbtn on'; rb.id = 'actRush'; rb.type = 'button';
    rb.textContent = 'استعجل · ' + ar(secs);
    extra.appendChild(rb);
    ACT.rushLeft = secs;
    ACT.rushOn = true;
    clearInterval(ACT.rushTimer);
    ACT.rushTimer = setInterval(function(){
      if(!ACT || !ACT.rushOn) return;
      ACT.rushLeft--;
      var btn = document.getElementById('actRush');
      if(btn) btn.textContent = ACT.rushLeft > 0 ? ('استعجل · ' + ar(ACT.rushLeft)) : 'فات وقت الاستعجال';
      if(ACT.rushLeft <= 0){
        ACT.rushOn = false;
        clearInterval(ACT.rushTimer);
        if(btn) btn.className = 'rushbtn off';
      }
    }, 1000);
    rb.onclick = function(){ /* زرار مغرّي: مبيعملش حاجة، اللي بيتغيّر هو المكافأة */ };
  }

  /* الاختيارات */
  ACT.opts = opts;
  ACT.rightIdx = rightIdx;
  opts.forEach(function(o, i){
    var btn = document.createElement('button');
    btn.className = 'btn ghost block'; btn.type = 'button';
    btn.style.marginTop = '6px'; btn.style.textAlign = 'right';
    btn.textContent = o.t;
    btn.onclick = function(){ actAnswer(i, btn); };
    box.appendChild(btn);
  });
  ACT.order = opts.map(function(o){ return o.t; });
}

function actAnswer(i, btn){
  if(!ACT || ACT.done) return;
  ACT.done = true;
  clearInterval(ACT.rushTimer);
  var st = aStore();
  var q = ACT.qs[ACT.i].q;
  var btns = Array.prototype.slice.call(document.querySelectorAll('#actOpts .btn'));
  btns.forEach(function(b){ b.disabled = true; });
  var right = (i === ACT.rightIdx);
  var wasLie = (ACT.mode === 'lie' && ACT.lieIdx != null && ACT.opts[i] && ACT.opts[i].i === ACT.lieIdx);
  var rushOn = (ACT.mode === 'rush' && ACT.rushOn);
  var fb = document.getElementById('actFb');
  var gold = (ACT.a.gold || 0);
  var ms = Date.now() - ACT.t0;
  var t = st.timings[ACT.doc.id] = st.timings[ACT.doc.id] || { samples:0, totalMs:0 };
  t.samples++; t.totalMs += ms;

  if(right){
    btn.classList.add('ok');
    ACT.right++; ACT.hp = Math.max(0, ACT.hp - 1);
    aBump('focus', 'correct');
    var mul = 1, note = '';
    if(ACT.mode === 'lie'){
      mul = 2; aBump('focus', 'lieAutoRight');
      if(q.lie){ try{ masteryHit(ACT.doc, ACT.qs[ACT.i].i, true); }catch(e){} }
      note = 'الذهب مضاعف: مقاومة الكدبة.';
    } else if(ACT.mode === 'rush'){
      if(rushOn){ mul = 2; aBump('focus', 'rushedRight'); note = 'الذهب مضاعف: جاوبت قبل ما الزرار يطفي.'; }
      else { aBump('focus', 'waited'); note = 'صبرت، ومفيش خصم.'; }
    } else if(ACT.mode === 'doubt'){
      aBump('focus', 'doubtRight');
      try{ masteryHit(ACT.doc, ACT.qs[ACT.i].i, true); masteryHit(ACT.doc, ACT.qs[ACT.i].i, true); }catch(e){}
      note = 'اختيارات متقاربة: تمكّن ×١.٥.';
    } else if(ACT.mode === 'pride'){
      mul = 2; aBump('focus', 'prideRight');
      note = 'من غير مساعدة: ذهب مضاعف.';
    } else if(ACT.mode === 'envy'){
      aBump('focus', 'envyRight');
      aGold(5);
      note = 'بونص المقارنة +٥ ذهب.';
    } else if(ACT.mode === 'noise' || ACT.mode === 'hide'){
      aBump('attention', 'noiseRight');
      note = 'ضجيج: التمكّن ما اتغيّرش.';
    }
    aGold(gold * mul);
    fb.className = 'feedback ok';
    fb.innerHTML = '<b>غلبت الوحش.</b> ' + aEsc(q.why || '') + (note ? '<br>' + aEsc(note) : '') + '<br>+' + ar(gold * mul) + ' ذهب';
  } else {
    btn.classList.add('bad');
    if(btns[ACT.rightIdx]) btns[ACT.rightIdx].classList.add('ok');
    ACT.wrong++;
    var loss = 10;
    if(wasLie){
      loss = (aMonsters().settings.rushFocusLoss) || 20;
      aBump('focus', 'lieAutoWrong');
    } else if(rushOn){
      loss = (aMonsters().settings.rushFocusLoss) || 20;
      aBump('focus', 'rushedWrong');
    } else if(ACT.mode === 'pride'){
      aBump('focus', 'prideWrong');
    } else if(ACT.mode === 'envy'){
      loss = 0; aBump('focus', 'envyWrong');
    } else if(ACT.mode === 'doubt'){
      aBump('focus', 'doubtWrong');
      try{ (S.mistakes = S.mistakes || {})[ACT.doc.id + '|' + ACT.qs[ACT.i].i] = { doc: ACT.doc.id, i: ACT.qs[ACT.i].i, t: Date.now() }; }catch(e){}
    } else if(ACT.mode === 'noise' || ACT.mode === 'hide'){
      aBump('attention', 'noiseWrong');
    }
    if(loss) aFocus(-loss);
    ACT.php = Math.max(0, ACT.php - 10);
    fb.className = 'feedback bad';
    fb.innerHTML = '<b>الوحش غلبك.</b> ' + (loss ? ('دمك − ' + ar(loss) + '٪. ') : '') + aEsc(q.why || '');

    if(ACT.mode === 'pride'){
      var why = document.createElement('button');
      why.className = 'btn ghost block'; why.style.marginTop = '8px'; why.textContent = 'وريني ليه';
      why.onclick = function(){
        why.disabled = true;
        var d = document.createElement('div');
        d.className = 'feedback ok'; d.style.marginTop = '6px';
        d.innerHTML = '<b>الشرح.</b> ' + aEsc(q.why || '') + '<br>المضاعف اتلغى لأنك طلبت المساعدة.';
        fb.appendChild(d);
        aBump('focus', 'prideHelp');
      };
      fb.appendChild(why);
    }
  }
  aBump('focus', 'answered');
  try{ save(); }catch(e){}

  var next = document.createElement('button');
  next.className = 'btn block'; next.style.marginTop = '8px';
  var fin = (ACT.hp <= 0 || ACT.php <= 0 || ACT.i >= ACT.qs.length - 1);
  next.textContent = fin ? 'خلص' : 'السؤال اللي بعده';
  next.onclick = function(){
    ACT.done = false;
    if(fin){ actFinish(); return; }
    ACT.i++; actRender();
  };
  fb.appendChild(next);
}

function actFinish(){
  if(!ACT) return;
  clearInterval(ACT.rushTimer);
  var st = aStore();
  var win = ACT.hp <= 0 && ACT.php > 0;
  var rec = st.battles[ACT.a.id] = st.battles[ACT.a.id] || { met:0, won:0, lost:0 };
  if(win){ rec.won++; } else { rec.lost++; }
  var best = st.best[ACT.doc.id] || null;
  if(!best || ACT.right > best.correct){ st.best[ACT.doc.id] = { correct: ACT.right, total: ACT.qs.length, ms: Date.now() - ACT.t0 }; }
  try{ save(); }catch(e){}
  var fb = document.getElementById('actFb');
  document.getElementById('actOpts').innerHTML = '';
  document.getElementById('actQ').textContent = '';
  document.getElementById('actExtra').innerHTML = '';
  fb.className = 'feedback ' + (win ? 'ok' : 'bad');
  fb.innerHTML = (win ? '<b>غلبت الوحش.</b> ' : '<b>الوحش غلبك.</b> ') +
    'غلبت ' + ar(ACT.right) + ' وغلبتك ' + ar(ACT.wrong) + '. ' +
    (win ? 'خدت ' + ar(ACT.a.gold || 0) + ' ذهب.' : 'حاربه تاني بعد ما تراجع.');
  var b = document.createElement('button');
  b.className = 'btn block'; b.style.marginTop = '10px'; b.textContent = 'تمام';
  b.onclick = function(){ actEnd(); };
  fb.appendChild(b);
  document.getElementById('actClose').style.display = 'none';
  ACT = null;
}

function actEnd(silent){
  clearInterval(ACT && ACT.rushTimer);
  ACT = null;
  hide('#actSheet');
  var c = document.getElementById('actClose');
  if(c) c.style.display = '';
  try{ renderBeasts(); }catch(e){}
}

/* ---------- تقرير الانتباه والنفس ---------- */
function actReport(){
  var st = aStore();
  var f = st.metrics.focus, at = st.metrics.attention;
  var rows = [
    { k: 'بتتصدّق الكلام الواثق؟', v: 'جملة غلط: صح ' + ar(f.lieAutoRight || 0) + ' · غلط ' + ar(f.lieAutoWrong || 0) },
    { k: 'بتستعجل؟', v: 'استعجلت صح ' + ar(f.rushedRight || 0) + ' · استعجلت غلط ' + ar(f.rushedWrong || 0) + ' · صبرت ' + ar(f.waited || 0) },
    { k: 'بتقرا ولا بتعدّي؟', v: 'ضجيج صح ' + ar(at.noiseRight || 0) + ' · ضجيج غلط ' + ar(at.noiseWrong || 0) },
    { k: 'بتسأل ولا بتتكبّر؟', v: 'من غير مساعدة ' + ar(f.prideRight || 0) + ' · طلبت الشرح ' + ar(f.prideHelp || 0) }
  ];
  var sh = document.getElementById('repSheet');
  if(!sh){
    sh = document.createElement('div'); sh.className = 'sheet'; sh.id = 'repSheet';
    sh.innerHTML = '<div class="box"><div class="doc-head"><span class="doc-kind">تقرير</span><span class="doc-lesson">الانتباه والنفس</span></div>' +
      '<div class="doc-title">مش درجة — ده اللي بيتحسب لوحده</div><div id="repBody"></div>' +
      '<button class="btn block" id="repClose" style="margin-top:10px">تم</button></div>';
    document.body.appendChild(sh);
    sh.querySelector('#repClose').onclick = function(){ hide('#repSheet'); };
    sh.addEventListener('click', function(e){ if(e.target.id === 'repSheet') hide('#repSheet'); });
  }
  var body = sh.querySelector('#repBody');
  body.innerHTML = rows.map(function(r){
    return '<div class="gsec"><div class="gk">' + aEsc(r.k) + '</div><div class="gv">' + aEsc(r.v) + '</div></div>';
  }).join('') + '<div class="cost-note" style="margin-top:8px">التمكّن بيتحسب من الفهم بس: الوضع العادي، والاختيارات المتقاربة ×١.٥، والجملة الغلط لما تكون مكتوبة في الوثيقة.</div>';
  show('#repSheet');
}
window.actReport = actReport;

(function(){
  function wire(){
    var b = document.getElementById('bzReport');
    if(b) b.onclick = function(){ actReport(); };
    var c = document.getElementById('actClose');
    if(c) c.onclick = function(){ actEnd(); };
    var av = document.getElementById('tbAv'), menu = document.getElementById('avMenu');
    if(av && menu){
      av.onclick = function(e){ e.stopPropagation(); menu.classList.toggle('on'); };
      var set = document.getElementById('avMenuSet');
      if(set) set.onclick = function(){
        menu.classList.remove('on');
        if(typeof menuOpen === 'function'){ try{ menuOpen(); return; }catch(err){} }
        var mb = document.getElementById('menuBtn'); if(mb) mb.click();
      };
      document.addEventListener('click', function(e){
        if(!menu.contains(e.target) && !av.contains(e.target)) menu.classList.remove('on');
      });
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  window.addEventListener('load', wire);
})();


/* ================= v24 · أسبريت الوحوش ================= */
var V24SPR = {
  'mon-kizb': { pal:{o:'#120c05',l:'#e8c86a',d:'#8a3b3b',e:'#120c05',r:'#8a3b3b'}, rows:[
    "..............","....oooooo....","..oolllllddoo.",".olllllllddddo",".ollelllldeddo",".olllllllddddo",
    ".olllllllddddo",".olllrrllrrddo",".olllllllddddo","..olllllldddo.","...oolllldoo..","..o..o..o..o..",".o...o..o...o.",".............."] },
  'mon-shakk': { pal:{o:'#120c05',b:'#4e6b72'}, rows:[
    "..............","...oooooooo...","..obbbbbbbbo..",".obbbbbbbbbbo.",".obbbbbbbbbbo.",".obbbbbbbbbbo.",
    ".obbbbbbbbbbo.",".obbbbbbbbbbo.",".obbbbbbbbbbo.","..obbbbbbbbo..","...oooooooo...","..............","..............",".............."],
    extra:'<g class="v24eyes"><circle cx="4.7" cy="4.1" r="1.7" fill="#c9a227"/><circle cx="7" cy="3.6" r="1.7" fill="#c9a227"/><circle cx="9.3" cy="4.1" r="1.7" fill="#c9a227"/><circle cx="5.7" cy="7.5" r="1.7" fill="#c9a227"/><circle cx="8.3" cy="7.5" r="1.7" fill="#c9a227"/><circle cx="4.7" cy="4.1" r=".8" fill="#0d0906"/><circle cx="7" cy="3.6" r=".8" fill="#0d0906"/><circle cx="9.3" cy="4.1" r=".8" fill="#0d0906"/><circle cx="5.7" cy="7.5" r=".8" fill="#0d0906"/><circle cx="8.3" cy="7.5" r=".8" fill="#0d0906"/></g>' },
  'mon-isti3jal': { pal:{b:'#8a3b3b',r:'#c9a227',p:'#120c05',e:'#8a3b3b'}, rows:[
    "..............","....bbbbbb....","..bbrrrrrrbb..",".bbrrrrrrrrbb.",".brrrprrrprrb.",".brrrrrrrrrrb.",
    "e.brrrpprrrrb.","e.brrrpprrrrb.","e.brrrpppprrb.",".brrrrrrrrrrb.",".bbrrrrrrrrbb.","..bbrrrrrrbb..","....bbbbbb....",".............."] },
  'mon-ghafla': { pal:{o:'#120c05',l:'#b8a37a',p:'#5c4d33'}, rows:[
    "..............","..............","....oooooo....","..oolllllloo..",".ollllllllllo.",".ollllllllllo.",
    ".olllpppplllo.",".ollllllllllo.",".ollppppppllo.",".ollllppllllo.","..ollllllllo..","...oollllloo..","....oooooo....",".............."],
    extra:'<text x="13.4" y="3.2" font-size="3.6" font-weight="700" fill="#c9a227" text-anchor="middle" transform="rotate(-14 13.4 3.2)">ز</text><text x="11.6" y="2.2" font-size="2.9" font-weight="700" fill="#c9a227" text-anchor="middle" transform="rotate(-14 11.6 2.2)">ز</text><text x="13.2" y="5.9" font-size="2.3" font-weight="700" fill="#c9a227" text-anchor="middle" transform="rotate(-14 13.2 5.9)">ز</text>' },
  'mon-kibr': { pal:{b:'#8a3b3b',r:'#c9a227',e:'#e8c86a',o:'#120c05'}, rows:[
    "..............",".r.r.r..r.r.r.",".rrrrrrrrrrrr.",".orrrrrrrrrro.","..oobbbbboo...",".obbbbbbbbbbo.",
    ".obbebbbbebbo.",".obbbbbbbbbbo.",".obbbbrrbbbbo.",".obbbbbbbbbbo.","..obbbbbbbbo..","...oobbbboo...",".....oooo.....",".............."] },
  'mon-hasad': { pal:{o:'#120c05',b:'#5d7a4a',e:'#c9a227',w:'#efe3c8',p:'#120c05',r:'#120c05'}, rows:[
    "..............","...oooooooo...","..obbbbbbbbo..",".obbbbbbbbbbo.",".obbbeeeebbbbo",".obbewwwwebbbo",
    ".obbewppwebbbo",".obbewwwwebbbo",".obbbeeeebbbbo",".obbbbbbbbbbo.",".obbrrrrrrbbo.","..obbbbbbbbo..","...oooooooo...",".............."] }
};

V24SPR['hero'] = { pal:{o:'#120c05',h:'#3a2a17',s:'#e8c86a',e:'#120c05',m:'#7a3b2a',b:'#c9a227',w:'#efe3c8',p:'#2a1d0c'}, rows:[
  "..............","....hhhhhh....","...hhhhhhhh...","...hssssssh...","...hsessesh...","...hssssssh...",
  "...hssmmssh...","....ssssss....","...obbbbbbo...","..obbbbbbbbo..","..obbwwwwbbo..","..obbbbbbbbo..",
  "...obbbbbbo...","...opp..ppo..."] };
function v24SprSvg(id, px){
  var s = V24SPR[id]; if(!s) return '';
  px = px || 4;
  var d = [];
  var pal = s.pal;
  Object.keys(pal).forEach(function(ch){
    var sub = '';
    s.rows.forEach(function(row, y){
      row = (row + '..............').slice(0, 14);
      var x = 0;
      while(x < 14){
        if(row[x] === ch){
          var st = x;
          while(x < 14 && row[x] === ch) x++;
          sub += 'M' + st + ' ' + y + 'h' + (x - st) + 'v1h-' + (x - st) + 'z';
        } else x++;
      }
    });
    if(sub) d.push('<path fill="' + pal[ch] + '" d="' + sub + '"/>');
  });
  return '<svg viewBox="-0.5 -0.5 15 15" width="' + (px * 14) + '" height="' + (px * 14) + '" shape-rendering="crispEdges" aria-hidden="true">' +
         d.join('') + (s.extra || '') + '</svg>';
}

/* ================= v24 · خريطة جغرافية SVG ================= */
var V24GEORAW = "-867,2766 -868,2740 -869,2588 -1197,2593 -1194,2337 -1287,2328 -1312,2277 -1293,2133 -1685,2133 -1706,2100 -1702,2142 -1475,2150 -1463,2186 -1422,2231 -1389,2369 -1250,2477 -1203,2603 -1172,2610 -1139,2688 -1055,2699 -1019,2686 -974,2686 -941,2709 -879,2712 -882,2766 -867,2766|8736,4921 8660,4855 8577,4846 8572,4745 8516,4700 8318,4733 8246,4554 8195,4532 7997,4492 8087,4318 8018,4292 8026,4235 7964,4250 7914,4286 7766,4296 7600,4299 7564,4288 7421,4330 7365,4309 7349,4250 7184,4285 7119,4270 7096,4227 7039,4208 6907,4138 6863,4067 6826,4066 6799,4114 6671,4117 6651,4199 6602,4199 6610,4300 6490,4373 6319,4365 6201,4350 6106,4441 6024,4478 5869,4550 5850,4559 5593,4500 5597,4131 5546,4126 5476,4204 5408,4232 5294,4212 5250,4178 5245,4203 5269,4244 5250,4279 5134,4313 5089,4403 5034,4428 5031,4461 5128,4451 5132,4525 5217,4541 5304,4526 5322,4623 5304,4685 5204,4680 5119,4705 5003,4661 4910,4640 4859,4656 4869,4708 4806,4774 4732,4772 4647,4839 4704,4915 4675,4936 4755,5045 4858,4987 4870,5061 5077,5169 5233,5172 5453,5103 5572,5062 5678,5104 5836,5106 5964,5055 5993,5084 6134,5080 6159,5127 5997,5196 6093,5245 6074,5272 6170,5298 6098,5366 6144,5401 6518,5435 6567,5460 6817,5497 6907,5539 7087,5517 7118,5413 7222,5438 7351,5404 7343,5349 7438,5355 7689,5449 7653,5418 7780,5340 8004,5086 8057,5139 8195,5081 8338,5107 8394,5089 8442,5031 8512,5012 8554,4969 8683,4983 8736,4921|5597,4131 5593,4500 5850,4559 5869,4550 6024,4478 6106,4441 6201,4350 6319,4365 6490,4373 6610,4300 6602,4199 6651,4199 6671,4117 6799,4114 6826,4066 6863,4067 6907,4138 7039,4208 7096,4227 7126,4217 7042,4152 7116,4114 7187,4139 7306,4087 7177,4015 7101,4024 7060,4022 7046,4050 7067,4096 6933,4073 6901,4009 6854,3953 6770,3958 6744,3914 6818,3890 6839,3816 6783,3714 6708,3736 6652,3736 6655,3797 6522,3840 6417,3889 6352,3936 6237,4005 6188,4108 6155,4127 6047,4122 6008,4143 5998,4222 5863,4275 5779,4217 5693,4183 5710,4132 5597,4131|4159,-168 4099,-86 4098,278 4186,392 4213,423 4277,425 4366,496 4496,500 4779,800 4849,884 4894,945 4894,997 4894,1098 4894,1139 4927,1143 4973,1158 5026,1168 5073,1202 5111,1202 5113,1175 5104,1117 5105,1064 5083,1028 5055,920 5007,808 4945,680 4859,534 4774,422 4656,286 4556,205 4407,105 4314,29 4204,-92 4181,-145 4159,-168|2457,823 2381,867 2346,895 2339,927 2356,968 2355,1009 2298,1071 2286,1114 2288,1138 2251,1168 2250,1226 2229,1265 2194,1259 2204,1296 2230,1337 2218,1379 2251,1409 2230,1433 2257,1494 2302,1568 2389,1561 2384,1958 2385,2000 2500,2000 2500,2200 2902,2200 3290,2200 3687,2200 3719,2102 3697,2084 3711,1981 3748,1861 3786,1837 3841,1800 3790,1743 3717,1726 3685,1696 3675,1629 3632,1482 3643,1442 3627,1356 3586,1258 3526,1208 3483,1132 3473,1091 3426,1063 3396,958 3397,868 3396,946 3384,998 3372,1033 3321,1072 3309,1144 3321,1218 3274,1225 3267,1202 3207,1197 3231,1168 3240,1108 3185,1053 3135,981 3084,971 3000,1029 2962,1008 2952,979 2900,960 2897,940 2797,940 2783,960 2711,964 2675,947 2648,955 2596,1014 2579,1041 2507,1027 2479,981 2454,892 2419,873 2389,862 2457,823|2384,1958 2389,1561 2302,1568 2257,1494 2230,1433 2251,1409 2218,1379 2230,1337 2204,1296 2194,1259 2229,1265 2250,1226 2251,1168 2288,1138 2286,1114 2223,1097 2172,1057 2100,948 2006,901 1909,907 1881,898 1891,863 1839,828 1796,789 1671,751 1646,773 1611,750 1528,742 1544,769 1512,838 1498,880 1454,897 1395,955 1417,1002 1463,992 1491,999 1547,998 1492,1089 1496,1156 1489,1222 1450,1286 1460,1333 1395,1335 1396,1400 1354,1437 1397,1568 1525,1663 1530,1793 1569,1996 1590,2039 1549,2073 1547,2105 1510,2131 1485,2286 1586,2341 1985,2150 2384,1958|4910,4640 4865,4581 4768,4564 4668,4461 4759,4366 4749,4299 4858,4181 4799,4141 4782,4115 4737,4122 4669,4183 4640,4186 4578,4209 4547,4250 4454,4271 4393,4255 4376,4274 4239,4322 4092,4338 4008,4355 3996,4343 3868,4428 3754,4466 3668,4524 3740,4540 3823,4624 3767,4664 3915,4704 3912,4726 3822,4710 3826,4755 3877,4783 3974,4790 3990,4823 3967,4878 4008,4931 4007,4960 3859,4993 3801,4992 3739,5038 3663,5023 3536,5058 3502,5121 3422,5126 3414,5157 3439,5177 3375,5234 3272,5224 3241,5229 3216,5206 3179,5210 3154,5274 3131,5307 3150,5317 3230,5313 3269,5335 3241,5362 3173,5379 3179,5397 3138,5416 3076,5481 3097,5508 3087,5555 2990,5579 2937,5567 2923,5592 2818,5617 2786,5676 2777,5724 2729,5747 2772,5779 2742,5872 2813,5930 2798,5948 2912,6003 2807,6050 3021,6178 3114,6236 3152,6287 3004,6355 3044,6420 2954,6495 3022,6581 2905,6694 2998,6770 2845,6836 2859,6906 2940,6916 3110,6956 3213,6991 3378,6930 3651,6906 4029,6793 4106,6746 4113,6679 4002,6627 3838,6600 3392,6676 3318,6663 3481,6590 3488,6544 3494,6441 3623,6411 3701,6385 3714,6433 3654,6476 3718,6514 3959,6452 4044,6476 3976,6550 4209,6648 4302,6642 4395,6607 4453,6676 4370,6735 4419,6795 4345,6857 4625,6825 4682,6769 4556,6757 4556,6701 4635,6667 4789,6688 4814,6752 5023,6800 5372,6886 5447,6881 5349,6820 5473,6810 5544,6844 5732,6847 5880,6888 5994,6828 6108,6894 6003,6952 6055,6985 6350,6955 6489,6923 6851,6809 6918,6862 6816,6914 6814,6936 6693,6945 6726,6993 6672,7071 6669,7103 6854,7193 6920,7284 6994,7304 7259,7278 7280,7222 7185,7141 7247,7109 7279,7039 7256,6902 7367,6841 7324,6774 7128,6632 7242,6617 7282,6653 7392,6679 7419,6728 7505,6776 7447,6833 7494,6899 7384,6907 7360,6963 7440,7063 7310,7145 7489,7212 7466,7283 7516,7285 7568,7230 7529,7134 7636,7115 7590,7187 7758,7227 7965,7232 8150,7175 8061,7258 8051,7365 8225,7385 8466,7381 8682,7394 8601,7446 8717,7512 8832,7514 9026,7564 9290,7577 9323,7605 9586,7614 9668,7592 9892,7645 10076,7643 10104,7686 10199,7729 10435,7770 10607,7737 10470,7713 10697,7697 10724,7648 10815,7672 11108,7671 11333,7622 11413,7585 11389,7533 11278,7503 11015,7448 10940,7418 11064,7404 11212,7379 11302,7398 11353,7334 11397,7359 11557,7375 11878,7359 11902,7312 12320,7297 12326,7374 12538,7356 12698,7357 12859,7304 12905,7240 12846,7198 12972,7119 13129,7079 13225,7184 13386,7139 13556,7166 13750,7135 13823,7163 13987,7149 13915,7242 14047,7285 14950,7220 15035,7161 15297,7084 15701,7103 15900,7087 15983,7045 15971,6972 16094,6944 16228,6964 16405,6967 16594,6947 16784,6958 16958,6869 17082,6901 17001,6965 17045,7010 17364,6982 17572,6988 17860,6940 18000,6896 18000,6498 17871,6453 17741,6461 17831,6408 17891,6325 17937,6298 17949,6257 17923,6230 17736,6252 17457,6177 17368,6165 17215,6095 17070,6034 17033,5988 16890,6057 16629,5979 16584,6016 16488,5973 16354,5987 16322,5921 16202,5824 16205,5784 16319,5762 16306,5616 16213,5612 16170,5529 16212,5486 16037,5434 16002,5320 15853,5296 15823,5194 15679,5101 15642,5170 15599,5316 15543,5538 15591,5677 15676,5736 15681,5783 15836,5806 16015,5931 16187,6034 16367,6114 16447,6255 16326,6247 16266,6164 16012,6054 15930,6177 15672,6143 15422,5976 15504,5914 15281,5888 15127,5878 15134,5950 14978,5966 14854,5916 14549,5934 14220,5904 13896,5709 13513,5473 13670,5460 13719,5398 13816,5376 13880,5425 13990,5419 14135,5309 14138,5224 14060,5124 14051,5005 14006,4845 13855,4700 13822,4631 13686,4514 13552,4399 13487,4340 13354,4281 13291,4280 13228,4328 13094,4255 13078,4222 13064,4240 13063,4290 13114,4293 13129,4411 13103,4497 13188,4532 13310,4514 13377,4612 13411,4721 13450,4758 13503,4848 13337,4818 13251,4779 13099,4779 13058,4873 12940,4944 12766,4976 12729,5074 12694,5135 12656,5178 12595,5279 12507,5316 12357,5346 12225,5343 12100,5325 12018,5275 12073,5252 12074,5196 12018,5164 11928,5058 11929,5014 11788,4951 11668,4989 11549,4981 11496,5014 11436,5025 11290,4954 11158,4938 11066,4913 10940,4929 10848,4928 10787,4979 10689,5027 10589,5041 10462,5028 10368,5009 10226,5051 10207,5126 10089,5152 9998,5163 9886,5205 9783,5101 9823,5042 9726,4973 9581,4998 9482,5001 9415,5048 9310,5050 9223,5080 9071,5033 8881,4947 8775,4930 8736,4921 8683,4983 8554,4969 8512,5012 8442,5031 8394,5089 8338,5107 8195,5081 8057,5139 8004,5086 7780,5340 7653,5418 7689,5449 7438,5355 7343,5349 7351,5404 7222,5438 7118,5413 7087,5517 6907,5539 6817,5497 6567,5460 6518,5435 6144,5401 6098,5366 6170,5298 6074,5272 6093,5245 5997,5196 6159,5127 6134,5080 5993,5084 5964,5055 5836,5106 5678,5104 5572,5062 5453,5103 5233,5172 5077,5169 4870,5061 4858,4987 4755,5045 4675,4936 4704,4915 4647,4839 4732,4772 4806,4774 4869,4708 4859,4656 4910,4640|3344,4597 3370,4622 3441,4601 3473,4597 3486,4577 3502,4565 3551,4541 3653,4547 3633,4511 3524,4494 3388,4436 3333,4456 3355,4503 3245,4533 3263,4552 3359,4585 3344,4597|619,4946 666,4920 810,4902 759,4833 747,4762 719,4745 674,4754 677,4729 604,4673 602,4627 650,4643 684,4599 680,4571 710,4533 675,4503 701,4425 755,4413 744,4369 653,4313 456,4340 310,4308 299,4247 183,4234 70,4280 34,4258 -150,4303 -190,4342 -138,4402 -119,4601 -223,4706 -296,4757 -449,4795 -459,4868 -330,4890 -162,4864 -193,4978 -99,4935 134,5013 164,5095 251,5115 266,5080 312,5078 359,5038 429,4991 480,4999 567,4953 590,4944 619,4946|875,4263 939,4301 956,4215 923,4138 878,4158 854,4226 875,4263|-1671,1359 -1713,1437 -1763,1473 -1719,1492 -1670,1562 -1646,1614 -1612,1646 -1562,1637 -1514,1659 -1458,1660 -1410,1630 -1344,1604 -1283,1530 -1217,1462 -1212,1399 -1193,1342 -1155,1314 -1147,1275 -1151,1244 -1220,1247 -1250,1233 -1322,1258 -1370,1259 -1555,1263 -1582,1252 -1615,1255 -1668,1238 -1684,1315 -1593,1313 -1569,1327 -1514,1351 -1471,1330 -1428,1328 -1384,1351 -1405,1379 -1438,1363 -1469,1363 -1508,1388 -1540,1386 -1562,1362 -1671,1359|-1151,1244 -1147,1275 -1155,1314 -1193,1342 -1212,1399 -1217,1462 -1183,1480 -1167,1539 -1135,1541 -1065,1513 -1009,1533 -970,1526 -955,1549 -554,1550 -532,1620 -549,1633 -597,2064 -645,2496 -492,2497 -155,2279 182,2061 206,2014 268,1986 315,1969 316,1906 427,1916 427,1685 372,1618 364,1557 275,1541 139,1532 102,1497 37,1493 -27,1492 -52,1512 -107,1497 -200,1456 -219,1425 -297,1380 -310,1354 -352,1334 -401,1347 -428,1323 -443,1254 -522,1171 -520,1138 -547,1095 -540,1037 -582,1022 -605,1010 -621,1052 -649,1041 -685,1014 -762,1015 -790,1030 -803,1021 -834,1049 -828,1079 -841,1091 -862,1081 -858,1114 -838,1139 -879,1181 -891,1209 -913,1231 -933,1233 -957,1219 -989,1206 -1017,1184 -1059,1192 -1087,1218 -1130,1208 -1151,1244|-1706,2100 -1685,2133 -1293,2133 -1312,2277 -1287,2328 -1194,2337 -1197,2593 -869,2588 -868,2740 -492,2497 -645,2496 -597,2064 -549,1633 -532,1620 -554,1550 -955,1549 -970,1526 -1009,1533 -1065,1513 -1135,1541 -1167,1539 -1183,1480 -1217,1462 -1283,1530 -1344,1604 -1410,1630 -1458,1660 -1514,1659 -1562,1637 -1612,1646 -1646,1614 -1655,1667 -1627,1717 -1615,1811 -1626,1910 -1638,1959 -1628,2009 -1654,2057 -1706,2100|269,626 187,614 162,683 166,913 146,933 143,983 108,1018 77,1047 90,1100 124,1111 145,1155 194,1164 215,1194 249,1223 285,1224 361,1166 357,1133 380,1073 360,1033 371,1006 322,944 291,914 272,851 275,787 269,626|1485,2286 1510,2131 1547,2105 1549,2073 1590,2039 1569,1996 1530,1793 1525,1663 1397,1568 1354,1437 1396,1400 1395,1335 1460,1333 1450,1286 1421,1280 1418,1248 1332,1356 1308,1360 1230,1304 1153,1333 1099,1339 1070,1325 1011,1328 952,1285 901,1283 780,1334 733,1310 682,1312 645,1349 544,1387 437,1375 411,1353 397,1296 368,1255 361,1166 285,1224 249,1223 215,1194 218,1263 102,1285 99,1334 43,1399 30,1444 37,1493 102,1497 139,1532 275,1541 364,1557 372,1618 427,1685 427,1916 568,1960 857,2157 1200,2347 1358,2304 1414,2249 1485,2286|269,626 275,787 272,851 291,914 322,944 371,1006 360,1033 380,1073 357,1133 361,1166 368,1255 397,1296 411,1353 437,1375 544,1387 645,1349 682,1312 733,1310 780,1334 901,1283 952,1285 1011,1328 1070,1325 1099,1339 1153,1333 1230,1304 1308,1360 1332,1356 1400,1246 1458,1209 1447,1190 1442,1157 1357,1080 1331,1016 1317,964 1296,942 1275,872 1222,831 1206,780 1184,740 1175,698 1106,664 1050,706 1012,704 952,645 923,644 876,548 850,477 746,441 708,446 670,424 590,426 536,489 503,561 433,627 357,626 269,626|1450,1286 1489,1222 1496,1156 1492,1089 1547,998 1491,999 1463,992 1417,1002 1395,955 1454,897 1498,880 1512,838 1544,769 1528,742 1478,641 1454,623 1446,545 1456,503 1448,473 1495,421 1504,385 1541,334 1586,301 1591,256 1601,227 1594,173 1515,196 1434,223 1308,227 1236,219 1175,233 1128,226 965,228 980,307 940,373 895,390 874,435 849,450 850,477 876,548 923,644 952,645 1012,704 1050,706 1106,664 1175,698 1184,740 1206,780 1222,831 1275,872 1296,942 1317,964 1331,1016 1357,1080 1442,1157 1447,1190 1458,1209 1418,1248 1421,1280 1450,1286|90,1100 77,1047 108,1018 143,983 146,933 166,913 162,683 187,614 106,593 84,628 57,691 49,741 71,831 46,868 37,947 37,1019 -5,1071 2,1102 90,1100|2,1102 -5,1071 37,1019 37,947 46,868 71,831 49,741 57,691 84,628 106,593 -51,534 -106,500 -196,471 -286,499 -281,539 -324,625 -298,738 -256,822 -283,964 -296,1040 -294,1096 -120,1101 -76,1094 -44,1110 2,1102|-803,1021 -790,1030 -762,1015 -685,1014 -667,1043 -621,1052 -605,1010 -582,1022 -540,1037 -495,1015 -478,982 -433,961 -398,986 -351,990 -283,964 -256,822 -298,738 -324,625 -281,539 -286,499 -331,498 -401,518 -465,517 -583,499 -653,471 -752,434 -764,519 -754,531 -757,571 -799,613 -831,619 -860,647 -839,691 -849,740 -844,769 -822,812 -830,832 -820,846 -783,858 -808,938 -831,979 -823,1013 -803,1021|-1370,1259 -1322,1258 -1250,1233 -1228,1235 -1166,1239 -1146,1208 -1104,1221 -1059,1192 -1017,1184 -989,1206 -957,1219 -933,1233 -913,1231 -891,1209 -879,1181 -838,1139 -858,1114 -862,1081 -841,1091 -828,1079 -834,1049 -803,1021 -823,1013 -831,979 -808,938 -783,858 -820,846 -830,832 -822,812 -828,769 -872,771 -893,731 -921,731 -940,753 -934,793 -976,854 -1002,843 -1023,841 -1051,835 -1049,872 -1065,898 -1062,927 -1084,969 -1112,1005 -1192,1005 -1215,986 -1243,984 -1260,962 -1271,934 -1325,890 -1369,949 -1407,989 -1433,1002 -1458,1021 -1469,1066 -1484,1088 -1513,1104 -1469,1153 -1438,1151 -1412,1168 -1390,1168 -1374,1181 -1383,1214 -1370,1259|-844,769 -849,740 -839,691 -860,647 -831,619 -799,613 -757,571 -754,531 -764,519 -771,436 -797,436 -900,483 -991,559 -1077,614 -1144,679 -1120,711 -1115,740 -1070,794 -1023,841 -1002,843 -976,854 -934,793 -940,753 -921,731 -893,731 -872,771 -844,769|-1325,890 -1271,934 -1260,962 -1243,984 -1215,986 -1192,1005 -1112,1005 -1084,969 -1062,927 -1065,898 -1049,872 -1051,835 -1023,841 -1070,794 -1115,740 -1120,711 -1144,679 -1171,686 -1243,726 -1295,780 -1312,816 -1325,890|-540,1037 -547,1095 -520,1138 -522,1171 -443,1254 -428,1323 -401,1347 -352,1334 -310,1354 -297,1380 -219,1425 -200,1456 -107,1497 -52,1512 -27,1492 37,1493 30,1444 43,1399 99,1334 102,1285 218,1263 215,1194 194,1164 145,1155 124,1111 90,1100 2,1102 -44,1110 -76,1094 -120,1101 -294,1096 -296,1040 -283,964 -351,990 -398,986 -433,961 -478,982 -495,1015 -540,1037|2737,523 2704,513 2640,515 2565,526 2528,517 2513,493 2481,490 2441,511 2330,461 2284,471 2241,403 2166,422 2093,432 2029,469 1947,503 1893,471 1854,420 1845,350 1781,356 1713,373 1654,320 1601,227 1591,256 1586,301 1541,334 1504,385 1495,421 1448,473 1456,503 1446,545 1454,623 1478,641 1528,742 1611,750 1629,775 1671,751 1796,789 1839,828 1891,863 1881,898 1909,907 2006,901 2100,948 2172,1057 2223,1097 2286,1114 2298,1071 2355,1009 2356,968 2339,927 2346,895 2381,867 2457,823 2511,783 2512,750 2580,698 2621,655 2647,595 2721,555 2737,523|3572,3271 3555,3239 3518,3253 3497,3187 3523,3175 3497,3162 3493,3135 3540,3149 3542,3110 3492,2950 3482,2976 3427,3122 3456,3155 3475,3207 3496,3283 3510,3308 3546,3309 3555,3326 3582,3328 3584,3287 3570,3272 3572,3271|3582,3328 3555,3326 3546,3309 3513,3309 3548,3391 3598,3461 3645,3459 3661,3420 3607,3382 3582,3328|3540,3149 3493,3135 3497,3162 3523,3175 3497,3187 3518,3253 3555,3239 3555,3178 3540,3149|948,3031 906,3210 844,3251 843,3275 761,3334 752,3410 814,3466 838,3548 822,3643 842,3695 951,3735 1021,3723 1018,3672 1103,3709 1110,3690 1060,3641 1059,3595 1094,3570 1081,3483 1015,3433 1034,3379 1086,3377 1111,3329 1149,3314 1143,3237 1094,3208 1064,3176 995,3138 1006,3096 997,3054 948,3031|-868,2740 -867,2766 -867,2884 -706,2958 -606,2973 -524,3000 -486,3050 -369,3090 -365,3164 -307,3172 -262,3209 -131,3226 -112,3265 -139,3286 -173,3392 -179,3453 -217,3517 -121,3571 -13,3589 50,3630 147,3661 316,3678 482,3687 532,3672 626,3711 733,3712 774,3689 842,3695 822,3643 838,3548 814,3466 752,3410 761,3334 843,3275 844,3251 906,3210 948,3031 981,2942 986,2896 968,2814 976,2769 963,2714 972,2651 932,2609 991,2537 995,2494 1030,2438 1077,2456 1156,2410 1200,2347 857,2157 568,1960 427,1916 316,1906 315,1969 268,1986 206,2014 182,2061 -155,2279 -492,2497 -868,2740|3555,3239 3572,3271 3683,3231 3879,3338 3920,3216 3900,3201 3700,3151 3800,3051 3767,3034 3750,3000 3674,2987 3650,2951 3607,2920 3496,2936 3542,3110 3540,3149 3555,3178 3555,3239|5158,2425 5176,2429 5179,2402 5258,2418 5340,2415 5401,2412 5469,2480 5544,2544 5607,2606 5626,2571 5640,2492 5589,2492 5580,2427 5598,2413 5553,2393 5553,2352 5523,2311 5521,2271 5501,2250 5200,2300 5162,2401 5158,2425|5081,2475 5074,2548 5101,2601 5129,2611 5159,2580 5161,2522 5139,2463 5111,2456 5081,2475|4797,2998 4818,2953 4809,2931 4842,2855 4771,2853 4746,2900 4657,2910 4730,3006 4797,2998|3920,3216 3879,3338 4101,3442 4138,3563 4129,3636 4184,3661 4235,3723 4278,3739 4394,3726 4429,3700 4477,3717 4542,3598 4608,3568 4615,3509 4565,3475 4542,3397 4611,3302 4733,3247 4785,3171 4769,3098 4800,3099 4801,3045 4857,2993 4797,2998 4730,3006 4657,2910 4471,2918 4189,3119 4040,3189 3920,3216|5521,2271 5523,2311 5553,2352 5553,2393 5598,2413 5580,2427 5589,2492 5640,2492 5685,2424 5740,2388 5814,2375 5873,2357 5918,2299 5945,2266 5981,2253 5981,2231 5944,2171 5928,2143 5886,2111 5849,2043 5803,2048 5783,2024 5767,1974 5779,1907 5723,1895 5661,1857 5651,1809 5628,1788 5566,1788 5527,1763 5527,1723 5479,1695 5424,1704 5357,1671 5311,1665 5278,1735 5200,1900 5500,2000 5567,2200 5521,2271|5626,2571 5607,2606 5636,2640 5639,2590 5626,2571|9733,2826 9740,2788 9705,2770 9713,2708 9642,2726 9512,2657 9516,2600 9460,2516 9455,2468 9411,2385 9333,2408 9329,2304 9306,2270 9317,2228 9267,2204 9215,2363 9187,2362 9171,2299 9116,2350 9147,2407 9192,2413 9238,2498 9180,2515 9087,2513 8992,2527 8983,2597 8936,2601 8856,2645 8821,2577 8893,2524 8831,2487 8808,2450 8870,2423 8853,2363 8888,2288 8903,2206 8889,2169 8821,2170 8698,2150 8703,2074 8650,2015 8506,1948 8394,1830 8319,1767 8219,1702 8219,1656 8169,1631 8079,1595 8032,1590 8003,1514 8023,1384 8029,1301 7986,1206 7986,1036 7934,1031 7889,955 7919,922 7828,893 7794,825 7754,797 7659,890 7613,1030 7575,1131 7540,1178 7486,1274 7462,1399 7444,1462 7353,1599 7312,1793 7282,1921 7282,2042 7263,2136 7118,2076 7047,2088 6916,2209 6964,2245 6935,2284 6818,2369 6884,2436 7104,2436 7084,2522 7028,2572 7017,2649 6951,2694 7062,2799 7178,2791 7282,2896 7345,2998 7442,3098 7441,3169 7526,3227 7445,3276 7410,3344 7375,3432 7424,3475 7576,3450 7687,3465 7784,3549 7891,3432 7881,3351 7921,3299 7918,3248 7846,3262 7874,3152 7972,3088 8111,3018 8048,2973 8009,2879 8106,2842 8200,2793 8330,2736 8468,2723 8525,2673 8602,2663 8723,2640 8806,2641 8817,2681 8804,2745 8812,2788 8873,2809 8881,2730 8884,2710 8974,2672 9037,2688 9122,2681 9203,2684 9210,2745 9170,2777 9250,2790 9341,2864 9457,2928 9540,2903 9612,2945 9659,2883 9625,2841 9733,2826|7784,3549 7687,3465 7576,3450 7424,3475 7375,3432 7410,3344 7445,3276 7526,3227 7441,3169 7442,3098 7345,2998 7282,2896 7178,2791 7062,2799 6951,2694 7017,2649 7028,2572 7084,2522 7104,2436 6884,2436 6818,2369 6744,2394 6715,2466 6637,2543 6453,2524 6291,2522 6150,2508 6187,2624 6332,2676 6323,2722 6276,2738 6273,2826 6177,2870 6137,2930 6087,2983 6255,2932 6355,2947 6415,2934 6435,2956 6505,2947 6635,2989 6638,3074 6694,3130 6768,3130 6779,3158 6856,3171 6893,3162 6932,3190 6926,3250 6969,3311 7032,3336 6993,3402 7088,3399 7116,3435 7112,3473 7161,3515 7150,3565 7126,3607 7185,3651 7292,3672 7407,3684 7458,3702 7516,3713 7590,3667 7619,3590 7784,3549|6652,3736 6708,3736 6783,3714 6814,3702 6886,3734 6920,3715 6952,3761 7012,3759 7027,3774 7038,3814 7081,3849 7135,3826 7124,3795 7154,3791 7145,3707 7184,3674 7219,3695 7264,3705 7326,3750 7395,3742 7498,3742 7516,3713 7458,3702 7407,3684 7292,3672 7185,3651 7126,3607 7150,3565 7161,3515 7112,3473 7116,3435 7088,3399 6993,3402 7032,3336 6969,3311 6926,3250 6932,3190 6893,3162 6856,3171 6779,3158 6768,3130 6694,3130 6638,3074 6635,2989 6505,2947 6435,2956 6415,2934 6355,2947 6255,2932 6087,2983 6178,3074 6170,3138 6094,3155 6086,3218 6054,3298 6096,3353 6053,3368 6080,3440 6121,3565 6223,3527 6298,3540 6319,3586 6398,3601 6455,3631 6475,3711 6559,3731 6575,3766 6622,3739 6652,3736|6783,3714 6839,3816 6818,3890 6744,3914 6770,3958 6854,3953 6901,4009 6933,4073 7067,4096 7046,4050 7060,4022 7101,4024 7065,3994 6956,4010 6946,3953 7055,3960 7178,3928 7368,3943 7393,3851 7426,3861 7486,3838 7483,3799 7498,3742 7395,3742 7326,3750 7264,3705 7219,3695 7184,3674 7145,3707 7154,3791 7124,3795 7135,3826 7081,3849 7038,3814 7027,3774 7012,3759 6952,3761 6920,3715 6886,3734 6814,3702 6783,3714|7096,4227 7119,4270 7184,4285 7349,4250 7365,4309 7421,4330 7564,4288 7600,4299 7766,4296 7914,4286 7964,4250 8026,4235 8012,4212 7854,4158 7819,4119 7690,4107 7653,4043 7547,4056 7478,4037 7382,3989 7396,3966 7368,3943 7178,3928 7055,3960 6946,3953 6956,4010 7065,3994 7101,4024 7177,4015 7306,4087 7187,4139 7116,4114 7042,4152 7126,4217 7096,4227|5250,4178 5294,4212 5408,4232 5476,4204 5546,4126 5597,4131 5710,4132 5693,4183 5779,4217 5863,4275 5998,4222 6008,4143 6047,4122 6155,4127 6188,4108 6237,4005 6352,3936 6417,3889 6522,3840 6655,3797 6652,3736 6622,3739 6575,3766 6559,3731 6475,3711 6455,3631 6398,3601 6319,3586 6298,3540 6223,3527 6121,3565 6112,3649 6038,3653 5923,3741 5844,3752 5733,3803 5662,3812 5618,3794 5551,3796 5480,3739 5392,3720 5374,3791 5388,3895 5310,3929 5336,3998 5269,4003 5292,4088 5386,4063 5474,4095 5401,4155 5372,4212 5292,4187 5281,4114 5250,4178|4857,2993 4801,3045 4800,3099 4769,3098 4785,3171 4733,3247 4611,3302 4542,3397 4565,3475 4615,3509 4608,3568 4542,3598 4477,3717 4423,3797 4442,3828 4411,3943 4479,3971 4495,3934 4546,3887 4614,3874 4651,3877 4769,3951 4806,3958 4836,3929 4801,3879 4863,3827 4888,3832 4920,3758 5015,3737 5084,3687 5226,3670 5383,3697 5392,3720 5480,3739 5551,3796 5618,3794 5662,3812 5733,3803 5844,3752 5923,3741 6038,3653 6112,3649 6121,3565 6080,3440 6053,3368 6096,3353 6054,3298 6086,3218 6094,3155 6170,3138 6178,3074 6087,2983 6137,2930 6177,2870 6273,2826 6276,2738 6323,2722 6332,2676 6187,2624 6150,2508 5962,2538 5853,2561 5740,2574 5697,2697 5649,2714 5572,2696 5472,2648 5349,2681 5248,2758 5152,2787 5085,2881 5012,3015 4958,2999 4894,3032 4857,2993|3572,3271 3584,3287 3582,3328 3607,3382 3661,3420 3645,3459 3600,3464 3591,3541 3615,3582 3642,3604 3669,3626 3674,3682 3707,3662 3817,3690 3870,3671 3952,3672 4067,3709 4121,3707 4235,3723 4184,3661 4129,3636 4138,3563 4101,3442 3879,3338 3683,3231 3572,3271|4651,3877 4614,3874 4574,3932 4530,3947 4500,3974 4479,3971 4440,4001 4366,4025 4375,4074 4358,4109 4497,4125 4518,4099 4556,4081 4536,4056 4589,4022 4561,3990 4603,3963 4648,3946 4651,3877|3179,5210 3216,5206 3241,5229 3272,5224 3375,5234 3439,5177 3414,5157 3422,5126 3502,5121 3538,5077 3663,5023 3739,5038 3801,4992 3859,4993 4007,4960 4008,4931 3967,4878 3990,4823 3974,4790 3877,4783 3826,4755 3822,4710 3743,4702 3676,4670 3582,4665 3496,4627 3501,4574 3473,4597 3441,4601 3370,4622 3344,4597 3330,4608 3174,4633 3168,4671 3075,4658 3038,4603 2960,4529 2915,4546 2868,4530 2823,4549 2849,4560 2866,4594 2893,4626 2886,4644 2907,4652 2917,4638 2976,4635 3002,4642 2984,4653 2956,4693 2942,4735 2905,4751 2912,4785 2867,4812 2826,4816 2752,4847 2686,4837 2662,4822 2620,4822 2595,4799 2521,4789 2487,4774 2440,4798 2376,4799 2314,4810 2271,4788 2264,4815 2209,4842 2228,4883 2256,4909 2278,4903 2252,4948 2343,5031 2392,5042 2403,5071 2353,5158 2401,5162 2455,5189 2533,5191 2634,5183 2745,5159 2824,5157 2862,5143 2899,5160 2925,5137 3016,5142 3056,5132 3062,5182 3093,5204 3179,5210|1698,4812 1690,4771 1634,4771 1653,4750 1620,4685 1601,4668 1514,4666 1463,4643 1381,4651 1238,4677 1215,4712 1116,4694 1105,4675 1044,4689 993,4692 948,4710 963,4735 990,4758 1040,4730 1054,4757 1143,4752 1214,4770 1262,4767 1293,4747 1303,4764 1288,4829 1324,4842 1360,4888 1434,4856 1490,4896 1525,4904 1603,4873 1650,4879 1696,4860 1698,4812|2209,4842 2264,4815 2271,4788 2210,4767 2163,4699 2102,4632 2022,4613 1960,4617 1883,4591 1846,4576 1763,4595 1688,4638 1656,4650 1637,4684 1653,4750 1634,4771 1690,4771 1698,4812 1749,4787 1786,4776 1870,4788 1878,4808 1917,4811 1966,4827 2024,4833 2047,4856 2080,4862 2187,4832 2209,4842|2662,4822 2686,4837 2752,4847 2826,4816 2867,4812 2912,4785 2905,4751 2942,4735 2956,4693 2991,4667 3002,4642 2976,4635 2917,4638 2907,4652 2886,4644 2893,4626 2866,4594 2849,4560 2823,4549 2805,4594 2816,4637 2813,4681 2755,4741 2723,4783 2692,4812 2662,4822|2823,4549 2868,4530 2915,4546 2960,4529 2963,4504 2914,4482 2884,4491 2856,4371 2797,4381 2724,4418 2607,4394 2557,4369 2410,4374 2333,4390 2294,4382 2266,4423 2247,4441 2271,4458 2246,4470 2215,4448 2156,4477 2148,4518 2087,4542 2076,4573 2022,4613 2102,4632 2163,4699 2210,4767 2271,4788 2314,4810 2376,4799 2440,4798 2487,4774 2521,4789 2595,4799 2620,4822 2662,4822 2692,4812 2723,4783 2755,4741 2813,4681 2816,4637 2805,4594 2823,4549|1412,5376 1435,5325 1407,5298 1444,5262 1469,5209 1461,5175 1502,5111 1457,5100 1431,5112 1406,5093 1334,5073 1297,5048 1224,5027 1242,4997 1252,4955 1303,4931 1360,4888 1324,4842 1288,4829 1303,4764 1293,4747 1262,4767 1214,4770 1143,4752 1054,4757 1040,4730 990,4758 959,4753 852,4783 832,4761 747,4762 759,4833 810,4902 666,4920 619,4946 624,4990 604,5013 616,5080 599,5185 659,5185 684,5223 709,5314 691,5348 710,5369 794,5375 812,5353 880,5402 857,5440 853,5496 928,5483 992,5498 994,5460 1095,5436 1094,5401 1196,5420 1252,5447 1365,5408 1412,5376|2266,4423 2294,4382 2333,4390 2410,4374 2557,4369 2607,4394 2724,4418 2797,4381 2856,4371 2804,4329 2767,4258 2800,4201 2714,4214 2612,4183 2611,4133 2520,4123 2449,4158 2369,4131 2295,4134 2288,4200 2238,4232 2255,4246 2244,4258 2260,4290 2299,4321 2250,4364 2241,4401 2266,4423|2629,3530 2616,3500 2472,3492 2351,3528 2370,3571 2425,3537 2503,3542 2577,3535 2629,3530|2295,4134 2369,4131 2449,4158 2520,4123 2611,4133 2612,4183 2660,4156 2629,4094 2606,4082 2545,4085 2493,4095 2371,4069 2441,4012 2390,3996 2334,3996 2281,4048 2263,4026 2285,3966 2335,3919 2297,3897 2353,3851 2403,3822 2404,3766 2312,3792 2341,3741 2277,3731 2315,3642 2249,3641 2167,3684 2130,3764 2112,3831 2073,3877 2022,3934 2015,3962 2062,4011 2067,4044 2100,4058 2102,4084 2167,4093 2206,4115 2260,4113 2276,4130 2295,4134|4477,3717 4429,3700 4394,3726 4278,3739 4235,3723 4121,3707 4067,3709 3952,3672 3870,3671 3817,3690 3707,3662 3674,3682 3669,3626 3642,3604 3615,3582 3578,3627 3616,3665 3555,3657 3471,3680 3403,3622 3251,3611 3170,3664 3062,3668 3039,3626 2970,3614 2873,3668 2764,3666 2705,3765 2632,3821 2680,3899 2617,3946 2728,4042 2882,4046 2924,4122 3115,4109 3235,4174 3351,4202 3517,4204 3691,4134 3835,4095 3951,4110 4037,4101 4155,4154 4262,4158 4358,4109 4375,4074 4366,4025 4440,4001 4479,3971 4411,3943 4442,3828 4423,3797 4477,3717 4477,3717|2612,4183 2714,4214 2800,4201 2812,4162 2899,4130 2881,4105 2762,4100 2719,4069 2636,4015 2604,4062 2629,4094 2660,4156 2612,4183|2102,4084 2100,4058 2067,4044 2062,4011 2015,3962 1998,3969 1996,3992 1941,4025 1932,4073 1940,4141 1954,4172 1937,4188 1930,4220 1974,4269 1980,4250 2007,4259 2028,4232 2052,4222 2059,4186 2046,4152 2061,4109 2102,4084|1656,4650 1688,4638 1763,4595 1846,4576 1883,4591 1907,4552 1939,4524 1901,4486 1855,4508 1786,4507 1700,4523 1653,4521 1632,4500 1596,4523 1575,4482 1624,4435 1646,4404 1692,4367 1730,4345 1767,4303 1856,4265 1845,4248 1751,4285 1693,4321 1602,4351 1517,4424 1538,4432 1492,4474 1490,4508 1426,4523 1395,4480 1366,4514 1368,4548 1441,4547 1460,4563 1494,4547 1533,4545 1532,4573 1567,4583 1577,4624 1656,4650|959,4753 948,4710 993,4692 1044,4689 1036,4648 992,4631 918,4644 897,4604 849,4601 832,4616 776,4582 727,4578 684,4599 650,4643 602,4627 604,4673 677,4729 674,4754 719,4745 747,4762 832,4761 852,4783 959,4753|-903,4188 -867,4213 -826,4228 -801,4179 -742,4179 -725,4192 -667,4188 -639,4138 -685,4111 -686,4033 -703,4018 -707,3971 -750,3963 -710,3903 -737,3837 -703,3808 -717,3780 -754,3743 -745,3710 -786,3684 -838,3698 -890,3687 -875,3765 -884,3827 -929,3836 -953,3874 -945,3939 -905,3976 -898,4016 -877,4076 -879,4118 -899,4154 -903,4188|-745,3710 -754,3743 -717,3780 -703,3808 -737,3837 -710,3903 -750,3963 -707,3971 -703,4018 -686,4033 -685,4111 -639,4138 -667,4188 -725,4192 -742,4179 -801,4179 -826,4228 -867,4213 -903,4188 -898,4259 -939,4303 -798,4375 -675,4357 -541,4357 -435,4340 -352,4346 -190,4342 -150,4303 34,4258 70,4280 183,4234 299,4247 304,4189 209,4123 81,4101 72,4068 11,4012 -28,3931 11,3874 -47,3829 -68,3764 -144,3744 -215,3667 -342,3666 -437,3668 -500,3632 -538,3595 -587,3603 -624,3637 -652,3694 -745,3710|8026,4235 8018,4292 8087,4318 7997,4492 8195,4532 8246,4554 8318,4733 8516,4700 8572,4745 8577,4846 8660,4855 8736,4921 8775,4930 8801,4860 8885,4807 9028,4769 9097,4689 9059,4572 9095,4529 9213,4512 9348,4498 9469,4435 9531,4424 9576,4332 9635,4273 9745,4275 9952,4252 10085,4266 10183,4251 10331,4191 10452,4191 10496,4160 10613,4213 10774,4248 10924,4252 11041,4287 11113,4341 11183,4374 11167,4407 11135,4446 11187,4510 11244,4501 11346,4481 11446,4534 11599,4573 11672,4639 11742,4667 11887,4681 11966,4669 11977,4705 11887,4775 11806,4807 11730,4770 11631,4785 11574,4773 11549,4814 11619,4913 11668,4989 11788,4951 11929,5014 11928,5058 12018,5164 12074,5196 12073,5252 12018,5275 12100,5325 12225,5343 12357,5346 12507,5316 12595,5279 12656,5178 12694,5135 12729,5074 12766,4976 12940,4944 13058,4873 13099,4779 13251,4779 13337,4818 13503,4848 13450,4758 13411,4721 13377,4612 13310,4514 13188,4532 13103,4497 13129,4411 13114,4293 13063,4290 13064,4240 12999,4299 12960,4242 12805,4199 12821,4147 12734,4150 12687,4182 12618,4111 12508,4057 12427,3993 12287,3964 12213,3917 12105,3890 12159,3936 12138,3975 12217,4042 12164,4095 12077,4059 11964,3990 11902,3925 11804,3920 11753,3874 11806,3806 11888,3790 11891,3745 11970,3716 12082,3787 12171,3748 12236,3745 12252,3693 12110,3665 12064,3611 11966,3561 11915,3491 12023,3436 12062,3338 12123,3246 12191,3169 12189,3095 12126,3068 12150,3014 12209,2983 12194,2902 12168,2823 12113,2814 12040,2705 11959,2574 11866,2455 11728,2362 11589,2278 11476,2267 11415,2222 11381,2255 11324,2205 11184,2155 11079,2140 11044,2034 10989,2028 10963,2101 10986,2140 10852,2172 10805,2155 10704,2181 10657,2222 10673,2279 10581,2298 10533,2335 10448,2282 10350,2270 10271,2271 10217,2246 10165,2232 10180,2117 10127,2120 10118,2144 10115,2185 10042,2156 9998,2174 9924,2212 9953,2295 9890,2314 9866,2406 9760,2390 9772,2508 9867,2592 9871,2674 9868,2751 9825,2775 9791,2834 9733,2826 9625,2841 9659,2883 9612,2945 9540,2903 9457,2928 9341,2864 9250,2790 9170,2777 9126,2804 9073,2806 9002,2830 8948,2804 8881,2730 8873,2809 8812,2788 8695,2797 8582,2820 8501,2864 8423,2884 8390,2932 8334,2946 8233,3012 8153,3042 8111,3018 7972,3088 7874,3152 7846,3262 7918,3248 7921,3299 7881,3351 7891,3432 7784,3549 7619,3590 7590,3667 7516,3713 7498,3742 7483,3799 7486,3838 7426,3861 7393,3851 7368,3943 7396,3966 7382,3989 7478,4037 7547,4056 7653,4043 7690,4107 7819,4119 7854,4158 8012,4212 8026,4235|1044,4689 1105,4675 1116,4694 1215,4712 1238,4677 1381,4651 1370,4602 1394,4559 1314,4574 1233,4538 1238,4489 1226,4460 1259,4409 1353,4359 1403,4276 1514,4196 1593,4196 1617,4174 1589,4154 1679,4118 1752,4088 1838,4036 1848,4017 1829,3981 1774,4028 1687,4044 1645,3980 1717,3942 1705,3890 1664,3884 1610,3799 1568,3791 1569,3821 1589,3875 1611,3896 1572,3954 1541,4005 1500,4017 1470,4060 1406,4079 1363,4119 1289,4125 1211,4170 1119,4236 1051,4293 1020,4392 970,4404 889,4437 843,4423 785,4377 744,4369 755,4413 701,4425 675,4503 710,4533 680,4571 684,4599 727,4578 776,4582 832,4616 849,4601 897,4604 918,4644 992,4631 1036,4648 1044,4689|1476,3814 1552,3823 1516,3744 1531,3713 1510,3662 1434,3700 1383,3710 1243,3761 1257,3813 1374,3803 1476,3814|871,4090 921,4121 981,4050 967,3918 921,3924 881,3891 843,3917 839,4038 816,4095 871,4090|4640,4186 4669,4183 4737,4122 4782,4115 4799,4141 4858,4181 4911,4128 4962,4057 5008,4053 5039,4026 4957,4018 4940,3940 4922,3905 4886,3882 4888,3832 4863,3827 4801,3879 4836,3929 4806,3958 4769,3951 4651,3877 4648,3946 4603,3963 4561,3990 4589,4022 4536,4056 4556,4081 4518,4099 4497,4125 4522,4141 4596,4112 4650,4106 4664,4118 4615,4172 4640,4186|4614,3874 4546,3887 4495,3934 4479,3971 4500,3974 4530,3947 4574,3947 4614,3874|3996,4343 4008,4355 4092,4338 4239,4322 4376,4274 4393,4255 4454,4271 4547,4250 4578,4209 4640,4186 4615,4172 4664,4118 4650,4106 4596,4112 4522,4141 4497,4125 4358,4109 4262,4158 4155,4154 4170,4196 4145,4265 4088,4301 4032,4313 3996,4343|1381,4651 1463,4643 1514,4666 1601,4668 1620,4685 1656,4650 1577,4624 1567,4583 1532,4573 1533,4545 1494,4547 1460,4563 1441,4547 1372,4550 1394,4559 1370,4602 1381,4651|2256,4909 2228,4883 2209,4842 2187,4832 2080,4862 2047,4856 2024,4833 1977,4820 1917,4811 1878,4808 1870,4788 1786,4776 1749,4787 1698,4812 1688,4847 1710,4882 1755,4880 1789,4890 1810,4904 1817,4927 1840,4932 1855,4950 1885,4950 1932,4957 1983,4922 2042,4943 2089,4933 2161,4947 2256,4909|1502,5111 1549,5078 1624,5070 1618,5042 1672,5022 1687,5047 1755,5036 1765,5005 1839,4999 1885,4950 1855,4950 1840,4932 1817,4927 1810,4904 1791,4900 1755,4880 1710,4882 1696,4860 1650,4879 1603,4873 1525,4904 1490,4896 1434,4856 1360,4888 1303,4931 1252,4955 1242,4997 1224,5027 1297,5048 1334,5073 1406,5093 1431,5112 1457,5100 1502,5111|3643,1442 3632,1482 3675,1629 3685,1696 3717,1726 3790,1743 3841,1800 3899,1684 3927,1592 3981,1544 4118,1449 4173,1392 4228,1334 4259,1300 4308,1270 4278,1246 4235,1254 4201,1287 4160,1345 4116,1377 4090,1412 4003,1452 3934,1453 3910,1474 3851,1451 3791,1496 3759,1421 3643,1442|5200,1900 5278,1735 5311,1665 5239,1638 5219,1594 5217,1560 5117,1518 4957,1471 4868,1400 4824,1395 4794,1401 4735,1359 4672,1340 4588,1335 4563,1329 4541,1303 4514,1295 4499,1270 4449,1272 4418,1259 4348,1264 4322,1322 4325,1377 4309,1406 4289,1480 4260,1521 4281,1526 4270,1572 4282,1591 4278,1635 4322,1667 4312,1709 4338,1758 4379,1732 4406,1741 4522,1743 4540,1733 4637,1723 4675,1728 4700,1695 4747,1712 4818,1817 4912,1862 5200,1900|3496,2936 3607,2920 3650,2951 3674,2987 3750,3000 3767,3034 3800,3051 3700,3151 3900,3201 3920,3216 4040,3189 4189,3119 4471,2918 4657,2910 4746,2900 4771,2853 4842,2855 4881,2769 4930,2746 4947,2711 5015,2669 5021,2628 5011,2594 5024,2561 5053,2533 5066,2500 5081,2475 5111,2456 5139,2463 5158,2425 5162,2401 5200,2300 5501,2250 5521,2271 5567,2200 5500,2000 5200,1900 4912,1862 4818,1817 4747,1712 4700,1695 4675,1728 4637,1723 4540,1733 4522,1743 4406,1741 4379,1732 4338,1758 4312,1709 4322,1667 4278,1635 4265,1677 4235,1708 4227,1747 4175,1783 4122,1867 4094,1949 4025,2017 3980,2034 3914,2129 3902,2199 3907,2258 3849,2369 3802,2408 3748,2429 3715,2486 3721,2508 3693,2560 3664,2583 3625,2657 3564,2738 3513,2806 3463,2806 3479,2861 3483,2896 3496,2936|3273,3514 3295,3539 3367,3537 3458,3567 3390,3525 3397,3506 3368,3502 3346,3510 3319,3517 3292,3509 3273,3514|3273,3514 3292,3509 3319,3517 3346,3510 3368,3502 3387,3509 3400,3498 3298,3457 3249,3470 3226,3510 3273,3514|-217,3517 -179,3453 -173,3392 -139,3286 -112,3265 -131,3226 -262,3209 -307,3172 -365,3164 -369,3090 -486,3050 -524,3000 -606,2973 -706,2958 -867,2884 -867,2766 -879,2712 -941,2709 -974,2686 -1019,2686 -1055,2699 -1139,2688 -1172,2610 -1203,2603 -1250,2477 -1389,2369 -1422,2231 -1463,2186 -1475,2150 -1700,2142 -1697,2189 -1659,2216 -1626,2268 -1633,2302 -1598,2372 -1543,2436 -1509,2452 -1482,2510 -1480,2564 -1444,2625 -1377,2662 -1314,2764 -1262,2804 -1169,2815 -1090,2883 -1040,2910 -956,2993 -981,3118 -943,3204 -930,3256 -866,3324 -765,3370 -691,3411 -624,3515 -593,3576 -519,3576 -459,3533 -364,3540 -260,3518 -217,3517|3687,2200 3290,2200 2902,2200 2500,2200 2500,2568 2500,2924 2470,3004 2496,3066 2480,3109 2516,3157 2650,3159 2746,3132 2845,3103 2891,3087 2968,3119 3010,3147 3098,3156 3169,3143 3196,3093 3219,3126 3299,3102 3377,3097 3427,3122 3482,2976 3492,2950 3464,2910 3443,2834 3415,2782 3392,2765 3359,2797 3314,2842 3242,2985 3273,2871 3335,2770 3410,2614 3447,2560 3480,2503 3569,2393 3549,2375 3553,2310 3669,2220 3687,2200|2500,2200 2500,2000 2385,2000 2384,1958 1985,2150 1586,2341 1485,2286 1414,2249 1358,2304 1200,2347 1156,2410 1077,2456 1030,2438 995,2494 991,2537 932,2609 972,2651 963,2714 976,2769 968,2814 986,2896 981,2942 948,3031 997,3054 1006,3096 995,3138 1064,3176 1094,3208 1143,3237 1149,3314 1266,3279 1308,3288 1392,3271 1525,3227 1571,3138 1661,3118 1802,3076 1909,3027 1957,3053 2005,3099 1982,3175 2013,3224 2085,3271 2154,3284 2290,3264 2324,3219 2361,3219 2393,3202 2492,3190 2516,3157 2480,3109 2496,3066 2470,3004 2500,2924 2500,2568 2500,2200|4779,800 4496,500 4366,496 4277,425 4213,423 4186,392 4117,392 4077,426 3985,384 3956,342 3889,350 3867,362 3844,359 3812,360 3686,445 3616,445 3582,478 3582,534 3530,551 3471,659 3425,683 3408,723 3357,771 3295,778 3329,835 3383,838 3397,868 3396,958 3426,1063 3473,1091 3483,1132 3526,1208 3586,1258 3627,1356 3643,1442 3759,1421 3791,1496 3851,1451 3910,1474 3934,1453 4003,1452 4090,1412 4116,1377 4160,1345 4201,1287 4235,1254 4200,1210 4166,1163 4174,1136 4176,1105 4231,1103 4255,1111 4278,1093 4256,1057 4293,1002 4330,954 4368,918 4695,800 4779,800|4235,1254 4278,1246 4308,1270 4332,1239 4329,1197 4272,1174 4315,1146 4278,1093 4255,1111 4231,1103 4176,1105 4174,1136 4166,1163 4200,1210 4235,1254|4895,1141 4894,1098 4894,997 4894,945 4849,884 4779,800 4695,800 4368,918 4330,954 4293,1002 4256,1057 4278,1093 4315,1146 4347,1128 4367,1086 4412,1045 4461,1044 4556,1070 4665,1082 4753,1113 4802,1119 4838,1138 4895,1141 4895,1141|1856,4265 1767,4303 1730,4345 1692,4367 1646,4404 1624,4435 1575,4482 1596,4523 1632,4500 1653,4521 1700,4523 1786,4507 1855,4508 1901,4486 1937,4486 1912,4442 1960,4404 1945,4357 1922,4352 1903,4343 1871,4320 1856,4265|2238,4232 2288,4200 2295,4134 2276,4130 2260,4113 2206,4115 2167,4093 2102,4084 2061,4109 2046,4152 2059,4186 2076,4205 2135,4221 2158,4225 2192,4230 2238,4232|1883,4591 1960,4617 2022,4613 2076,4573 2087,4542 2148,4518 2156,4477 2215,4448 2246,4470 2271,4458 2247,4441 2266,4423 2241,4401 2250,4364 2299,4321 2260,4290 2244,4258 2255,4246 2238,4232 2192,4230 2158,4225 2166,4244 2178,4268 2144,4286 2114,4307 2096,4313 2081,4327 2064,4322 2050,4288 2026,4281 1996,4311 1963,4321 1948,4335 1922,4352 1945,4357 1960,4404 1912,4442 1937,4486 1901,4486 1939,4524 1907,4552 1883,4591|2007,4259 1980,4250 1974,4269 1930,4220 1937,4188 1916,4196 1888,4228 1845,4248 1856,4265 1871,4320 1903,4343 1922,4352 1948,4335 1963,4321 1996,4311 2034,4290 2007,4259|2059,4186 2052,4222 2028,4232 2007,4259 2026,4281 2050,4288 2064,4322 2081,4327 2096,4313 2114,4307 2127,4291 2163,4268 2166,4244 2154,4232 2135,4221 2076,4205 2072,4185 2059,4186|3083,351 2995,417 2972,460 2916,439 2870,446 2843,429 2798,441 2737,523 2721,555 2647,595 2621,655 2580,698 2512,750 2511,783 2457,823 2389,862 2419,873 2454,892 2479,981 2507,1027 2579,1041 2596,1014 2648,955 2675,947 2711,964 2783,960 2797,940 2897,940 2900,960 2952,979 2962,1008 3000,1029 3084,971 3135,981 3185,1053 3240,1108 3231,1168 3207,1197 3267,1202 3274,1225 3321,1218 3309,1144 3321,1072 3372,1033 3384,998 3382,948 3397,868 3383,838 3329,835 3295,778 3357,771 3408,723 3425,683 3471,659 3530,551 3462,485 3401,425 3339,379 3269,379 3188,356 3125,378 3083,351";
var V24GEO = null;
function v24GeoData(){
  if(V24GEO) return V24GEO;
  V24GEO = V24GEORAW.split('|').map(function(seg){
    return seg.split(' ').map(function(q){ var a = q.split(','); return [a[0] / 100, a[1] / 100]; });
  });
  return V24GEO;
}
var V24CITYGEO = {
  cairo:[31.24,30.04], damascus:[36.29,33.51], baghdad:[44.36,33.31], isfahan:[51.67,32.65],
  bukhara:[64.42,39.77], samarkand:[66.96,39.65], kairouan:[10.10,35.68], fez:[-5.00,34.03], cordoba:[-4.78,37.88]
};
var V24LOFF = {
  cairo:[0,17], damascus:[0,-16], baghdad:[0,17], isfahan:[0,-13], bukhara:[0,17],
  samarkand:[0,-13], kairouan:[0,17], fez:[0,17], cordoba:[0,-13]
};
var V24CLAB = [
  ['مصر',30.0,26.6],['ليبيا',18.0,27.6],['الجزائر',2.0,27.2],['المغرب',-6.6,31.4],
  ['السعودية',45.2,24.0],['العراق',41.6,30.3],['إيران',56.2,32.2],['تركيا',33.2,39.4],
  ['سوريا',38.4,35.4],['السودان',30.0,16.2],['أفغانستان',63.0,33.6]
];
var V24SLAB = [
  ['البحر المتوسط',13.6,33.2],['البحر الأحمر',37.6,21.0],['البحر الأسود',34.4,43.2],
  ['بحر قزوين',50.6,41.6],['بحر العرب',62.0,19.0],['الأطلسي',-7.0,40.2]
];
var V24ROUTES = [
  ['cairo','damascus'],['damascus','baghdad'],['baghdad','isfahan'],['isfahan','bukhara'],
  ['bukhara','samarkand'],['damascus','kairouan'],['kairouan','fez'],['fez','cordoba']
];
function v24Merc(lat){ return Math.log(Math.tan(Math.PI/4 + lat*Math.PI/360)) * 180 / Math.PI; }
function v24Proj(W,H){
  var lon0 = -14, lon1 = 76, lat0 = 16, lat1 = 47;
  var y0 = v24Merc(lat0), y1 = v24Merc(lat1);
  var sx = lon1 - lon0, sy = y1 - y0;
  var s = Math.min(W/sx, H/sy) * 1.06;
  var ox = (W - sx*s)/2, oy = (H - sy*s)/2;
  return { s:s, x:function(lon){ return ox + (lon - lon0)*s; }, y:function(lat){ return oy + (y1 - v24Merc(lat))*s; } };
}
function v24Esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function v24MapSvg(W,H){
  var p = v24Proj(W,H);
  var sc = Math.max(.78, Math.min(1.15, p.s/4.95));
  var out = [];
  out.push('<svg class="geomap" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg">');
  var land = v24GeoData().map(function(ring){
    var d = '';
    for(var i=0;i<ring.length;i++){ d += (i ? 'L' : 'M') + p.x(ring[i][0]).toFixed(1) + ' ' + p.y(ring[i][1]).toFixed(1); }
    return '<path class="land" d="' + d + 'z"/>';
  }).join('');
  out.push('<g>' + land + '</g>');
  out.push('<g>' + V24CLAB.map(function(l){
    return '<text class="clab" x="' + p.x(l[1]).toFixed(1) + '" y="' + p.y(l[2]).toFixed(1) + '" font-size="' + (9*sc).toFixed(1) + '" text-anchor="middle">' + l[0] + '</text>';
  }).join('') + '</g>');
  out.push('<g>' + V24SLAB.map(function(l){
    var sx = Math.max(34, Math.min(W - 34, p.x(l[1]) + (l[3]||0)*W));
    var sy = Math.max(12, Math.min(H - 28, p.y(l[2]) + (l[4]||0)*H));
    return '<text class="slab" x="' + sx.toFixed(1) + '" y="' + sy.toFixed(1) + '" font-size="' + (8.8*sc).toFixed(1) + '" text-anchor="middle">' + l[0] + '</text>';
  }).join('') + '</g>');
  var routes = V24ROUTES.map(function(r){
    var a = V24CITYGEO[r[0]], b = V24CITYGEO[r[1]];
    if(!a || !b) return '';
    return '<line class="route" x1="' + p.x(a[0]).toFixed(1) + '" y1="' + p.y(a[1]).toFixed(1) + '" x2="' + p.x(b[0]).toFixed(1) + '" y2="' + p.y(b[1]).toFixed(1) + '"/>';
  }).join('');
  out.push('<g>' + routes + '</g>');

  var cities = '';
  (typeof eraCities === 'function' ? eraCities() : []).forEach(function(c){
    var g = V24CITYGEO[c.id]; if(!g) return;
    var x = p.x(g[0]), y = p.y(g[1]);
    var off = V24LOFF[c.id] || [0, 15];
    var lx = Math.max(46, Math.min(W - 46, x + off[0]*sc));
    var ly = y + off[1]*sc;
    cities += '<g class="node city" id="city-' + c.id + '" data-id="' + c.id + '" tabindex="0" role="button" aria-label="' + v24Esc(c.name) + '">' +
      '<circle class="halo" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (10*sc).toFixed(1) + '"/>' +
      '<circle class="hit" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="17" fill="#000" opacity="0"/>' +
      '<circle class="dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (3.5*sc).toFixed(1) + '"/>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (1.4*sc).toFixed(1) + '" fill="#0d0906"/>' +
      '<g class="bdchip"><rect x="' + (x - 6.5).toFixed(1) + '" y="' + (y - 20).toFixed(1) + '" width="13" height="13" rx="4"/></g>' +
      '<g class="badge" transform="translate(' + (x - 5.5).toFixed(1) + ',' + (y - 19).toFixed(1) + ')"></g>' +
      '<text class="cname" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" font-size="' + (10.4*sc).toFixed(1) + '" text-anchor="middle">' + v24Esc(c.name) + '</text>' +
    '</g>';
  });
  out.push('<g>' + cities + '</g>');
  out.push('</svg>');
  return { svg: out.join(''), proj: p };
}

function buildMap(){
  var inner = document.getElementById('mapInner');
  if(!inner) return;
  var wrap = document.getElementById('mapWrap');
  if(!wrap || !wrap.clientWidth || !wrap.clientHeight) return;
  var W = Math.round(wrap.clientWidth);
  var H = Math.round(wrap.clientHeight);
  if(W < 240 || H < 90) return;
  var r = v24MapSvg(W, H);
  inner.innerHTML = r.svg;
  Object.keys(V24CITYGEO).forEach(function(id){
    var c = CITY[id]; if(!c) return;
    var g = V24CITYGEO[id];
    c.x = r.proj.x(g[0]) / W * 100;
    c.y = r.proj.y(g[1]) / H * 100;
  });
  Array.prototype.forEach.call(inner.querySelectorAll('.node.city'), function(g){
    var go = function(e){ if(e){ e.stopPropagation(); } S.sel = g.getAttribute('data-id'); try{ save(); }catch(err){} renderMap(); };
    g.addEventListener('click', go);
    g.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(e); } });
  });
  var e = (typeof curEra === 'function') ? curEra() : null;
  if(e && e.mystery){
    var mb = document.createElement('button');
    mb.className = 'node mystery'; mb.dataset.id = 'era:' + e.id;
    mb.style.left = (e.mystery.x || 20) + '%'; mb.style.top = (e.mystery.y || 86) + '%';
    var q = document.createElement('span'); q.className = 'myst'; q.textContent = '؟';
    var lb = document.createElement('span'); lb.className = 'nlbl'; lb.textContent = 'مجهولة';
    mb.appendChild(q); mb.appendChild(lb);
    mb.onclick = function(){ S.sel = 'era:' + e.id; save(); renderMap(); };
    inner.appendChild(mb);
  }
  mapBuilt = true;
  if(typeof geoBuild === 'function') geoBuild();
}
function drawMapLines(){ var cv = document.getElementById('mapLines'); if(cv) cv.style.display = 'none'; }

(function(){
  if(typeof V22_DIST !== 'undefined' && V22_DIST && V22_DIST.forEach){
    V22_DIST.forEach(function(d){ d.dx = Math.round(d.dx * 0.5); d.dy = Math.round(d.dy * 0.5); });
  }
})();

var v24LastW = 0, v24LastH = 0;
function v24CheckMap(){
  var w = document.getElementById('mapWrap');
  if(!w || !w.clientWidth || !w.clientHeight) return;
  if(Math.abs(w.clientWidth - v24LastW) < 3 && Math.abs(w.clientHeight - v24LastH) < 3) return;
  v24LastW = w.clientWidth; v24LastH = w.clientHeight;
  mapBuilt = false;
  try{ renderMap(); }catch(e){}
}
window.addEventListener('resize', v24CheckMap);
if(window.ResizeObserver){
  try{
    var v24ro = new ResizeObserver(function(){ v24CheckMap(); });
    var mw = document.getElementById('mapWrap');
    if(mw) v24ro.observe(mw);
  }catch(e){}
}
document.addEventListener('click', function(e){
  var t = e.target;
  if(t && t.closest && t.closest('#navSeven')){ setTimeout(v24CheckMap, 60); setTimeout(v24CheckMap, 260); }
}, true);

/* ================= v24 · شاشة السؤال: الوحش + الحركات + الإرهاق + الهزيمة ================= */
function aSheet(){
  var sh = document.getElementById('actSheet');
  if(sh) return sh;
  sh = document.createElement('div');
  sh.className = 'sheet'; sh.id = 'actSheet';
  sh.innerHTML = '<div class="v24vig"></div><div class="v24red" id="v24red"></div>' +
    '<div class="v24tired" id="v24tired">محتاج راحة · دمك واطي</div>' +
    '<div class="box">' +
      '<div class="btstage" id="btStage">' +
        '<div class="btsbar">' +
          '<div class="btsb"><span class="btsbn">دم الطالب (التركيز)</span><b id="actHpV">١٠٠٪</b><div class="btsbt p"><i id="actPhp" style="width:100%"></i></div></div>' +
        '<div class="btvs">VS</div>' +
          '<div class="btsb"><span class="btsbn">دم الوحش (القوة)</span><b id="actPhpV">—</b><div class="btsbt"><i id="actHp" style="width:100%"></i></div></div>' +
        '</div>' +
        '<div class="btarena">' +
          '<div class="btsky"></div><div class="bthz"></div><div class="btgr"></div>' +
          '<div class="bthero" id="btHero">' + v24SprSvg('hero', 4) + '</div>' +
          '<div class="mobspr" id="actMob"><span class="flashw"></span><span class="v24dmg" id="v24dmg"></span></div>' +
          '<div class="btspark" id="btSpark"></div>' +
        '</div>' +
      '</div>' +
      '<div class="v24head"><div class="v24headl">' +
        '<div class="doc-head"><span class="doc-kind" id="actKind">فعل</span><span class="doc-lesson" id="actFrom"></span></div>' +
        '<div class="lvlrow"><span class="lvlbadge" id="actName">—</span></div>' +
      '</div></div>' +
      '<div id="actExtra"></div>' +
      '<div class="btq" id="actQ">—</div>' +
      '<div id="actOpts"></div>' +
      '<div class="feedback" id="actFb"></div>' +
      '<button class="btn ghost block" id="actClose" style="margin-top:8px">انسحاب</button>' +
    '</div>';
  document.body.appendChild(sh);
  sh.addEventListener('click', function(e){ if(e.target.id === 'actSheet') actEnd(true); });
  return sh;
}

function v24MobSet(id){
  var el = document.getElementById('actMob');
  if(!el) return;
  el.className = 'mobspr';
  el.innerHTML = v24SprSvg(id, 4) + '<span class="flashw"></span><span class="v24dmg" id="v24dmg"></span>';
  var stg = document.getElementById('btStage');
  if(stg) stg.classList.remove('fin','atk','hurt');
}

function v24BlurFor(f){
  if(f >= 100) return 0;
  if(f >= 60) return 0.6 * (100 - f) / 40;
  if(f >= 30) return 0.6 + 0.8 * (60 - f) / 30;
  if(f >= 15) return 1.4 + 1.3 * (30 - f) / 15;
  return 2.7 + 0.5 * (15 - f) / 15;
}
function v24Fat(){
  var sh = document.getElementById('actSheet');
  if(!sh || !S || !S.res) return;
  var f = Math.max(0, Math.min(100, S.res.health));
  var fat = (100 - f) / 100;
  var blur = v24BlurFor(f);
  if(ACT && ACT.dying) blur = 7;
  sh.style.filter = 'blur(' + blur.toFixed(2) + 'px) saturate(' + (1 - fat * 0.5).toFixed(2) + ')';
  var vg = sh.querySelector('.v24vig');
  if(vg){ vg.style.opacity = String(fat * 0.85); vg.classList.toggle('low', f < 20); }
  var t = document.getElementById('v24tired');
  if(t) t.classList.toggle('on', f < 20 && !(ACT && ACT.dying));
}

function v24Stage(cls){
  var st = document.getElementById('btStage');
  if(!st) return;
  st.classList.remove(cls); void st.offsetWidth; st.classList.add(cls);
  setTimeout(function(){ st.classList.remove(cls); }, 520);
}
function v24Bars(){
  try{
    if(!ACT) return;
    var hp=document.getElementById('actHp'), php=document.getElementById('actPhp'),
        hpv=document.getElementById('actHpV'), phpv=document.getElementById('actPhpV');
    if(hp) hp.style.width = Math.max(0,(ACT.hp/ACT.max)*100)+'%';
    if(php) php.style.width = Math.max(0,ACT.php)+'%';
    if(hpv) hpv.textContent = ar(Math.round(S.res.health))+'٪';
    if(phpv) phpv.textContent = ar(ACT.hp)+' من '+ar(ACT.max);
  }catch(e){}
}
function v24Hit(){
  var el = document.getElementById('actMob');
  if(!el) return;
  v24Stage('atk');
  setTimeout(v24Bars, 190);
  var d = document.getElementById('v24dmg');
  if(d){
    d.innerHTML = '٢٠';
    d.classList.remove('on'); void d.offsetWidth; d.classList.add('on');
  }

}

function v24Hurt(){
  var sh = document.getElementById('actSheet');
  if(!sh) return;
  v24Stage('hurt');
  sh.classList.remove('hurt'); void sh.offsetWidth; sh.classList.add('hurt');
  var f = document.getElementById('v24red');
  if(f){ f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
  setTimeout(v24Bars, 190);
  setTimeout(function(){ sh.classList.remove('hurt'); }, 470);
}

function v24Defeat(){
  if(!ACT || ACT.dying) return;
  ACT.dying = true;
  var sh = document.getElementById('actSheet');
  if(!sh) return;
  var line = document.getElementById('v24dead');
  if(!line){
    line = document.createElement('div');
    line.id = 'v24dead';
    line.textContent = 'دمك خلص، رجعت للمدينة';
    document.body.appendChild(line);
  }
  line.classList.add('on');
  var stg = document.getElementById('btStage');
  if(stg){ stg.classList.add('fin'); }
  var mob = document.getElementById('actMob');
  if(mob) mob.classList.add('win');
  try{
    var hv = document.getElementById('hpVal'), hf = document.getElementById('hpFill');
    if(hv) hv.textContent = '٠٪';
    if(hf) hf.style.width = '0%';
  }catch(e){}
  try{
    var st = aStore(); st.resume = st.resume || {};
    st.resume[ACT.doc.id + '|' + ACT.a.id] = { i: ACT.i, right: ACT.right, wrong: ACT.wrong, t: Date.now() };
    save();
  }catch(e){}
  v24Fat();
  var blk = document.getElementById('v24black');
  setTimeout(function(){ sh.classList.add('dying'); v24Fat(); }, 700);
  setTimeout(function(){ if(blk) blk.classList.add('on'); }, 1450);
  setTimeout(function(){
    try{ sh.classList.remove('on'); sh.classList.remove('dying'); sh.style.filter = ''; }catch(e){}
    var ln = document.getElementById('v24dead'); if(ln) ln.classList.remove('on');
    ACT = null;
    setTimeout(function(){ if(blk) blk.classList.remove('on'); }, 280);
    try{ showScreen('city'); }catch(e){}
    try{ if(typeof renderTop === 'function') renderTop(); }catch(e){}
  }, 2450);
}

function v24MonLevel(id){
  return null;
}
function v24Neutral(){
  try{
    if(!ACT||!ACT.a) return;
    var a=ACT.a;
    var lvl=(typeof a._lvl==='number'&&a._lvl>0)?a._lvl:v24MonLevel(a.id);
    var nm=document.getElementById('actName');
    if(nm) nm.textContent = (typeof lvl === 'number' && lvl > 0) ? ('وحش مستوى ' + ar(lvl)) : 'وحش مستوى ؟';
    var from=document.getElementById('actFrom');
    if(from&&ACT.doc) from.textContent=ACT.doc.title;
    var kind=document.getElementById('actKind');
    if(kind) kind.style.display='none';
  }catch(e){}
}
var _v24actStart = actStart;
actStart = function(action, doc){
  _v24actStart(action, doc);
  if(!ACT) return;
  v24MobSet(action.id);
  v24Neutral();
  try{
    var rs = (aStore().resume || {})[doc.id + '|' + action.id];
    if(rs && rs.i > 0 && rs.i < ACT.qs.length){
      ACT.i = rs.i;
      ACT.right = rs.right || 0;
      ACT.max = Math.max(1, ACT.qs.length - rs.i);
      ACT.hp = ACT.max;
      actRender();
    }
  }catch(e){}
  v24Fat();
};

var _v24actRender = actRender;
actRender = function(){ _v24actRender(); v24Neutral(); v24Fat(); };

var _v24actAnswer = actAnswer;
actAnswer = function(i, btn){
  var live = (ACT && !ACT.done);
  var right = live && (i === ACT.rightIdx);
  _v24actAnswer(i, btn);
  if(!live) return;
  if(right) v24Hit(); else v24Hurt();
  v24Fat();
  if(S && S.res && S.res.health <= 0 && ACT && !ACT.dying){
    setTimeout(v24Defeat, 430);
  }
};

var _v24actFinish = actFinish;
actFinish = function(){
  try{
    if(ACT && ACT.doc && ACT.a && ACT.hp <= 0){
      var st = aStore();
      if(st.resume) delete st.resume[ACT.doc.id + '|' + ACT.a.id];
      save();
    }
  }catch(e){}
  _v24actFinish();
};

(function(){
  if(!document.getElementById('v24black')){
    var d = document.createElement('div'); d.id = 'v24black';
    document.body.appendChild(d);
  }
})();


window.MADINA_TEACHER={apiUrl:"https://vocrgfaeemyacgmukkxp.supabase.co/functions/v1/teacher-api",classCode:""};

/* v25: قراءة المحتوى من السيرفر (Supabase REST) مع كاش وأوفلاين */
(function(){
  var BASE='https://vocrgfaeemyacgmukkxp.supabase.co';
  var KEY='sb_publishable_p_S4Zaqf6tDcTMt2QAx6nA_M0evM0Pl';
  var CK='madina_content_v1';
  var EP={
    docs:BASE+'/rest/v1/docs?select=id,slug,title,subject,grade,order_index,body,updated_at&status=eq.published&review_state=eq.approved&order=order_index.asc',
    questions:BASE+'/rest/v1/questions?select=id,doc_id,order_index,prompt,choices,answer_index,explanation,updated_at&status=eq.published&review_state=eq.approved&order=doc_id.asc,order_index.asc',
    monsters:BASE+'/rest/v1/monsters?select=slug,name,enabled,power,level,updated_at&enabled=eq.true'
  };
  function lsGet(){ try{ var s=localStorage.getItem(CK); return s?JSON.parse(s):null; }catch(e){ return null; } }
  function lsSet(o){ try{ localStorage.setItem(CK, JSON.stringify(o)); }catch(e){} }
  function arr(x){ return Object.prototype.toString.call(x)==='[object Array]'; }
  function stamp(docs,questions,monsters){
    var m='';
    (docs||[]).forEach(function(d){ if(d&&d.updated_at&&d.updated_at>m) m=d.updated_at; });
    (questions||[]).forEach(function(q){ if(q&&q.updated_at&&q.updated_at>m) m=q.updated_at; });
    (monsters||[]).forEach(function(x){ if(x&&x.updated_at&&x.updated_at>m) m=x.updated_at; });
    return m;
  }
  function qShape(q){
    var o={q:q.prompt||'', a:arr(q.choices)?q.choices:[], c:(typeof q.answer_index==='number'?q.answer_index:0), why:q.explanation||''};
    if(q.level) o.level=q.level;
    return o;
  }
  function apply(p){
    if(!p) return;
    var C=null;
    try{ if(typeof CONTENT!=='undefined' && CONTENT) C=CONTENT; }catch(e){ C=null; }
    if(!C) return;
    var D=arr(C.documents)?C.documents:(C.documents&&arr(C.documents.documents)?C.documents.documents:null);
    var byDoc={};
    (p.questions||[]).forEach(function(q){
      if(!q||!q.doc_id) return;
      var k=String(q.doc_id);
      (byDoc[k]=byDoc[k]||[]).push(q);
    });
    Object.keys(byDoc).forEach(function(k){
      byDoc[k].sort(function(a,b){ return (a.order_index||0)-(b.order_index||0); });
    });
    (p.docs||[]).forEach(function(row){
      if(!row) return;
      var key=row.slug||row.id; if(!key) return;
      key=String(key);
      var body=row.body;
      var list=byDoc[String(row.id)]||byDoc[key]||null;
      var target=null;
      if(D) for(var i=0;i<D.length;i++){ if(D[i]&&String(D[i].id)===key){ target=D[i]; break; } }
      if(target){
        if(typeof row.title==='string'&&row.title) target.title=row.title;
        if(typeof row.subject==='string'&&row.subject) target.subject=row.subject;
        if(arr(body)) target.body=body;
        else if(body&&typeof body==='object'){
          Object.keys(body).forEach(function(k){
            if(k==='id'||k==='questions') return;
            target[k]=body[k];
          });
        }
        if(list&&list.length) target.questions=list.map(qShape);
      } else if(D){
        var b=(body&&typeof body==='object'&&!arr(body))?body:{};
        var nd={};
        Object.keys(b).forEach(function(k){ if(k!=='questions') nd[k]=b[k]; });
        nd.id=key;
        nd.title=row.title||b.title||key;
        nd.subject=row.subject||b.subject||'';
        if(!nd.origin) nd.origin='curriculum';
        if(!nd.kind) nd.kind='عادية';
        if(arr(body)) nd.body=body;
        if(typeof nd.openCost!=='number') nd.openCost=10;
        if(!nd.cardId) nd.cardId='land-1';
        if(!nd.rarity) nd.rarity='common';
        nd.questions=(list||[]).map(qShape);
        nd.owned = nd.questions.length > 0;
        D.push(nd);
      }
    });
    var acts=(C.monsters&&arr(C.monsters.actions))?C.monsters.actions:null;
    if(acts) (p.monsters||[]).forEach(function(m){
      if(!m||!m.slug) return;
      for(var i=0;i<acts.length;i++){
        if(acts[i]&&String(acts[i].id)===String(m.slug)){
          if(typeof m.name==='string'&&m.name) acts[i].name=m.name;
          if(typeof m.power==='number'&&m.power>0) acts[i].hp=m.power;
          if(typeof m.level==='number'&&m.level>0) acts[i]._lvl=m.level;
          else acts[i]._lvl=null;
          break;
        }
      }
    });
  }
  function fetchJson(url){
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var opt={headers:{apikey:KEY,'Accept':'application/json'},cache:'no-store'};
    if(ctl) opt.signal=ctl.signal;
    var t=null;
    if(ctl) t=setTimeout(function(){ try{ctl.abort();}catch(e){} },8000);
    return fetch(url,opt).then(function(r){
      if(t) clearTimeout(t);
      if(!r.ok) throw new Error('http '+r.status);
      return r.json();
    });
  }
  var cached=lsGet();
  if(cached&&(cached.docs||cached.questions)){ try{ apply(cached); }catch(e){} }
  try{
    Promise.all([fetchJson(EP.docs),fetchJson(EP.questions),fetchJson(EP.monsters)]).then(function(res){
      var payload={v:stamp(res[0],res[1],res[2]),docs:res[0]||[],questions:res[1]||[],monsters:res[2]||[],saved_at:Date.now()};
      var changed=!cached||cached.v!==payload.v||((cached.docs||[]).length!==payload.docs.length)||((cached.monsters||[]).length!==payload.monsters.length)||((cached.questions||[]).length!==payload.questions.length);
      if(changed){ lsSet(payload); try{ apply(payload); }catch(e){} }
    }).catch(function(){});
  }catch(e){}
  window.madinaRefreshContent=function(){
    try{ localStorage.removeItem(CK); }catch(e){}
    return Promise.all([fetchJson(EP.docs),fetchJson(EP.questions),fetchJson(EP.monsters)]).then(function(res){
      var payload={v:stamp(res[0],res[1],res[2]),docs:res[0]||[],questions:res[1]||[],monsters:res[2]||[],saved_at:Date.now()};
      lsSet(payload);
      try{ apply(payload); }catch(e){}
      try{ if(typeof renderTop==='function') renderTop(); }catch(e){}
      try{ if(typeof renderCurriculum==='function') renderCurriculum(true); }catch(e){}
      try{ if(typeof renderBeasts==='function') renderBeasts(); }catch(e){}
      return payload;
    });
  };
  document.addEventListener('DOMContentLoaded', function(){
    var b=document.getElementById('menuRefresh');
    if(!b) return;
    b.onclick=function(){
      if(b.disabled) return;
      var old=b.textContent;
      b.disabled=true; b.textContent='بينزّل المحتوى…';
      function done(msg,ok){ b.disabled=false; b.textContent=old; if(typeof toast==='function') toast(msg, ok?'good':'bad'); }
      if(typeof window.madinaRefreshContent!=='function'){ done('التحديث مش متاح هنا', false); return; }
      window.madinaRefreshContent().then(function(p){
        done('اتحدّث · ' + ar((p.docs||[]).length) + ' وثيقة و' + ar((p.questions||[]).length) + ' سؤال', true);
      }).catch(function(){ done('التحديث فشل — اتأكد من النت وجرّب تاني', false); });
    };
  });
})();

