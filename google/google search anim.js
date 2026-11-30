/* google search anim.js — 타이핑 + 하이라이트 시퀀스, 미리보기, MP4 내보내기 */
(function () {
  'use strict';
  var FPS = 30, OW = 1920, OH = 1080, LEAD = .7, GAP = .5, TAIL = .9;
  var $ = function (i) { return document.getElementById(i); };
  var GS = function () { return window.GSearch; };
  var DEF = function () { return { text: '오늘 날씨', cps: 8, steps: [{ t: 0, d: 1 }, { t: 2, d: 2 }, { t: 1, d: 1.5 }, { t: 4, d: 1 }] }; };
  var A = DEF(), tl = null, panel = null, P = { st: 'idle', t: 0, last: 0, raf: 0 };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rowsN() { return GS() ? GS().S().q.length : 0; }
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  /* ---------- 타임라인: 빈 입력 → 타이핑 → 하이라이트 단계들 → 마무리 ---------- */
  function timeline() {
    var chars = Array.from(A.text), len = chars.length, cps = Math.max(1, A.cps);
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
  var key = function (f) { return f.text + '|' + f.hl + '|' + f.caret; };

  /* ---------- 화면 반영 (실제 구글 검색 DOM 을 그대로 사용) ---------- */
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
    if (P.st === 'idle') apply({ text: A.text, caret: 0, hl: GS().S().hl - 1 });
    else apply(tl.at(P.t));
    ui();
  }
  function rebuild() { tl = timeline(); if (P.t > tl.total) P.t = tl.total; show(); }

  /* ---------- 재생 / 일시정지 / 다시 재생 ---------- */
  function loop(now) {
    if (P.st !== 'play') return;
    P.t += (now - P.last) / 1000; P.last = now;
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

  /* ---------- 애니메이션 탭 ---------- */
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
    cancelAnimationFrame(P.raf); P.st = 'idle'; P.t = 0; A = DEF(); tl = null;
    panel = document.createElement('div'); panel.className = 'ps-pn'; panel.hidden = true;
    panel.innerHTML = '<label>검색창 입력 텍스트<input id="aQ"></label>' +
      '<label>타이핑 속도<span class="rg"><input id="aCps" type="range" min="2" max="20" step="1"><b id="aCpsV"></b></span></label>' +
      '<h4 class="ah">하이라이트 순서</h4><div id="aSteps"></div><button class="addc" id="aAdd" type="button">+ 단계 추가</button>' +
      '<p class="hint">입력이 끝나면 위 순서대로 한 줄씩 강조돼요. 시간은 각 단계가 유지되는 초예요.</p>';
    var q = function (s) { return panel.querySelector(s); };
    q('#aQ').value = A.text; q('#aCps').value = A.cps; q('#aCpsV').textContent = '초당 ' + A.cps + '자';
    panel.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'aQ') { A.text = t.value; rebuild(); }
      else if (t.id === 'aCps') { A.cps = +t.value; q('#aCpsV').textContent = '초당 ' + A.cps + '자'; rebuild(); }
    });
    panel.addEventListener('change', function (e) {
      var t = e.target, st = t.closest('.st'); if (!st) return;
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
  function afterRender() { if (!panel) return; drawSteps(); if (!tl) tl = timeline(); show(); }

  /* ---------- 프레임 소스: 같은 상태는 한 번만 캡처(html2canvas) ---------- */
  function capture(w) {
    return html2canvas(GS().gp, { scale: w / 1288, backgroundColor: '#fff', width: 1288, height: 724.5,
      onclone: function (d) { var g = d.getElementById('gp'); g.style.transform = 'none'; g.parentNode.style.overflow = 'visible'; } });
  }
  function makeSource(T, w, h) {
    var cache = [], cv = document.createElement('canvas'); cv.width = w; cv.height = h; var cx = cv.getContext('2d');
    return async function (x) {
      var f = T.at(x), k = key(f), hit = cache.filter(function (c) { return c.k === k; })[0];
      if (!hit) { apply(f); hit = { k: k, c: await capture(w) }; cache.push(hit); if (cache.length > 6) cache.shift(); }
      cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(hit.c, 0, 0, w, h); return cv;
    };
  }

  /* ---------- 최소 MP4(ISO BMFF) 먹서: H.264 샘플을 진짜 MP4 컨테이너에 담는다 ---------- */
  var cat = function (a) { var n = 0; a.forEach(function (x) { n += x.length; }); var o = new Uint8Array(n), p = 0; a.forEach(function (x) { o.set(x, p); p += x.length; }); return o; };
  var b32 = function (v) { return new Uint8Array([v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255]); };
  var b16 = function (v) { return new Uint8Array([v >> 8 & 255, v & 255]); };
  var str = function (s) { return new Uint8Array(s.split('').map(function (c) { return c.charCodeAt(0); })); };
  var zeros = function (n) { return new Uint8Array(n); };
  function box(type) { var body = cat([].slice.call(arguments, 1)); return cat([b32(body.length + 8), str(type), body]); }
  function full(type, ver, flags) { return box.apply(null, [type, new Uint8Array([ver, flags >> 16 & 255, flags >> 8 & 255, flags & 255])].concat([].slice.call(arguments, 3))); }
  function mux(chunks, desc, w, h) {
    var N = chunks.length, TS = FPS * 1000, DL = 1000, dur = N * DL;
    var mat = cat([b32(0x10000), b32(0), b32(0), b32(0), b32(0x10000), b32(0), b32(0), b32(0), b32(0x40000000)]);
    var keys = []; chunks.forEach(function (c, i) { if (c.k) keys.push(b32(i + 1)); });
    var total = 0; chunks.forEach(function (c) { total += c.d.length; });
    var ftyp = box('ftyp', str('isom'), b32(512), str('isom'), str('iso2'), str('avc1'), str('mp41'));
    function moov(off) {
      var avc1 = box('avc1', zeros(6), b16(1), b16(0), b16(0), zeros(12), b16(w), b16(h), b32(0x480000), b32(0x480000), b32(0), b16(1), zeros(32), b16(0x18), b16(0xffff), box('avcC', desc));
      var stbl = box('stbl', full('stsd', 0, 0, b32(1), avc1), full('stts', 0, 0, b32(1), b32(N), b32(DL)),
        full.apply(null, ['stss', 0, 0, b32(keys.length)].concat(keys)), full('stsc', 0, 0, b32(1), b32(1), b32(N), b32(1)),
        full.apply(null, ['stsz', 0, 0, b32(0), b32(N)].concat(chunks.map(function (c) { return b32(c.d.length); }))), full('stco', 0, 0, b32(1), b32(off)));
      var minf = box('minf', full('vmhd', 0, 1, b16(0), zeros(6)), box('dinf', full('dref', 0, 0, b32(1), full('url ', 0, 1))), stbl);
      var mdia = box('mdia', full('mdhd', 0, 0, b32(0), b32(0), b32(TS), b32(dur), b16(0x55c4), b16(0)),
        full('hdlr', 0, 0, b32(0), str('vide'), zeros(12), str('VideoHandler'), zeros(1)), minf);
      var tkhd = full('tkhd', 0, 3, b32(0), b32(0), b32(1), b32(0), b32(dur), zeros(8), b16(0), b16(0), b16(0), b16(0), mat, b32((w * 65536) >>> 0), b32((h * 65536) >>> 0));
      var mvhd = full('mvhd', 0, 0, b32(0), b32(0), b32(TS), b32(dur), b32(0x10000), b16(0x100), zeros(10), mat, zeros(24), b32(2));
      return box('moov', mvhd, box('trak', tkhd, mdia));
    }
    var m = moov(0); m = moov(ftyp.length + m.length + 8);
    return new Blob([ftyp, m, cat([b32(total + 8), str('mdat')])].concat(chunks.map(function (c) { return c.d; })), { type: 'video/mp4' });
  }

  /* ---------- 인코딩: WebCodecs(H.264) → 실패 시 MediaRecorder(mp4) ---------- */
  async function pick() {
    var list = [[1920, 1080, 'avc1.640028'], [1920, 1080, 'avc1.4d0028'], [1920, 1080, 'avc1.42002a'], [1280, 720, 'avc1.64001f'], [1280, 720, 'avc1.42001f']];
    if (!window.VideoEncoder) return null;
    for (var i = 0; i < list.length; i++) {
      var cfg = { codec: list[i][2], width: list[i][0], height: list[i][1], bitrate: 8e6, framerate: FPS, avc: { format: 'avc' } };
      try { var r = await VideoEncoder.isConfigSupported(cfg); if (r && r.supported) return cfg; } catch (e) {}
    }
    return null;
  }
  async function encodeWC(T, N, prog) {
    var cfg = await pick(); if (!cfg) return null;
    var src = makeSource(T, cfg.width, cfg.height), chunks = [], desc = null, err = null;
    var enc = new VideoEncoder({
      output: function (c, m) {
        var d = new Uint8Array(c.byteLength); c.copyTo(d); chunks.push({ d: d, k: c.type === 'key' });
        var ds = m && m.decoderConfig && m.decoderConfig.description;
        if (ds && !desc) desc = ArrayBuffer.isView(ds) ? new Uint8Array(ds.buffer, ds.byteOffset, ds.byteLength).slice() : new Uint8Array(ds.slice(0));
      }, error: function (e) { err = e; }
    });
    enc.configure(cfg);
    for (var i = 0; i < N; i++) {
      if (err) throw err;
      var cv = await src(i / FPS), vf = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
      enc.encode(vf, { keyFrame: i % 60 === 0 }); vf.close();
      while (enc.encodeQueueSize > 6) await sleep(4);
      prog(i / N * .98);
    }
    await enc.flush(); enc.close();
    if (err) throw err; if (!desc) throw new Error('H.264 설정 정보를 얻지 못했어요');
    return mux(chunks, desc, cfg.width, cfg.height);
  }
  async function encodeRec(T, N, prog) {
    var types = ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1', 'video/mp4'];
    var mt = window.MediaRecorder && types.filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0]; if (!mt) return null;
    var w = 1280, h = 720, st = {}, order = [], i;
    for (i = 0; i < N; i++) { var f = T.at(i / FPS); if (!(key(f) in st)) { st[key(f)] = null; order.push(f); } }
    for (i = 0; i < order.length; i++) {
      apply(order[i]); var c = await capture(w), c2 = document.createElement('canvas'); c2.width = w; c2.height = h;
      c2.getContext('2d').drawImage(c, 0, 0, w, h); st[key(order[i])] = c2; prog(i / order.length * .5, 'MP4 준비 중…');
    }
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var cx = cv.getContext('2d');
    var draw = function (x) { cx.drawImage(st[key(T.at(x))], 0, 0); }; draw(0);
    var rec = new MediaRecorder(cv.captureStream(FPS), { mimeType: mt, videoBitsPerSecond: 6e6 }), parts = [];
    return new Promise(function (res, rej) {
      rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      rec.onerror = function (e) { rej(e.error || new Error('녹화 오류')); };
      rec.onstop = function () { res(new Blob(parts, { type: 'video/mp4' })); };
      rec.start(); var t0 = performance.now();
      (function tick(now) {
        var t = (now - t0) / 1000;
        if (t >= T.total) { draw(T.total); setTimeout(function () { rec.stop(); }, 200); return; }
        draw(t); prog(.5 + .5 * t / T.total, 'MP4 녹화 중…'); requestAnimationFrame(tick);
      })(t0);
    });
  }
  async function exportMp4() {
    var btn = $('saveMp4'), bar = $('mp4Prog');
    if (!window.html2canvas) { alert('html2canvas 로딩 실패'); return; }
    pause(); if (!tl) tl = timeline();
    var T = tl, N = Math.ceil(T.total * FPS);
    btn.disabled = true; bar.hidden = false;
    var prog = function (p, msg) { bar.firstChild.style.width = Math.round(p * 100) + '%'; btn.textContent = (msg || 'MP4 만드는 중…') + ' ' + Math.round(p * 100) + '%'; };
    try {
      var blob = null;
      try { blob = await encodeWC(T, N, prog); } catch (e) { console.warn('WebCodecs 실패, 대체 경로 사용', e); }
      if (!blob) blob = await encodeRec(T, N, prog);
      if (!blob) throw new Error('이 브라우저는 MP4 인코딩을 지원하지 않아요. 최신 Chrome, Edge, Safari에서 열어주세요.');
      var a = document.createElement('a'); a.download = 'google_search.mp4'; a.href = URL.createObjectURL(blob);
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    } catch (err) { alert('MP4 저장 실패: ' + (err && err.message || err)); }
    finally { btn.disabled = false; bar.hidden = true; btn.textContent = 'MP4 저장'; show(); }
  }

  /* ---------- 고정 버튼 연결 ---------- */
  $('aPlay').onclick = function () { P.st === 'play' ? pause() : play(); };
  $('aReplay').onclick = replay;
  $('saveMp4').onclick = exportMp4;
  window.GSA = { mountPanel: mountPanel, afterRender: afterRender, _timeline: function () { return tl || (tl = timeline()); } };
})();
