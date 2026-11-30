/* zoom.js — 화면 구성, 편집 패널, 전체 화면 이미지 저장 */
(function () {
  'use strict';
  const A = window.ZoomAnim;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const defaultName = i => (i === 0 ? '최산' : i === 1 ? '윤호' : '참가자 ' + (i + 1));
  const state = {
    count: 40,
    names: Array.from({ length: 60 }, (_, i) => defaultName(i)),
    tileColor: '#00ff00', tileImg: null,
    loginText: '로그인', viewText: '보기', showLabels: true,
    anim: { entrance: true, exit: true, interval: 300, timing: 'start', entranceOrder: [], exitOrder: [] }
  };
  const nameOf = id => state.names[id] || defaultName(id);
  const stage = $('#stage');
  let tiles = [], previewed = false;

  /* ---------- 화면 만들기 ---------- */
  function bestTileWidth(n) {                // cqw 단위, 영역 안에서 가장 크게 들어가는 타일 폭
    const W = 86.8, H = 42.5, g = 0.78, ratio = 302 / 170;
    let best = 0;
    for (let c = 1; c <= n; c++) {
      const r = Math.ceil(n / c);
      const w = Math.min((W - (c - 1) * g) / c, ((H - (r - 1) * g) / r) * ratio);
      if (w > best) best = w;
    }
    return Math.min(best, 22);
  }
  function buildStage() {
    stage.innerHTML = '';
    stage.classList.toggle('no-labels', !state.showLabels);
    stage.style.setProperty('--tile-color', state.tileColor);
    stage.style.setProperty('--tw', bestTileWidth(state.count).toFixed(3));

    const hdr = el('div', 'zhdr');
    const logo = el('div', 'zlogo'); logo.append(el('span', 'z1', 'zoom'), el('span', 'z2', 'Workplace'));
    const right = el('div', 'zright'); right.append(el('span', null, state.loginText), el('span', null, state.viewText));
    hdr.append(logo, right, el('div', 'hdr-line'));

    const area = el('div', 'zgrid-area'), grid = el('div', 'zgrid');
    tiles = [];
    for (let i = 0; i < state.count; i++) {
      const t = el('div', 'tile'); t.append(el('span', 'chip', nameOf(i)));
      grid.append(t); tiles.push(t);
    }
    area.append(grid);

    const tb = el('div', 'ztb'); tb.append(el('div', 'tb-line'));
    const item = (icon, label, top, cls) => {
      const d = el('div', 'tb-item' + (cls ? ' ' + cls : ''));
      d.append(el('span', 'tb-top', top || ''), el('span', 'tb-icon', icon), el('span', 'tb-label', label));
      return d;
    };
    const g1 = el('div', 'tb-group'), g2 = el('div', 'tb-group'), g3 = el('div', 'tb-group');
    g1.append(item('🎤', '오디오', '^'), item('📹', '비디오', '^'));
    g2.append(item('👥', '참가자', String(state.count)), item('💬', '채팅', '^'), item('😊', '반응', '^'),
              item('📤', '공유', '^'), item('🛡️', '호스트 도구', '^'), item('🧩', '앱', '^'), item('⋯', '더 보기', ''));
    g3.append(item('', '종료', '', 'tb-end'));
    tb.append(g1, g2, g3);

    stage.append(hdr, area, tb);
    if (state.tileImg) stage.style.setProperty('--tile-img', 'url("' + state.tileImg.src + '")');
    else stage.style.removeProperty('--tile-img');
  }

  /* ---------- 애니메이션 ---------- */
  const setStatus = s => { $('#status').textContent = s; };
  function clearActive() { $$('.seq-list li.active').forEach(li => li.classList.remove('active')); }
  function mark(kind, pos) {
    clearActive();
    const list = kind === 'entrance' ? $('#listEntrance') : $('#listExit');
    const li = list.children[pos]; if (!li) return;
    li.classList.add('active');
    list.scrollTop = li.offsetTop - list.clientHeight / 2;
  }
  const player = A.createPlayer({
    onReset(allVisible) { tiles.forEach(t => t.classList.toggle('is-hidden', !allVisible)); clearActive(); setStatus(allVisible ? '모든 참가자 표시' : '재생 시작'); },
    onShow(id, pos, total) { if (tiles[id]) tiles[id].classList.remove('is-hidden'); mark('entrance', pos); setStatus('입장 ' + (pos + 1) + '/' + total + ' · ' + nameOf(id)); },
    onHide(id, pos, total) { if (tiles[id]) tiles[id].classList.add('is-hidden'); mark('exit', pos); setStatus('퇴장 ' + (pos + 1) + '/' + total + ' · ' + nameOf(id)); },
    onDone() { clearActive(); setStatus('재생 완료'); }
  });
  function startPreview() {
    previewed = true;
    const a = state.anim;
    player.start({ entrance: a.entrance, exit: a.exit, interval: a.interval, timing: a.timing,
                   entranceOrder: a.entranceOrder.slice(), exitOrder: a.exitOrder.slice() });
  }
  const liveRestart = () => { if (previewed) startPreview(); };

  /* ---------- 순서 편집 UI ---------- */
  const orderOf = kind => (kind === 'entrance' ? state.anim.entranceOrder : state.anim.exitOrder);
  function renderSeq(kind) {
    const list = kind === 'entrance' ? $('#listEntrance') : $('#listExit');
    const order = orderOf(kind);
    list.classList.toggle('off', !(kind === 'entrance' ? state.anim.entrance : state.anim.exit));
    list.innerHTML = '';
    let dragFrom = -1;
    order.forEach((id, pos) => {
      const li = el('li'); li.draggable = true;
      const sel = el('select'); sel.setAttribute('aria-label', (pos + 1) + '번째 참가자');
      for (let k = 0; k < state.count; k++) { const o = el('option', null, nameOf(k)); o.value = k; if (k === id) o.selected = true; sel.append(o); }
      sel.addEventListener('change', () => { A.assign(order, pos, +sel.value); changed(kind); });
      const up = el('button', 'mv', '↑'), dn = el('button', 'mv', '↓');
      up.type = dn.type = 'button'; up.title = '위로'; dn.title = '아래로';
      up.addEventListener('click', () => { A.move(order, pos, pos - 1); changed(kind); });
      dn.addEventListener('click', () => { A.move(order, pos, pos + 1); changed(kind); });
      li.append(el('span', 'pos', String(pos + 1)), el('span', 'grip', '⋮⋮'), sel, up, dn);
      li.addEventListener('dragstart', e => { dragFrom = pos; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(pos)); });
      li.addEventListener('dragover', e => { e.preventDefault(); li.classList.add('dragover'); });
      li.addEventListener('dragleave', () => li.classList.remove('dragover'));
      li.addEventListener('drop', e => { e.preventDefault(); li.classList.remove('dragover'); if (dragFrom >= 0) { A.move(order, dragFrom, pos); dragFrom = -1; changed(kind); } });
      list.append(li);
    });
  }
  function changed() { renderSeq('entrance'); renderSeq('exit'); liveRestart(); }
  function syncOrders() {
    state.anim.entranceOrder = A.normalize(state.anim.entranceOrder, state.count);
    state.anim.exitOrder = A.normalize(state.anim.exitOrder, state.count);
  }
  function fullRefresh() {                 // 참가자 수·이름 변경 시
    syncOrders(); buildStage(); renderSeq('entrance'); renderSeq('exit');
    if (previewed) startPreview(); else player.stop(true);
  }

  /* ---------- 패널 바인딩 ---------- */
  $$('.tab').forEach(b => b.addEventListener('click', () => {
    $$('.tab').forEach(x => x.classList.toggle('active', x === b));
    $$('.pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + b.dataset.tab));
  }));
  $('#names').value = state.names.slice(0, state.count).join('\n');
  $('#count').addEventListener('input', e => {
    const n = Math.max(1, Math.min(60, parseInt(e.target.value, 10) || 1));
    state.count = n; $('#names').value = state.names.slice(0, n).map((_, i) => nameOf(i)).join('\n'); fullRefresh();
  });
  $('#names').addEventListener('input', e => {
    e.target.value.split('\n').forEach((line, i) => { if (i < 60) state.names[i] = line.trim() || defaultName(i); });
    fullRefresh();
  });
  $('#tileColor').addEventListener('input', e => { state.tileColor = e.target.value; stage.style.setProperty('--tile-color', e.target.value); });
  $('#tileImg').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { state.tileImg = im; stage.style.setProperty('--tile-img', 'url("' + im.src + '")'); }; im.src = r.result; };
    r.readAsDataURL(f);
  });
  $('#clearImg').addEventListener('click', () => { state.tileImg = null; $('#tileImg').value = ''; stage.style.removeProperty('--tile-img'); });
  $('#loginText').addEventListener('input', e => { state.loginText = e.target.value; $('.zright').children[0].textContent = e.target.value; });
  $('#viewText').addEventListener('input', e => { state.viewText = e.target.value; $('.zright').children[1].textContent = e.target.value; });
  $('#showLabels').addEventListener('change', e => { state.showLabels = e.target.checked; stage.classList.toggle('no-labels', !e.target.checked); });

  $('#entOn').addEventListener('change', e => { state.anim.entrance = e.target.checked; renderSeq('entrance'); liveRestart(); });
  $('#exitOn').addEventListener('change', e => { state.anim.exit = e.target.checked; renderSeq('exit'); liveRestart(); });
  $('#interval').addEventListener('input', e => { $('#intervalVal').textContent = e.target.value + ' ms'; });
  $('#interval').addEventListener('change', e => { state.anim.interval = +e.target.value; liveRestart(); });
  $('#timing').addEventListener('change', e => { state.anim.timing = e.target.value; liveRestart(); });
  $('#play').addEventListener('click', startPreview);
  $('#replay').addEventListener('click', startPreview);
  $('#stop').addEventListener('click', () => { previewed = false; player.stop(true); setStatus('정지 · 모두 표시'); });

  $$('.seq').forEach(box => box.addEventListener('click', e => {
    const act = e.target.dataset.act; if (!act) return;
    const kind = box.dataset.kind, a = state.anim, n = state.count, asc = A.range(n);
    let o;
    if (act === 'asc') o = asc;
    else if (act === 'desc') o = asc.slice().reverse();
    else if (act === 'shuffle') o = A.shuffle(asc);
    else if (act === 'same') o = a.entranceOrder.slice();
    else if (act === 'rev-ent') o = a.entranceOrder.slice().reverse();
    if (kind === 'entrance') a.entranceOrder = o; else a.exitOrder = o;
    changed(kind);
  }));

  /* ---------- 전체 화면 이미지 저장 ----------
     DOM 을 그대로 두고(툴바 숨김 없음) 헤더~툴바 전체를 .zoom 루트 기준으로 캔버스에 그린다. */
  function effOpacity(e) {
    let o = 1;
    for (let n = e; n && n !== stage.parentElement; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
    return o;
  }
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2); ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function capture(outW) {
    const R = stage.getBoundingClientRect(), s = outW / R.width;
    const cv = document.createElement('canvas'); cv.width = Math.round(outW); cv.height = Math.round(R.height * s);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
    const drawn = { tiles: 0, toolbarTexts: 0 };
    [stage].concat($$('*', stage)).forEach(e => {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const op = effOpacity(e); if (op <= 0.01) return;
      const r = e.getBoundingClientRect();
      const x = (r.left - R.left) * s, y = (r.top - R.top) * s, w = r.width * s, h = r.height * s;
      ctx.globalAlpha = op;
      const bg = cs.backgroundColor;
      if (e !== stage && bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
        ctx.fillStyle = bg; rr(ctx, x, y, w, h, parseFloat(cs.borderTopLeftRadius) * s || 0); ctx.fill();
      }
      if (e.classList.contains('tile')) {
        drawn.tiles++;
        if (state.tileImg) {                         // object-fit: cover
          const im = state.tileImg, k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k;
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
          ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
        }
      }
      Array.from(e.childNodes).forEach(nd => {
        if (nd.nodeType !== 3 || !nd.textContent.trim()) return;
        const rg = document.createRange(); rg.selectNodeContents(nd);
        const b = rg.getBoundingClientRect();
        ctx.font = cs.fontWeight + ' ' + (parseFloat(cs.fontSize) * s) + 'px ' + cs.fontFamily;
        ctx.fillStyle = cs.color; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        ctx.fillText(nd.textContent.trim(), (b.left - R.left) * s, ((b.top + b.bottom) / 2 - R.top) * s);
        if (e.closest('.ztb')) drawn.toolbarTexts++;
      });
    });
    ctx.globalAlpha = 1;
    cv.drawn = drawn;
    return cv;
  }
  async function savePNG() {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const cv = capture(+$('#exportW').value || 2576);
    cv.toBlob(b => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'zoom-meeting.png';
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    }, 'image/png');
    setStatus('PNG 저장됨 (' + cv.width + '×' + cv.height + ')');
  }
  $('#saveTop').addEventListener('click', savePNG);
  $('#saveImg').addEventListener('click', savePNG);

  /* ---------- 시작 ---------- */
  syncOrders(); buildStage(); renderSeq('entrance'); renderSeq('exit');
  window.__zoom = { state, capture, player, startPreview };
})();
