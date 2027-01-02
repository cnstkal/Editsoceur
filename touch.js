/* 터치 표시(사용자 요청): 폰 화면 영상에서 누르고 미는 자리에 회색 동그라미. 기본은 꺼짐. 켜고 끄기·크기는 모든 폰 화면이 같이 씀.
   각 페이지에서 cursor.js 다음에 불러옴. 칸은 설정(없으면 기본) 탭 맨 아래에 저절로 붙음.
   그리기: TOUCH.hit 한 번 누르기 · TOUCH.scroll 밀어 올리기 · TOUCH.swipe 한 장 넘기기 · K.touch(Edit_video 그림 안의 누르는 자리) */
(function () {
  var ON = false, SZ = 1, MIN = 30, MAX = 400, MOTION = /\/motion\//.test(location.pathname);
  try { ON = localStorage.getItem('touch_on') === '1'; SZ = +localStorage.getItem('touch_size') || 1; } catch (e) {}
  function c01(v) { return Math.max(0, Math.min(1, v)); }
  /* a 진하기 0~1, p 누른 정도 0~1. 좌표는 지금 캔버스의 좌표 그대로(z 로 1pt 크기를 맞춤) */
  function dot(g, x, y, a, p, z) {
    if (!ON || !(a > 0)) return;
    a = Math.min(1, a); g.save(); g.globalAlpha *= a * .55; g.globalCompositeOperation = 'source-over'; g.beginPath();
    g.arc(x, y, 17 * (1.3 - .3 * a) * (1 - .14 * (p || 0)) * SZ * (z || 1), 0, 7);
    g.fillStyle = 'rgba(140,140,150,.75)'; g.fill(); g.lineWidth = 1.5 * (z || 1); g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); g.restore();
  }
  var T = window.TOUCH = {
    on: function () { return ON; }, k: function () { return SZ; }, dot: dot,
    /* at 초에 (x,y) 를 누름 */
    hit: function (g, u, at, x, y, z) { dot(g, x, y, Math.min(c01((u - at + .3) / .16), c01((at + .26 - u) / .16)), c01(1 - Math.abs(u - at) / .12), z); },
    /* 내용이 내려간 만큼 손가락도 같이 밀고, 떼었다가 다시 댐. q={u, a 시작, T 걸리는 시간, off 내려간 길이} */
    scroll: function (g, q, w, h, top, up, z) {
      if (!ON || !q || !(q.T > 0)) return; z = z || 1;
      var C = Math.min(260 * z, h * .34), L = C + 190 * z, F = 45 * z, p = q.off % L, y0 = (top || 0) + h * (up ? .36 : .7),
        a = Math.min(c01((q.u - q.a + .3) / .2), c01((q.a + q.T + .1 - q.u) / .2)), s = up ? 1 : -1, y = y0 + s * p;
      if (p > C) { if (p < C + F) a *= 1 - (p - C) / F; else if (p > L - F) { a *= (p - L + F) / F; y = y0; } else a = 0; }
      dot(g, w * .64, y, a, 0, z);
    },
    /* 한 장 넘기기: k 0~1(넘어간 정도). side 면 옆으로 */
    swipe: function (g, k, w, h, top, side, z) {
      if (!(k > 0 && k < 1)) return; var m = c01(k / .7), a = Math.min(c01(k / .12), c01((.8 - k) / .2));
      if (side) dot(g, w * (.8 - .55 * m), (top || 0) + h * .55, a, 0, z); else dot(g, w * .6, (top || 0) + h * (.72 - .38 * m), a, 0, z);
    }
  };
  /* Edit_video 그림의 K.touch 도 정한 크기로(motion 은 복사할 때 직접 곱함) */
  function wrap(K) {
    if (!K || !K.touch || K.touch.tc || MOTION) return; var t = K.touch;
    K.touch = function () {
      if (SZ === 1 || !K.O.touch) return t.apply(this, arguments);
      var g = K.c(), arc = g.arc; g.arc = function (x, y, r, a, b, c) { return arc.call(g, x, y, r * SZ, a, b, c); };
      try { return t.apply(this, arguments); } finally { delete g.arc; }
    };
    K.touch.tc = 1;
  }
  var was = Object.getOwnPropertyDescriptor(window, 'K'), cur = window.K; wrap(cur);
  try { Object.defineProperty(window, 'K', { configurable: true, enumerable: true, get: function () { return was && was.get ? was.get() : cur; }, set: function (v) { if (was && was.set) was.set(v); cur = v; wrap(v); } }); } catch (e) {}

  function save() { try { localStorage.setItem('touch_on', ON ? '1' : '0'); localStorage.setItem('touch_size', SZ); } catch (e) {} }
  function size(done) {
    var l = document.createElement('label'), s = document.createElement('input'); l.className = 'tc-size'; l.textContent = '터치 크기';
    s.type = 'number'; s.min = MIN; s.max = MAX; s.step = 10; s.inputMode = 'numeric'; s.setAttribute('data-nokeep', ''); s.value = Math.round(SZ * 100);
    s.addEventListener('input', function (e) { e.stopPropagation(); });
    s.addEventListener('change', function (e) { e.stopPropagation(); var v = Math.max(MIN, Math.min(MAX, Math.round(+s.value) || 100)); s.value = v; SZ = v / 100; save(); if (done) done(); });
    l.appendChild(s); return l;
  }
  document.addEventListener('DOMContentLoaded', function () {
    if (MOTION) {
      var o = document.getElementById('oTouch'), row = o && o.closest('label'); if (!row) return;
      var css = document.createElement('style'); css.textContent = '.tc-size{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}.tc-size input{width:150px;height:42px;box-sizing:border-box;padding:0 12px;border:0;border-radius:12px;background:#f2f3f5;font:inherit;font-size:15px}.tc-size[hidden]{display:none}'; document.head.appendChild(css);
      var z = size(function () { o.dispatchEvent(new Event('change', { bubbles: true })); }); row.after(z);
      var see = function () { z.hidden = !o.checked; }; o.addEventListener('change', see); see(); setTimeout(see, 600); return;
    }
    var side = document.querySelector('.ps-side'); if (!side) return;
    var l = document.createElement('label'), i = document.createElement('input'), k = document.createElement('span'), s = size();
    l.className = 'sw tc-on'; i.type = 'checkbox'; i.checked = ON; i.setAttribute('data-nokeep', ''); k.className = 'knob'; l.append(i, k, '터치 표시');
    function see() { s.style.display = ON ? '' : 'none'; }
    i.addEventListener('input', function (e) { e.stopPropagation(); });
    i.addEventListener('change', function (e) { e.stopPropagation(); ON = i.checked; save(); see(); }); see();
    function put() {
      var q = function (n) { return side.querySelector('.ps-pn[data-t="' + n + '"]'); }, p = q('설정') || q('기본') || side.querySelector('.ps-pn') || side.querySelector('.editor');
      if (p && (l.parentNode !== p || s.parentNode !== p)) p.append(l, s);
    }
    var t; put(); new MutationObserver(function () { clearTimeout(t); t = setTimeout(put, 60); }).observe(side, { childList: true, subtree: true });
  });
})();
