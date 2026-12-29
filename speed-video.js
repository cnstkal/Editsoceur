/* 저장 미리보기 창에서 빠르기(느리게·보통·빠르게)를 고른 뒤 MP4 저장.
   speedVideo({name, plan(spd) → {sec, draw(canvas, 초)}})  spd: 'slow'|'mid'|'fast'. draw 가 캔버스 크기를 정함 */
window.speedVideo = function (o) {
  'use strict';
  if (!document.getElementById('spd-css')) {
    var st = document.createElement('style'); st.id = 'spd-css';
    st.textContent = '.spd{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}.spd-card{background:#fff;border-radius:20px;padding:14px;width:min(560px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:10px}.spd-card canvas{width:100%;height:auto;max-height:55vh;object-fit:contain;border-radius:10px;background:#000}.spd-row{display:flex;gap:8px}.spd-row button{flex:1;height:44px;border:0;border-radius:12px;background:#f2f3f5;font:700 14px Pretendard,sans-serif;color:#222;cursor:pointer}.spd-row button.on{background:#e8457a;color:#fff}.spd-row button:disabled{opacity:.5}.spd-info{font-size:13px;color:#777;text-align:center;margin:0}';
    document.head.appendChild(st);
  }
  var spd = 'mid', P, raf = 0, t0 = 0, busy = false;
  var box = document.createElement('div'); box.className = 'spd';
  box.innerHTML = '<div class="spd-card"><canvas></canvas><p class="spd-info"></p><div class="spd-row"><button type="button" data-s="slow">느리게</button><button type="button" data-s="mid" class="on">보통</button><button type="button" data-s="fast">빠르게</button></div><div class="spd-row"><button type="button" data-x>닫기</button><button type="button" class="on" data-ok>저장</button></div></div>';
  document.body.appendChild(box);
  var cv = box.querySelector('canvas'), info = box.querySelector('.spd-info'), all = [].slice.call(box.querySelectorAll('button'));
  function step(n) { t0 = t0 || n; P.draw(cv, Math.min(P.sec, ((n - t0) / 1000) % (P.sec + .5))); raf = requestAnimationFrame(step); }
  function play() { cancelAnimationFrame(raf); P = o.plan(spd); t0 = 0; info.textContent = '영상 길이 약 ' + P.sec.toFixed(1) + '초'; raf = requestAnimationFrame(step); }
  function close() { cancelAnimationFrame(raf); box.remove(); }
  [].forEach.call(box.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { spd = b.dataset.s; [].forEach.call(box.querySelectorAll('[data-s]'), function (q) { q.classList.toggle('on', q === b); }); play(); }; });
  box.querySelector('[data-x]').onclick = close;
  box.querySelector('[data-ok]').onclick = async function () {
    if (!window.VideoEncoder) { info.textContent = '이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.'; return; }
    busy = true; cancelAnimationFrame(raf); all.forEach(function (b) { b.disabled = true; });
    var fps = 30, n = Math.ceil(P.sec * fps), enc, bad;
    try {
      P.draw(cv, 0);
      var cfg = { codec: 'avc1.640033', width: cv.width, height: cv.height, bitrate: 14e6, framerate: fps };
      if (!(await VideoEncoder.isConfigSupported(cfg)).supported) throw new Error('cfg');
      var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: cv.width, height: cv.height, frameRate: fps }, fastStart: 'in-memory' });
      enc = new VideoEncoder({ output: function (a, m) { mux.addVideoChunk(a, m); }, error: function (e) { bad = e; } }); enc.configure(cfg);
      for (var i = 0; i < n; i++) {
        if (bad) throw bad;
        P.draw(cv, i / fps);
        var f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
        enc.encode(f, { keyFrame: i % (fps * 2) === 0 }); f.close();
        if (i % 6 === 0) info.textContent = '영상 만드는 중... ' + Math.round(i / n * 100) + '%';
        do { await new Promise(function (r) { setTimeout(r, 0); }); } while (enc.encodeQueueSize > 6 && !bad);
      }
      await enc.flush(); if (bad) throw bad; mux.finalize();
      var a = document.createElement('a'); a.spvDone = 1; a.href = URL.createObjectURL(new Blob([mux.target.buffer], { type: 'video/mp4' })); a.download = o.name; document.body.appendChild(a); a.click(); a.remove();
      close();
    } catch (e) {
      console.error(e); busy = false; all.forEach(function (b) { b.disabled = false; }); play(); info.textContent = '영상을 만들지 못했어요. 다시 눌러 주세요.';
    }
    if (enc && enc.state !== 'closed') enc.close();
  };
  play();
};
