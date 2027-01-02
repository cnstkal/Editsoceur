/* 자막바 영상 저장: 살짝씩 다르게 그린 그림 몇 장(BAR.film.n)을 돌려 가며 보여 줌. 미리보기에서 MOV(투명)·MP4(초록 배경)를 고른 뒤 저장 */
(function () {
'use strict';
var F = window.BAR.film, FPS = 30, btn = document.getElementById('saveVid');
function el(t, c, s) { var e = document.createElement(t); if (c) e.className = c; if (s) e.textContent = s; return e; }
function rest() { return new Promise(function (r) { setTimeout(r, 0); }); }
var css = el('style'); css.textContent = '.spd{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}.spd-card{background:#fff;border-radius:20px;padding:14px;width:min(560px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:10px;box-sizing:border-box}.spd-card canvas{width:100%;height:auto;max-height:55vh;object-fit:contain;border-radius:10px;background:#8b8e99}.spd-row{display:flex;gap:8px}.spd-row button{flex:1;height:44px;border:0;border-radius:12px;background:#f2f3f5;font:700 14px Pretendard,sans-serif;color:#222;cursor:pointer}.spd-row button.on{background:#e8457a;color:#fff}.spd-row button:disabled{opacity:.5}.spd-info{font:500 13px Pretendard,sans-serif;color:#777;text-align:center;margin:0}';
document.head.appendChild(css);
/* 그림 번호: 1초에 F.fps 번 바뀜 */
function pose(i) { return Math.floor(i / FPS * F.fps) % F.n; }
btn.addEventListener('click', async function () {
  await document.fonts.ready; var sec = Math.max(.5, Math.min(60, +window.BARSTATE().sec || 3)), fmt = 'mov', busy = false, raf = 0, t0 = 0, pics = [], k;
  for (k = 0; k < F.n; k++) { var a = window.BARPAINT(el('canvas'), 0, k), e = el('canvas'); e.width = a.width & ~1; e.height = a.height & ~1; e.getContext('2d').drawImage(a, 0, 0); pics.push(e); }
  var bx = el('div', 'spd'), cd = el('div', 'spd-card'), c = el('canvas'), g, info = el('p', 'spd-info'), r1 = el('div', 'spd-row'), r2 = el('div', 'spd-row'), all = [], W = c.width = pics[0].width, H = c.height = pics[0].height; g = c.getContext('2d', { willReadFrequently: true });
  function put(i) { g.clearRect(0, 0, W, H); if (fmt === 'mp4') { g.fillStyle = '#00ff00'; g.fillRect(0, 0, W, H); } g.drawImage(pics[pose(i)], 0, 0); }
  function note() { info.textContent = '영상 길이 ' + sec + '초 · ' + (fmt === 'mov' ? '투명 배경' : '초록 배경'); }
  function step(n) { if (!busy) { t0 = t0 || n; put((n - t0) / 1000 * FPS); } raf = requestAnimationFrame(step); }
  function close() { cancelAnimationFrame(raf); bx.remove(); }
  function b(t, on, row, fn) { var q = el('button', on ? 'on' : '', t); q.type = 'button'; q.onclick = fn; row.appendChild(q); all.push(q); return q; }
  [['mov', 'MOV'], ['mp4', 'MP4']].forEach(function (o) { var q = b(o[1], o[0] === fmt, r1, function () { fmt = o[0]; [].forEach.call(r1.children, function (z) { z.classList.toggle('on', z === q); }); note(); }); });
  b('닫기', 0, r2, close);
  b('저장', 1, r2, async function () { busy = true; all.forEach(function (q) { q.disabled = true; }); var n = Math.round(sec * FPS), i, blob, enc, bad;
    function pct() { info.textContent = '영상 만드는 중... ' + Math.round(i / n * 100) + '%'; }
    try {
      if (fmt === 'mov') { var m = new ProResMov(W, H, FPS), D = []; for (i = 0; i < n; i++) { k = pose(i); if (!D[k]) { put(i); D[k] = g.getImageData(0, 0, W, H).data; } m.add(D[k]); if (i % 2 === 0) { pct(); await rest(); } } blob = m.finish(); }
      else { if (!window.VideoEncoder) throw new Error('no'); var cfg = { codec: 'avc1.640033', width: W, height: H, bitrate: 14e6, framerate: FPS }; if (!(await VideoEncoder.isConfigSupported(cfg)).supported) throw new Error('cfg');
        var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: W, height: H, frameRate: FPS }, fastStart: 'in-memory' }); enc = new VideoEncoder({ output: function (a, m) { mux.addVideoChunk(a, m); }, error: function (e) { bad = e; } }); enc.configure(cfg);
        for (i = 0; i < n; i++) { if (bad) throw bad; put(i); var f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); enc.encode(f, { keyFrame: i % 60 === 0 }); f.close(); if (i % 5 === 0) pct(); do await rest(); while (enc.encodeQueueSize > 6 && !bad); }
        await enc.flush(); if (bad) throw bad; mux.finalize(); blob = new Blob([mux.target.buffer], { type: 'video/mp4' }); }
      var a = el('a'); a.spvDone = 1; a.href = URL.createObjectURL(blob); a.download = window.BAR.id + '.' + fmt; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 6e4); close();
    } catch (e) { console.error(e); busy = false; all.forEach(function (q) { q.disabled = false; }); info.textContent = '저장하지 못했어요. ' + (fmt === 'mp4' ? 'MOV 를 골라 주세요.' : '다시 눌러 주세요.'); }
    if (enc && enc.state !== 'closed') enc.close(); });
  cd.append(c, info, r1, r2); bx.appendChild(cd); document.body.appendChild(bx); note(); raf = requestAnimationFrame(step); });
})();
