/* 모든 페이지 공통: 두 번 터치·핀치·텍스트 입력 시 확대 방지 */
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
