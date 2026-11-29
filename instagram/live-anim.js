/* 라이브 PNG 저장 + 댓글이 올라가는 애니메이션(MP4) */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 30, LV = window.LV;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var K = { gap: 22, bottom: 118, win: 385, fade: 120, bar: 92 };   // 675 기준 좌표

  // 배경·상단·입력창(댓글 제외) 한 장 + 댓글 한 줄씩 따로 캡처
  function layers(W) {
    var el = LV.el, s = W / el.offsetWidth, rows = [], base, cm = $("lvCm");
    el.classList.add("cap");
    var list = LV.S().showCm ? [].slice.call(el.querySelectorAll(".lv-r")) : [];
    var cap = function (n) { return IGImg.capture(n, { scale: s, backgroundColor: null, logging: false }); };
    return document.fonts.ready.then(function () {
      return list.reduce(function (p, r) { return p.then(function () { return cap(r).then(function (c) { rows.push(c); }); }); }, Promise.resolve());
    }).then(function () { cm.style.visibility = "hidden"; return cap(el); })
      .then(function (c) { base = c; return { base: base, rows: rows }; })
      .finally(function () { cm.style.visibility = ""; el.classList.remove("cap"); });
  }

  // tl가 없으면 모든 댓글이 올라온 최종 모습
  function frame(g, L, t, tl) {
    var W = g.canvas.width, H = g.canvas.height, k = W / 675, rows = L.rows, n = rows.length;
    g.drawImage(L.base, 0, 0, W, H);
    if (!n) return;
    var gap = K.gap * k, Yb = H - K.bottom * k, Yv = Yb - K.win * k, fh = K.fade * k;
    var off = L.off || (L.off = document.createElement("canvas")); off.width = W; off.height = H;
    var o = off.getContext("2d");
    var p = rows.map(function (_, i) {
      if (!tl) return 1;
      var x = (t - (tl.t0 + i * tl.gap)) / tl.dur; return x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
    });
    o.save(); o.beginPath(); o.rect(0, 0, W, H - K.bar * k); o.clip();   // 입력창 뒤에서 올라오는 느낌
    rows.forEach(function (r, i) {
      if (p[i] <= 0) return;
      var top = Yb - r.height;
      for (var j = i + 1; j < n; j++) top -= (rows[j].height + gap) * p[j];   // 새 댓글이 들어온 만큼 위로 밀림
      top += (r.height + gap) * (1 - p[i]);
      o.globalAlpha = Math.min(1, p[i] * 1.8); o.drawImage(r, 30 * k, top);
    });
    o.restore(); o.globalAlpha = 1;
    o.globalCompositeOperation = "destination-out";   // 위쪽은 점점 투명하게
    var gr = o.createLinearGradient(0, Yv - fh, 0, Yv); gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    o.fillStyle = gr; o.fillRect(0, 0, W, Yv); o.globalCompositeOperation = "source-over";
    g.drawImage(off, 0, 0);
  }

  $("savePng").onclick = function () {
    var b = this, t = b.textContent; b.disabled = true; b.textContent = "저장 중...";
    layers(2160).then(function (L) {
      var c = document.createElement("canvas"); c.width = L.base.width; c.height = L.base.height;
      frame(c.getContext("2d"), L, 0, null);
      c.toBlob(function (bl) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "instagram-live.png";
        document.body.appendChild(a); a.click(); a.remove(); b.disabled = false; b.textContent = t;
      }, "image/png");
    }).catch(function (e) { console.error(e); b.disabled = false; b.textContent = t; alert("PNG 저장에 실패했습니다."); });
  };

  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function encode(cv, draw, total, onP, alive) {
    if (!window.VideoEncoder) return Promise.reject(new Error("unsupported"));
    var cfg = { codec: "avc1.640033", width: cv.width, height: cv.height, bitrate: 16000000, framerate: FPS, avc: { format: "avc" } };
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

  $("cmPlay").onclick = function () {
    var S = LV.S();
    if (!S.showCm || !S.cm.length) { alert("댓글 표시를 켜고 댓글을 하나 이상 추가해 주세요."); return; }
    var gap = Math.max(0.3, Math.min(5, parseFloat($("iGap").value) || 1.2));
    var box = document.createElement("div"); box.className = "st-an";
    box.innerHTML = '<div class="st-box"><canvas></canvas><p class="st-info">준비 중...</p><div class="st-row"><button type="button" class="st-close">닫기</button><button type="button" class="st-re" disabled>다시 보기</button><button type="button" class="st-save" disabled>영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); }, cv = q("canvas"), g = cv.getContext("2d"), raf, alive = true, L, tl, total;
    q(".st-close").onclick = function () { alive = false; cancelAnimationFrame(raf); box.remove(); };
    function play() {
      cancelAnimationFrame(raf);
      q(".st-info").textContent = "영상 길이 " + total.toFixed(1) + "초";
      var t0; raf = requestAnimationFrame(function step(now) { t0 = t0 || now; var t = Math.min((now - t0) / 1000, total); frame(g, L, t, tl); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.st-close)"), function (b) { b.disabled = on; }); }
    layers(1080).then(function (l) {
      if (!alive) return;
      L = l; cv.width = 1080; cv.height = Math.round(l.base.height / l.base.width * 1080 / 2) * 2;
      tl = { t0: 0.6, gap: gap, dur: 0.55 }; total = tl.t0 + (l.rows.length - 1) * gap + tl.dur + 2;
      lock(false); play();
      q(".st-re").onclick = play;
      q(".st-save").onclick = function () {
        cancelAnimationFrame(raf); lock(true);
        encode(cv, function (t) { frame(g, L, t, tl); }, total, function (p) { q(".st-info").textContent = "영상 만드는 중... " + Math.floor(p * 100) + "%"; }, function () { return alive; })
          .then(function (bl) { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "instagram-live-" + Date.now() + ".mp4"; document.body.appendChild(a); a.click(); a.remove(); q(".st-info").textContent = "저장 완료!"; })
          .catch(function (e) { console.error(e); q(".st-info").textContent = "저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."; })
          .then(function () { lock(false); });
      };
    }).catch(function (e) { console.error(e); q(".st-info").textContent = "준비하지 못했어요."; });
  };
})();
