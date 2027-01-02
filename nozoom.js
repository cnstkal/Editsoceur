/* 모든 페이지 공통: 두 번 터치·핀치·텍스트 입력 시 확대 방지 */
/* 이어붙인 영상의 틀(?pfs=번호): 페이지가 저장된 값을 읽을 때 '담을 때' 값을 대신 돌려줌(pagefilm.js 의 PFSNAP). 쓰기는 이 틀 안에만 남음 */
(function () {
  var q = /[?&]pfs=([^&]+)/.exec(location.search), Z = null;
  try { Z = q && parent !== window && parent.PFSNAP[decodeURIComponent(q[1])]; } catch (e) {}
  if (!Z) return;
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
