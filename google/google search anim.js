/* google search anim.js — 타이핑 + 하이라이트 시퀀스, 애니메이션 모드(모달) */
(function () {
  'use strict';
  var LEAD = .7, GAP = .5, TAIL = .9;
  var $ = function (i) { return document.getElementById(i); };
  var GS = function () { return window.GSearch; };
  var DEF = function () { return { qi: 0, cps: 8, steps: [{ t: 0, d: 1 }, { t: 2, d: 2 }, { t: 1, d: 1.5 }, { t: 4, d: 1 }] }; };
  var A = DEF(), tl = null, panel = null, home = null;
  var P = { st: 'idle', t: 0, last: 0, raf: 0, sp: 1 };
  var amEl = $('am');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rowsN() { return GS() ? GS().S().q.length : 0; }
  /* 입력창에 칠 검색어: 검색어 목록에서 고른 항목 */
  function txt() {
    var q = GS().S().q;
    if (A.qi > q.length - 1) A.qi = Math.max(0, q.length - 1);
    return q[A.qi] == null ? '' : q[A.qi];
  }

  /* ---------- 타임라인: 빈 입력 → 타이핑 → 하이라이트 단계들 → 마무리 ---------- */
  function timeline() {
    var chars = Array.from(txt()), len = chars.length, cps = Math.max(1, A.cps);
    var sT = LEAD, eT = sT + len / cps, c = eT + GAP, steps = [];
    A.steps.forEach(function (s) { var d = Math.max(.1, +s.d || 1); steps.push({ a: c, b: c + d, t: s.t }); c += d; });
    return {
      total: c + TAIL,
      at: function (x) {
        var n = 0;
        if (x >= sT && len) n = Math.min(len, Math.floor((x - sT) * cps) + 1);
        if (x >= eT) n = len;
        var hl = -1;
        for (var i = 0; i < steps.length; i++) if (x >= steps[i].a && x < steps[i].b) { hl = Math.min(steps[i].t, rowsN() - 1); break; }
        var typing = x >= sT && x < eT + .3;
        return { text: chars.slice(0, n).join(''), hl: hl, caret: typing ? 1 : (Math.floor(x / .53) % 2 === 0 ? 1 : 0) };
      }
    };
  }

  /* ---------- 화면 반영 (실제 구글 검색 DOM 사용) ---------- */
  function apply(f) {
    var rows = document.querySelectorAll('#rows .row');
    for (var i = 0; i < rows.length; i++) rows[i].classList.toggle('hl', i === f.hl);
    $('qtx').textContent = f.text;
    $('qcr').style.visibility = f.caret ? 'visible' : 'hidden';
  }
  function ui() {
    var b = $('aPlay'); if (b) b.textContent = P.st === 'play' ? '⏸ 일시정지' : '▶ 재생';
    var tm = $('aTime'); if (tm && tl) tm.textContent = Math.min(P.t, tl.total).toFixed(1) + ' / ' + tl.total.toFixed(1) + '초';
  }
  function show() {
    if (!tl) tl = timeline();
    if (P.st === 'idle') apply({ text: txt(), caret: 0, hl: GS().S().hl - 1 });
    else apply(tl.at(P.t));
    ui();
  }
  function rebuild() { tl = timeline(); if (P.t > tl.total) P.t = tl.total; show(); }

  /* ---------- 재생 / 일시정지 / 다시 보기 ---------- */
  function loop(now) {
    if (P.st !== 'play') return;
    P.t += (now - P.last) / 1000 * P.sp; P.last = now;
    if (P.t >= tl.total) { P.t = tl.total; P.st = 'done'; show(); return; }
    show(); P.raf = requestAnimationFrame(loop);
  }
  function play() {
    if (P.st === 'play') return; if (!tl) tl = timeline();
    if (P.st === 'done' || P.st === 'idle') P.t = 0;
    P.st = 'play'; P.last = performance.now(); cancelAnimationFrame(P.raf); show(); P.raf = requestAnimationFrame(loop);
  }
  function pause() { if (P.st === 'play') { P.st = 'paused'; cancelAnimationFrame(P.raf); ui(); } }
  function replay() { cancelAnimationFrame(P.raf); if (!tl) tl = timeline(); P.t = 0; P.st = 'play'; P.last = performance.now(); show(); P.raf = requestAnimationFrame(loop); }

  /* ---------- 애니메이션 모드 창 (알림 화면과 같은 방식) ---------- */
  function openAM() {
    var fit = $('fit');
    if (!home) home = fit.parentNode;
    amEl.hidden = false;
    $('amView').appendChild(fit);
    document.body.classList.add('am-open');
    cancelAnimationFrame(P.raf); P.st = 'idle'; P.t = 0; tl = timeline();
    play();
  }
  function closeAM() {
    if (amEl.hidden) return;
    pause(); cancelAnimationFrame(P.raf); P.st = 'idle'; P.t = 0;
    amEl.hidden = true;
    home.appendChild($('fit'));
    document.body.classList.remove('am-open');
    show();
  }

  /* ---------- 애니메이션 탭 ---------- */
  function drawSel() {
    var s = panel && panel.querySelector('#aQ'); if (!s) return;
    s.innerHTML = GS().S().q.map(function (t, k) { return '<option value="' + k + '"' + (k === A.qi ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('');
  }
  function drawSteps() {
    var box = panel && panel.querySelector('#aSteps'); if (!box) return;
    var S = GS().S(), n = S.q.length;
    box.innerHTML = A.steps.map(function (s, i) {
      if (s.t > n - 1) s.t = Math.max(0, n - 1);
      var opts = S.q.map(function (q, k) { return '<option value="' + k + '"' + (k === s.t ? ' selected' : '') + '>' + (k + 1) + '. ' + esc(q.length > 14 ? q.slice(0, 14) + '…' : q) + '</option>'; }).join('');
      return '<div class="st" data-s="' + i + '"><span class="no">' + (i + 1) + '</span><select data-a="t">' + opts + '</select><input data-a="d" type="number" min="0.1" step="0.1" value="' + s.d + '"><em>초</em>' +
        '<button type="button" data-a="up"' + (i ? '' : ' disabled') + '>↑</button><button type="button" data-a="dn"' + (i < A.steps.length - 1 ? '' : ' disabled') + '>↓</button><button type="button" data-a="del">✕</button></div>';
    }).join('') || '<p class="hint">단계가 없어요. 아래에서 추가해 주세요.</p>';
  }
  function mountPanel() {
    cancelAnimationFrame(P.raf); P.st = 'idle'; P.t = 0; P.sp = 1;
    A = DEF(); A.qi = Math.max(0, GS().S().q.indexOf('오늘 날씨')); tl = null;
    panel = document.createElement('div'); panel.className = 'ps-pn'; panel.hidden = true;
    panel.innerHTML = '<label>검색창 입력 텍스트<select id="aQ"></select></label>' +
      '<label>타이핑 속도<span class="rg"><input id="aCps" type="range" min="2" max="20" step="1"><b id="aCpsV"></b></span></label>' +
      '<h4 class="ah">하이라이트 순서</h4><div id="aSteps"></div><button class="addc" id="aAdd" type="button">+ 단계 추가</button>' +
      '<p class="hint">입력이 끝나면 위 순서대로 한 줄씩 강조돼요. 시간은 각 단계가 유지되는 초예요.</p>';
    var q = function (s) { return panel.querySelector(s); };
    drawSel(); q('#aCps').value = A.cps; q('#aCpsV').textContent = '초당 ' + A.cps + '자';
    panel.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'aCps') { A.cps = +t.value; q('#aCpsV').textContent = '초당 ' + A.cps + '자'; rebuild(); }
    });
    panel.addEventListener('change', function (e) {
      var t = e.target;
      if (t.id === 'aQ') { A.qi = +t.value; rebuild(); return; }
      var st = t.closest('.st'); if (!st) return;
      var i = +st.dataset.s;
      if (t.dataset.a === 't') A.steps[i].t = +t.value;
      else if (t.dataset.a === 'd') { var v = parseFloat(t.value); A.steps[i].d = v >= .1 ? Math.round(v * 10) / 10 : 1; t.value = A.steps[i].d; }
      rebuild();
    });
    panel.addEventListener('click', function (e) {
      var t = e.target;
      if (t.id === 'aAdd') { if (A.steps.length >= 30) return; A.steps.push({ t: Math.min(A.steps.length, Math.max(0, rowsN() - 1)), d: 1 }); drawSteps(); rebuild(); return; }
      var a = t.dataset.a, st = t.closest('.st'); if (!st || !a || a === 't' || a === 'd') return;
      var i = +st.dataset.s, s = A.steps;
      if (a === 'del') s.splice(i, 1);
      else if (a === 'up' && i > 0) { var x = s[i]; s[i] = s[i - 1]; s[i - 1] = x; }
      else if (a === 'dn' && i < s.length - 1) { var y = s[i]; s[i] = s[i + 1]; s[i + 1] = y; }
      drawSteps(); rebuild();
    });
    return panel;
  }
  /* 검색어 목록이 바뀌면 선택 목록·단계 목록·타이핑 문장을 함께 맞춘다 */
  function afterRender() { if (!panel) return; drawSel(); drawSteps(); rebuild(); }

  /* ---------- 고정 버튼 · 모달 연결 ---------- */
  $('aMode').onclick = openAM;
  $('aPlay').onclick = function () { P.st === 'play' ? pause() : play(); };
  $('aReplay').onclick = replay;
  $('amClose').onclick = closeAM;
  amEl.addEventListener('click', function (e) { if (e.target === amEl) closeAM(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAM(); });
  document.querySelectorAll('[data-sp]').forEach(function (b) {
    b.onclick = function () {
      P.sp = +b.dataset.sp;
      document.querySelectorAll('[data-sp]').forEach(function (x) { x.classList.toggle('on', x === b); });
    };
  });
  window.GSA = { mountPanel: mountPanel, afterRender: afterRender, _timeline: function () { return tl || (tl = timeline()); } };
})();
