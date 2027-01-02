/* 전 페이지 공통: 새 버전 자동 감지 → 이전 캐시 삭제 → 새 버전으로 다시 불러오기.
   이 페이지의 HTML·스크립트·스타일 파일 지문(ETag/Last-Modified)을 저장해 두고, 다르면 한 번만 새로고침.
   localStorage 의 편집 내용은 건드리지 않음. "캐시삭제" 버튼은 사용자 요청으로 없앰(다시 넣지 않는다). */
(function () {
  if (window.__ccLoaded) return; window.__ccLoaded = true;
  // 모바일 저장 미리보기(save-preview.js)와 새로고침 내용 유지(persist.js)를 같은 폴더에서 함께 불러옴
  (function () {
    var me = document.currentScript, base = me && me.src ? me.src.replace(/[^\/]*$/, "") : "/Editsoceur/";
    ["save-preview.js?v=5", "persist.js?v=4", "ps-organize.js?v=13"].forEach(function (f) { var t = document.createElement("script"); t.src = base + f; (document.head || document.documentElement).appendChild(t); });
  })();
  var KEY = "cc-sig:" + location.pathname;

  function clearAll() {
    var jobs = [];
    if ("serviceWorker" in navigator) jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); }));
    if (window.caches) jobs.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }));
    return Promise.all(jobs).catch(function (e) { console.error(e); });
  }

  // 이 페이지가 쓰는 같은 사이트의 파일 목록과 각 파일의 버전 표식
  function signature() {
    var urls = [location.href.split("?")[0].split("#")[0]];
    [].forEach.call(document.querySelectorAll("script[src],link[rel=stylesheet][href]"), function (n) {
      var u = new URL(n.getAttribute("src") || n.getAttribute("href"), location.href);
      if (u.origin === location.origin) urls.push(u.href.split("?")[0]);
    });
    return Promise.all(urls.map(function (u) {
      return fetch(u, { method: "HEAD", cache: "no-store" }).then(function (r) {
        return u + " " + (r.headers.get("etag") || "") + " " + (r.headers.get("last-modified") || "");
      }).catch(function () { return u; });
    })).then(function (a) { return a.join("|"); });
  }

  function check() {
    if (location.protocol === "file:" || /[?&]pf=1/.test(location.search)) return;   // 파일로 열었을 때는 확인할 수 없음
    signature().then(function (sig) {
      var old = localStorage.getItem(KEY);
      localStorage.setItem(KEY, sig);
      if (old !== null && old !== sig) {
        clearAll().then(function () {
          var q = location.search ? location.search + "&" : "?";
          location.replace(location.pathname + q + "_v=" + Date.now() + location.hash);
        });
      }
    }).catch(function () {});
  }

  if (document.readyState === "complete") check(); else window.addEventListener("load", check);
})();
