/* 릴스 화면을 애니메이션(MP4)으로 저장: 진행률 막대가 0%에서 100%까지 11초 동안 차오름 (스토리와 같은 방식) */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 30, SEC = 11;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";

  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }

  // 화면 한 장(막대 제외)과 막대 위치를 캡처
  function capture() {
    var el = $("rl"), pg = document.querySelector(".rlpg"), fill = $("vPg");
    var s = 2160 / el.offsetWidth, sets = [pg.style.visibility];
    pg.style.visibility = "hidden";
    return IGImg.capture(el, { scale: s, backgroundColor: "#000", logging: false }).then(function (base) {
      pg.style.visibility = sets[0];
      var R = el.getBoundingClientRect(), b = pg.getBoundingClientRect(), k = base.width / R.width;
      var bar = { x: (b.left - R.left) * k, y: (b.top - R.top) * k, w: b.width * k, h: b.height * k,
        track: getComputedStyle(pg).backgroundColor, fill: getComputedStyle(fill).backgroundColor, r: 2 * k };
      if (bar.track === "rgba(0, 0, 0, 0)") bar.track = "rgba(255,255,255,.3)";
      if (bar.fill === "rgba(0, 0, 0, 0)") bar.fill = "#fff";
      return { base: base, bar: bar };
    }).finally(function () { pg.style.visibility = sets[0]; });
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill(); }
  function draw(g, c, frac) {
    var b = c.bar;
    g.drawImage(c.base, 0, 0, g.canvas.width, g.canvas.height);
    g.fillStyle = b.track; rr(g, b.x, b.y, b.w, b.h, b.r);
    g.fillStyle = b.fill; rr(g, b.x, b.y, b.w * Math.max(0, Math.min(1, frac)), b.h, b.r);
  }

  function encode(cv, frame, total, onP, alive) {
    if (!window.VideoEncoder) return Promise.reject(new Error("unsupported"));
    var cfg = { codec: "avc1.640033", width: cv.width, height: cv.height, bitrate: 40000000, framerate: FPS, avc: { format: "avc" } };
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
              frame(i / FPS);
              var f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
              enc.encode(f, { keyFrame: i % 60 === 0 }); f.close(); i++;
            }
            onP(i / n);
            if (i < n) return setTimeout(step, 0);
            enc.flush().then(function () { enc.close(); mux.finalize(); ok(new Blob([mux.target.buffer], { type: "video/mp4" })); }).catch(no);
          } catch (e) { try { enc.close(); } catch (x) {} no(e); }
        })();
      });
    });
  }

  function preview(c) {
    var cv = document.createElement("canvas"), g = cv.getContext("2d");
    cv.width = c.base.width - c.base.width % 2; cv.height = c.base.height - c.base.height % 2;
    var frame = function (t) { draw(g, c, Math.min(1, t / SEC)); };
    var box = document.createElement("div"); box.className = "st-an";
    box.innerHTML = '<div class="st-box"><p class="st-info"></p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re">다시 보기</button><button type="button" class="st-save">영상 저장</button></div></div>';
    var q = function (s) { return box.querySelector(s); }, raf, alive = true, info = q(".st-info");
    q(".st-box").insertBefore(cv, info); document.body.appendChild(box);
    function play() {
      cancelAnimationFrame(raf); info.textContent = "영상 길이 " + SEC.toFixed(1) + "초";
      var t0; raf = requestAnimationFrame(function step(now) { t0 = t0 || now; var t = (now - t0) / 1000; frame(Math.min(t, SEC)); if (t < SEC) raf = requestAnimationFrame(step); });
    }
    function lock(on) { q(".st-re").disabled = q(".st-save").disabled = on; }
    q(".st-close").onclick = function () { alive = false; cancelAnimationFrame(raf); box.remove(); };
    q(".st-re").onclick = play;
    q(".st-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, frame, SEC, function (p) { info.textContent = "영상 만드는 중... " + Math.floor(p * 100) + "%"; }, function () { return alive; })
        .then(function (bl) { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "instagram-reels-anim-" + Date.now() + ".mp4"; document.body.appendChild(a); a.click(); a.remove(); info.textContent = "저장 완료!"; })
        .catch(function (e) { console.error(e); info.textContent = "저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."; })
        .then(function () { lock(false); });
    };
    play();
  }

  $("reelAnim").onclick = function () {
    var b = this, msg = $("reelMsg");
    b.disabled = true; msg.textContent = "준비 중...";
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(capture).then(function (c) {
      msg.textContent = ""; preview(c);
    }).catch(function (e) { console.error(e); msg.textContent = "미리보기를 만들지 못했어요."; })
      .then(function () { b.disabled = false; });
  };
})();
