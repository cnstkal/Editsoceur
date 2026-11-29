/* 질문 카드가 아래에서 위로 올라오는 애니메이션(MP4) */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 30, S = 1932, MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var DUR = 0.9, HOLD = 2;
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function ease(x) { return 1 - Math.pow(1 - x, 3); }

  // 카드 한 장을 캡처 (변형 없이, 배경은 설정한 색)
  function snap() {
    var zs = $("zoom"), t = zs.style.transform; zs.style.transform = "none";
    return document.fonts.ready.then(function () {
      return IGImg.capture(zs, { width: S, height: S, scale: 1080 / S, backgroundColor: null, logging: false });
    }).finally(function () { zs.style.transform = t; });
  }

  // t초 시점의 프레임: 카드가 아래에서 올라와 멈춤
  function frame(g, img, t, bg) {
    var W = g.canvas.width, H = g.canvas.height, p = Math.min(1, t / DUR), y = (1 - ease(p)) * H;
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.drawImage(img, 0, Math.round(y), W, img.height * W / img.width > 0 ? img.height * W / img.width : H);
  }

  function encode(cv, draw, total, onP, alive) {
    if (!window.VideoEncoder) return Promise.reject(new Error("unsupported"));
    var cfg = { codec: "avc1.640033", width: cv.width, height: cv.height, bitrate: 12000000, framerate: FPS, avc: { format: "avc" } };
    return VideoEncoder.isConfigSupported(cfg).then(function (r) {
      if (!r.supported) throw new Error("unsupported");
      return window.Mp4Muxer ? 0 : load(MUXER);
    }).then(function () {
      var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: "avc", width: cfg.width, height: cfg.height, frameRate: FPS }, fastStart: "in-memory" });
      var err, enc = new VideoEncoder({ output: function (c, m) { mux.addVideoChunk(c, m); }, error: function (e) { err = e; } });
      enc.configure(cfg);
      var n = Math.ceil(total * FPS), i = 0;
      return new Promise(function (ok, no) {
        (function step() {
          try {
            if (err) throw err;
            if (!alive()) { enc.close(); return; }
            while (i < n && enc.encodeQueueSize < 8) {
              draw(i / FPS);
              var f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
              enc.encode(f, { keyFrame: i % 60 === 0 }); f.close(); i++;
            }
            onP(i / n);
            if (i < n) return setTimeout(step, 0);
            enc.flush().then(function () { enc.close(); mux.finalize(); ok(new Blob([mux.target.buffer], { type: "video/mp4" })); }).catch(no);
          } catch (e) { no(e); }
        })();
      });
    });
  }

  $("upPlay").onclick = function () {
    var box = document.createElement("div"); box.className = "st-an";
    box.innerHTML = '<div class="st-box"><canvas></canvas><p class="st-info">준비 중...</p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re" disabled>다시 보기</button><button type="button" class="st-save" disabled>MP4 저장 (그린스크린)</button></div></div>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); }, cv = q("canvas"), g = cv.getContext("2d"), raf, alive = true, img, total = DUR + HOLD;
    q(".st-close").onclick = function () { alive = false; cancelAnimationFrame(raf); box.remove(); };
    function play() {
      cancelAnimationFrame(raf); var t0;
      raf = requestAnimationFrame(function step(now) { t0 = t0 || now; var t = Math.min((now - t0) / 1000, total); frame(g, img, t, $("iBg").value); if (t < total) raf = requestAnimationFrame(step); });
    }
    snap().then(function (c) {
      if (!alive) return;
      img = c; cv.width = 1080; cv.height = Math.round(1080 * 1.6 / 2) * 2;   // 9:16 화면 비율
      q(".st-info").textContent = "영상 길이 " + total.toFixed(1) + "초";
      q(".st-re").disabled = false; q(".st-save").disabled = false;
      q(".st-re").onclick = play; play();
      q(".st-save").onclick = function () {
        cancelAnimationFrame(raf);
        [].forEach.call(box.querySelectorAll("button:not(.st-close)"), function (b) { b.disabled = true; });
        encode(cv, function (t) { frame(g, img, t, "#00ff00"); }, total, function (p) { q(".st-info").textContent = "영상 만드는 중... " + Math.floor(p * 100) + "%"; }, function () { return alive; })
          .then(function (bl) { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "ask-anything-greenscreen-" + Date.now() + ".mp4"; document.body.appendChild(a); a.click(); a.remove(); q(".st-info").textContent = "저장 완료!"; })
          .catch(function (e) { console.error(e); q(".st-info").textContent = "저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."; })
          .then(function () { [].forEach.call(box.querySelectorAll("button:not(.st-close)"), function (b) { b.disabled = false; }); });
      };
    }).catch(function (e) { console.error(e); q(".st-info").textContent = "준비하지 못했어요."; });
  };
})();
