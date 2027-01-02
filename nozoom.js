/* 모든 페이지 공통: 두 번 터치·핀치·텍스트 입력 시 확대 방지 */
/* 이어붙인 영상의 틀(?pfs=번호): 페이지가 저장된 값을 읽을 때 '담을 때' 값을 대신 돌려줌(pagefilm.js 의 PFSNAP). 쓰기는 이 틀 안에만 남음 */
(function () {
  var q = /[?&]pfs=([^&]+)/.exec(location.search), Z = null;
  try { Z = q && parent !== window && parent.PFSNAP[decodeURIComponent(q[1])]; } catch (e) {}
  if (!Z) { if (!/[?&]pf=1/.test(location.search)) room(); return; }
  var P = Storage.prototype, G = P.getItem, W = P.setItem, D = P.removeItem, mem = {}, has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var mine = function (s, k) { return s === localStorage && !parent.PFLIVE.test(k); };
  P.getItem = function (k) { k = String(k); return mine(this, k) ? has(mem, k) ? mem[k] : has(Z.ls, k) ? Z.ls[k] : null : G.call(this, k); };
  P.setItem = function (k, v) { k = String(k); if (mine(this, k)) mem[k] = String(v); else W.call(this, k, v); };
  P.removeItem = function (k) { k = String(k); if (mine(this, k)) mem[k] = null; else D.call(this, k); };
  var O = IDBObjectStore.prototype, get = O.get, none = function () { return get.call(this, '\u0000'); };
  O.get = function (k) {
    var r = get.call(this, k), d = Z.db[this.transaction.db.name], v;
    v = d && d[this.name] && d[this.name][String(k)];
    try { if (v && window.structuredClone) v = structuredClone(v); } catch (e) {}
    Object.defineProperty(r, 'result', { get: function () { return v; } }); return r;
  };
  O.put = O.add = O.delete = O.clear = none;

  /* localStorage 는 모든 앱이 5MB 를 나눠 써서, 꽉 차면 저장이 조용히 실패했다(담은 화면·넣은 사진이 사라짐).
     지금 화면이 안 쓰는 큰 값은 IndexedDB(es-room)로 옮기고 자리에는 표시(MARK)만 남긴다. 그 값을 읽는 화면을 열면 되돌려 놓고 한 번 새로고침 */
  function room() {
    var P = Storage.prototype, G = P.getItem, W = P.setItem, D = P.removeItem, LS, MARK = '\u0001es-room', BIG = 20000, FULL = 1800000, GOAL = 1000000;
    try { LS = localStorage; G.call(LS, 'x'); } catch (e) { return; }
    var used = {}, pend = window.LSPEND = {}, busy = null, want = [], away = /^(pf|cc-sig)/, keep = /^(kin|pagefilm-)/, dbp = null;
    var raw = window.LSRAW = function (k) { return k in pend ? pend[k] : G.call(LS, k); };
    function db() { return dbp || (dbp = new Promise(function (ok, no) { var r = indexedDB.open('es-room', 1); r.onupgradeneeded = function () { r.result.createObjectStore('v'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; })); }
    function tx(mode, fn) { return db().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction('v', mode), q = fn(t.objectStore('v')); t.oncomplete = function () { ok(q.result); }; t.onerror = t.onabort = function () { no(t.error); }; }); }); }
    window.LSPARKED = function (k) { return tx('readonly', function (s) { return s.get(k); }); };
    window.LSMARK = MARK;
    function size() { var n = 0; for (var i = 0; i < LS.length; i++) { var k = LS.key(i); n += k.length + G.call(LS, k).length; } return n; }
    /* 다시 만들 수 있는 작은 그림·기록 */
    function dust() { var n = 0; Object.keys(LS).forEach(function (k) { if (away.test(k)) { n++; D.call(LS, k); } }); return n; }
    function flush() { var left = false; Object.keys(pend).forEach(function (k) { try { W.call(LS, k, pend[k]); delete pend[k]; } catch (e) { left = true; } }); return left; }
    function clear() {
      return busy || (busy = (async function () {
        var L = Object.keys(LS).filter(function (k) { return !used[k] && !keep.test(k) && G.call(LS, k).length > BIG; }).sort(function (a, b) { return G.call(LS, b).length - G.call(LS, a).length; });
        for (var i = 0; i < L.length && size() > GOAL; i++) {
          var k = L[i], v = G.call(LS, k); await tx('readwrite', function (s) { return s.put(v, k); });
          if (!used[k] && G.call(LS, k) === v) W.call(LS, k, MARK);
        }
        flush();
      })().catch(function (e) { console.warn('저장 공간을 비우지 못함', e); }).then(function () { busy = null; }));
    }
    async function bring() {
      var bad = false;
      for (var i = 0; i < want.length; i++) {
        var k = want[i], v = await tx('readonly', function (s) { return s.get(k); });
        if (v === undefined) { D.call(LS, k); continue; }
        try { W.call(LS, k, v); } catch (e) { dust(); await clear(); try { W.call(LS, k, v); } catch (e2) { bad = true; continue; } }
        await tx('readwrite', function (s) { return s.delete(k); });
      }
      if (bad) { document.documentElement.style.visibility = ''; return; }
      location.reload();
    }
    P.getItem = function (k) {
      if (this !== LS) return G.call(this, k); k = String(k); used[k] = 1;
      var v = raw(k); if (v !== MARK) return v;
      if (want.indexOf(k) < 0) { want.push(k); if (want.length === 1) { document.documentElement.style.visibility = 'hidden'; setTimeout(function () { bring().catch(function (e) { console.error(e); document.documentElement.style.visibility = ''; }); }, 0); } }
      return null;
    };
    P.setItem = function (k, v) {
      if (this !== LS) return W.call(this, k, v); k = String(k); v = String(v); used[k] = 1;
      if (want.length) return; /* 되돌리는 중: 처음 값으로 덮어쓰지 않게 */
      try { W.call(LS, k, v); delete pend[k]; return; } catch (e) {}
      if (away.test(k)) return;
      pend[k] = v; if (dust() && !flush()) return; clear();
    };
    P.removeItem = function (k) { if (this !== LS) return D.call(this, k); k = String(k); if (want.length) return; delete pend[k]; D.call(LS, k); };
    addEventListener('load', function () { setTimeout(function () { if (!want.length && size() > FULL) clear(); }, 800); });
  }
})();
(function () {
  // 1) 뷰포트: 확대/축소 금지
  var want = 'width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover';
  var vp = document.querySelector('meta[name=viewport]');
  if (!vp) { vp = document.createElement('meta'); vp.name = 'viewport'; (document.head || document.documentElement).appendChild(vp); }
  vp.content = want;

  // 2) 스타일: 핀치·두 번 터치 줌 끄기(pan만 허용), 입력칸 글자 16px 이상(iOS는 16px 미만이면 입력 시 확대)
  var s = document.createElement('style');
  s.textContent =
    'html,html *{touch-action:pan-x pan-y!important}' +
    'html,body{overflow-x:hidden;-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]),textarea,select,[contenteditable]{font-size:16px!important}';
  (document.head || document.documentElement).appendChild(s);

  // 3) 동작: 제스처(핀치) 차단, 두 손가락 이동 차단, 빠른 두 번 탭 차단(같은 자리일 때만), 더블클릭·Ctrl+휠·Ctrl+(+/-) 차단
  var o = { passive: false, capture: true };
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, o); });
  document.addEventListener('touchmove', function (e) { if (e.touches.length > 1) e.preventDefault(); }, o);
  document.addEventListener('dblclick', function (e) { e.preventDefault(); }, o);
  var last = 0, lx = 0, ly = 0;
  document.addEventListener('touchend', function (e) {
    if (e.touches.length || e.changedTouches.length > 1) return;
    var t = e.changedTouches[0], now = Date.now();
    if (now - last < 350 && Math.abs(t.clientX - lx) < 30 && Math.abs(t.clientY - ly) < 30) e.preventDefault();
    last = now; lx = t.clientX; ly = t.clientY;
  }, o);
  document.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, o);
  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && /^[-+=0]$/.test(e.key)) e.preventDefault(); }, o);
})();

/* 탭은 모든 화면에서 밑줄 모양(사용자 요청, Edit_video 와 같게) */
(function () {
  var T = ':is(.ps-seg,.sub-seg,.edit-tabs,.sc-seg)', B = 'html body ' + T + ' > button';
  var on = ':is(.on,.active,[aria-selected="true"],[aria-pressed="true"])';
  var st = document.createElement('style');
  st.textContent =
    'html body ' + T + '{display:flex!important;flex-wrap:nowrap!important;gap:0!important;padding:0!important;margin:4px 0 18px!important;background:none!important;border:0!important;border-bottom:1px solid #e4e4e9!important;border-radius:0!important;box-shadow:none!important;overflow-x:auto!important;scrollbar-width:none}' +
    'html body ' + T + '[hidden]{display:none!important}' +
    B + '{flex:1 0 auto!important;min-width:0;height:48px!important;padding:0 10px!important;margin:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#74757d!important;font-size:17px!important;font-weight:700!important;white-space:nowrap}' +
    B + on + '{color:#17171a!important;box-shadow:inset 0 -3px #e8457a!important}';
  (document.head || document.documentElement).appendChild(st);
})();

/* 메뉴 아이콘을 한 번 못 받으면(배포 직후·통신 끊김) 다시 받는다 */
(function(){
  function again(i){var n=+i.dataset.retry||0;if(n>=3)return;i.dataset.retry=n+1;setTimeout(function(){i.src=i.getAttribute('src').replace(/&r=\d+$/,'')+'&r='+(n+1)},800*(n+1))}
  document.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.className==='i')again(t)},true);
  addEventListener('load',function(){[].forEach.call(document.querySelectorAll('img.i'),function(i){if(i.complete&&!i.naturalWidth)again(i)})});
})();
