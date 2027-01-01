/* 마우스 화살표 크기(사용자 요청): 값 하나를 마우스를 그리는 모든 화면이 같이 씀. 마우스 켜고 끄는 칸 아래에 '마우스 크기'가 붙음 */
(function () {
  var KEY = 'cursor_size', MIN = 30, MAX = 400, mem = 1;
  try { mem = +localStorage.getItem(KEY) || 1; } catch (e) {}
  window.CURSOR_K = function () { return mem; };
  /* 공통 그리기(K.mouse)를 쓰는 화면: 화살표를 끝점 기준으로 키움 */
  function wrap(K) {
    if (!K || !K.mouse || K.mouse.cs) return;
    var m = K.mouse;
    K.mouse = function (t, P, draw) {
      var a = [].slice.call(arguments);
      if (typeof draw === 'function') a[2] = function (x, y, press) {
        /* 누를 때 눈에 띄게 작아지게(사용자 요청): 화살표마다의 14%에 20%를 더함 */
        var z = mem * (1 - .2 * Math.max(0, Math.min(1, press || 0)));
        if (z === 1) return draw.apply(this, arguments);
        var g = K.c(); g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y);
        try { return draw.apply(this, arguments); } finally { g.restore(); }
      };
      return m.apply(this, a);
    };
    K.mouse.cs = 1;
  }
  var cur = window.K; wrap(cur);
  try { Object.defineProperty(window, 'K', { configurable: true, enumerable: true, get: function () { return cur; }, set: function (v) { cur = v; wrap(v); } }); } catch (e) {}

  var WORD = /^\s*마우스(\s*(화살표|커서))?(\s*\([^)]*\))?(?!\s*크기)/;
  function make() {
    var l = document.createElement('label'); l.className = 'cs-size'; l.textContent = '마우스 크기';
    var s = document.createElement('input'); s.type = 'number'; s.min = MIN; s.max = MAX; s.step = 10; s.inputMode = 'numeric'; s.setAttribute('data-nokeep', '');
    s.value = Math.round(mem * 100);
    /* 치는 동안에는 두고, 다 넣으면(칸을 나가거나 Enter) 반영 */
    function set(e) {
      e.stopPropagation(); if (e.type !== 'change') return;
      var v = Math.round(+s.value) || 100; v = Math.max(MIN, Math.min(MAX, v)); s.value = v;
      if (v / 100 === mem) return;
      mem = v / 100; try { localStorage.setItem(KEY, mem); } catch (er) {}
      [].forEach.call(document.querySelectorAll('.cs-size input'), function (x) { x.value = v; });
      /* 미리보기를 다시 그리게 켜고 끄는 칸을 같은 값으로 한 번 더 알림 */
      var c = l.cs && l.cs.querySelector('select,input');
      if (c) { c.dispatchEvent(new Event('input', { bubbles: true })); c.dispatchEvent(new Event('change', { bubbles: true })); }
      else { var on = l.cs && l.cs.querySelector('.seg [aria-pressed="true"],.seg .on'); if (on) on.click(); }
    }
    s.addEventListener('input', set); s.addEventListener('change', set);
    l.appendChild(s); return l;
  }
  /* motion 편집칸에는 공통 수정창 모양이 없어 여기서 한 줄 모양을 맞춤 */
  var css = document.createElement('style');
  css.textContent = '.side .f+.cs-size{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}.side .f+.cs-size input{width:150px;height:42px;box-sizing:border-box;padding:0 12px;border:0;border-radius:12px;background:#f2f3f5;font:inherit;font-size:15px}';
  (document.head || document.documentElement).appendChild(css);
  function scan(side) {
    [].forEach.call(side.querySelectorAll('label,.ps-tg,.trow,.f'), function (e) {
      /* .f + .seg 는 motion 폴더(Edit_video 편집칸)의 모양 */
      if (e.classList.contains('cs-size') || !WORD.test(e.textContent) || !e.querySelector('select,input[type=checkbox],.seg button')) return;
      var row = e.closest('.ps-tg,.trow') || e;
      if (!row.csEl) { row.csEl = make(); row.csEl.cs = row; }
      if (row.nextElementSibling !== row.csEl) row.parentNode.insertBefore(row.csEl, row.nextSibling);
    });
    /* 켜고 끄는 칸이 사라졌으면 같이 뺌 */
    [].forEach.call(side.querySelectorAll('.cs-size'), function (l) { if (!l.cs || !l.cs.isConnected) l.remove(); else if (l.hidden !== l.cs.hidden) l.hidden = l.cs.hidden; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var side = document.querySelector('.ps-side') || document.querySelector('.side'); if (!side) return;
    var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { scan(side); }, 60); }).observe(side, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    scan(side);
  });
})();
