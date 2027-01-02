/* 스크롤 영상(사용자 요청): 9:16 고정 미리보기 → 느리게·보통·빠르게 → 저장. 처음과 끝에 1초 멈춤.
   o.w·o.h 를 주면 그 크기(PC 화면), o.still 이면 미는 손가락 표시 없음
   scrollVideo({dist: 스크롤할 길이(화면 pt), draw(x, y): 1080×1920 캔버스에 y 만큼 내려간 모습, name: 파일 이름}) */
window.scrollVideo = function (o) {
  'use strict';
  if (!document.getElementById('sv-css')) {
    var st = document.createElement('style'); st.id = 'sv-css';
    st.textContent = '.sv{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}.sv-card{background:#fff;border-radius:20px;padding:14px;width:min(360px,100%);display:flex;flex-direction:column;gap:10px;align-items:center}.sv-card canvas{width:auto;height:min(56vh,600px);max-width:100%;border:1px solid #e5e5ea;object-fit:contain}.sv-row{display:flex;gap:8px;width:100%}.sv-row button{flex:1;height:44px;border:0;border-radius:12px;background:#f2f3f5;font:700 14px Pretendard,sans-serif;color:#222;cursor:pointer}.sv-row button.on{background:#e8457a;color:#fff}.sv-row button:disabled{opacity:.5}.sv-info{font-size:13px;color:#777;text-align:center;margin:0}';
    document.head.appendChild(st);
  }
  var VW = o.w || 1080, VH = o.h || 1920, SPEED = { slow: 60, mid: 130, fast: 260 }, spd = 'mid', raf = 0, t0 = 0, busy = false;
  var dur = function () { return Math.max(3, o.dist / SPEED[spd] + 2); };
  var box = document.createElement('div'); box.className = 'sv';
  box.innerHTML = '<div class="sv-card"><canvas width="' + VW + '" height="' + VH + '"></canvas><p class="sv-info"></p><div class="sv-row"><button type="button" data-s="slow">느리게</button><button type="button" data-s="mid" class="on">보통</button><button type="button" data-s="fast">빠르게</button></div><div class="sv-row"><button type="button" data-x>닫기</button><button type="button" class="on" data-ok>저장</button></div></div>';
  document.body.appendChild(box);
  if (VW > VH) { var wide = box.querySelector('canvas').style; wide.width = '100%'; wide.height = 'auto'; }
  var cv = box.querySelector('canvas'), x = cv.getContext('2d'), info = box.querySelector('.sv-info'), all = [].slice.call(box.querySelectorAll('button'));
  var frame = function (t) { var y = Math.min(o.dist, Math.max(0, t - 1) * SPEED[spd]); o.draw(x, y);
    if (window.TOUCH && !o.still) { x.save(); x.setTransform(VW / 393, 0, 0, VW / 393, 0, 0); TOUCH.scroll(x, { u: t, a: 1, T: o.dist / SPEED[spd], off: y }, 393, VH * 393 / VW, 0); x.restore(); } };
  function step(n) { t0 = t0 || n; frame(((n - t0) / 1000) % (dur() + .5)); raf = requestAnimationFrame(step); }
  function play() { cancelAnimationFrame(raf); t0 = 0; info.textContent = '영상 길이 약 ' + dur().toFixed(1) + '초'; raf = requestAnimationFrame(step); }
  function close() { cancelAnimationFrame(raf); box.remove(); }
  [].forEach.call(box.querySelectorAll('[data-s]'), function (b) { b.onclick = function () { if (busy) return; spd = b.dataset.s; [].forEach.call(box.querySelectorAll('[data-s]'), function (q) { q.classList.toggle('on', q === b); }); play(); }; });
  box.querySelector('[data-x]').onclick = function () { if (!busy) close(); };
  box.querySelector('[data-ok]').onclick = async function () {
    if (busy) return;
    if (!window.VideoEncoder) { info.textContent = '이 브라우저는 영상 저장을 지원하지 않아요. 크롬에서 열어 주세요.'; return; }
    busy = true; cancelAnimationFrame(raf); all.forEach(function (b) { b.disabled = true; });
    var fps = 30, n = Math.ceil(dur() * fps), enc, bad;
    try {
      var cfg = { codec: 'avc1.640033', width: VW, height: VH, bitrate: 12e6, framerate: fps };
      if (!(await VideoEncoder.isConfigSupported(cfg)).supported) throw 0;
      var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: VW, height: VH, frameRate: fps }, fastStart: 'in-memory' });
      enc = new VideoEncoder({ output: function (a, m) { mux.addVideoChunk(a, m); }, error: function (e) { bad = e; } }); enc.configure(cfg);
      for (var i = 0; i < n; i++) {
        if (bad) throw bad;
        frame(i / fps);
        var f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
        enc.encode(f, { keyFrame: i % (fps * 2) === 0 }); f.close();
        if (i % 6 === 0) info.textContent = '영상 만드는 중... ' + Math.round(i / n * 100) + '%';
        do { await new Promise(function (r) { setTimeout(r, 0); }); } while (enc.encodeQueueSize > 6 && !bad);
      }
      await enc.flush(); if (bad) throw bad; mux.finalize();
      var a = document.createElement('a'); a.spvDone = 1; a.href = URL.createObjectURL(new Blob([mux.target.buffer], { type: 'video/mp4' })); a.download = o.name; document.body.appendChild(a); a.click(); a.remove();
      close();
    } catch (e) { console.error(e);
      busy = false; all.forEach(function (b) { b.disabled = false; }); play(); info.textContent = '영상을 만들지 못했어요. 다시 눌러 주세요.';
    }
    if (enc && enc.state !== 'closed') enc.close();
  };
  play();
};
