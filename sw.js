/* مدينة العلم — أوفلاين: كاش الصفحة والملفات الأساسية
   أول ما اللعبة تفتح مرة، بنخزّن الصفحة وملفاتها. لو النت قطع، الصفحة
   والوثائق اللي اتفتحت بتفتح من الكاش. أي تحديث جديد بياخد مكانه أول ما
   النت يرجع (network-first للصفحة). */
var CACHE = "madina-v3";
var CORE = [
  "madina-city.html",
  "assets/app.css",
  "assets/app1.js",
  "assets/app-study.js",
  "assets/app-week.js",
  "assets/study.css",
  "assets/content.js",
  "assets/madina-pixel-icons-3.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;   /* Supabase وأي API: سيبه للشبكة */

  /* الصفحة والكود: الشبكة الأول دايماً، ولو وقعت هات من الكاش
     (كده أي تحديث بيوصل من أول تحميل، والأوفلاين بيفضل شغال) */
  if (req.mode === "navigate" || /\.(html|js|css)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match("madina-city.html");
        });
      })
    );
    return;
  }

  /* الملفات: الكاش الأول وبعدين نحدّثه في الخلفية */
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
