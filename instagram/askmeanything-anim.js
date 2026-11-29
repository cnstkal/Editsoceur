/* 질문 카드가 아래에서 위로 올라오는 애니메이션(MP4) */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, S = 1932, MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var W = 1080, H = 1350, CW = 860;               // 4:5 화면, 카드 폭
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var LEAD = 0.2, DUR = 1.2, HOLD = 1.8;          // 시작 전 / 올라오는 시간 / 마지막 정지(초)
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  // 부드럽게 출발해서 부드럽게 멈추는 감속 곡선 (튕김 없음)
  function ease(x) { var k = 8, f = function (v) { return 1 - (1 + k * v) * Math.exp(-k * v); }; return f(x) / f(1); }

  // 카드만 잘라서 캡처 (변형 없이, 둥근 모서리 바깥은 투명)
  function snap() {
    var zs = $("zoom"), t = zs.style.transform; zs.style.transform = "none";
    var c = zs.querySelector(".card"), r;
    return document.fonts.ready.then(function () {
      r = { x: c.offsetLeft, y: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight };
      return IGImg.capture(zs, { width: S, height: S, scale: CW / r.w, backgroundColor: null, logging: false });
    }).then(function (img) {
      var k = img.width / S, out = document.createElement("canvas");
      var fit = Math.min(1, (H - 80) / (r.h * CW / r.w));   // 질문이 길면 화면 안에 들어오게 축소
      out.width = Math.round(CW * fit); out.height = Math.round(r.h * CW / r.w * fit);
      out.getContext("2d").drawImage(img, r.x * k, r.y * k, r.w * k, r.h * k, 0, 0, out.width, out.height);
      return out;
    }).finally(function () { zs.style.transform = t; });
  }

  // t초 시점의 프레임: 카드가 화면 아래에서 올라와 가운데에 멈춤
  function frame(g, img, t, bg) {
    var p = Math.max(0, Math.min(1, (t - LEAD) / DUR)), end = (H - img.height) / 2;
    g.clearRect(0, 0, W, H); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); }
    // 아래 화면 끝에서 잘린 채 밀려 올라오지 않도록, 올라오는 동안 서서히 나타나게 함
    g.globalAlpha = Math.min(1, ease(p) * 1.4);
    g.drawImage(img, (W - img.width) / 2, H + (end - H) * ease(p));
    g.globalAlpha = 1;
  }

  // ----- 투명 MOV (PNG 코덱, 알파 유지): 알림 애니메이션과 같은 방식 -----
  function bytes(list) {   // [바이트수, 값] 목록을 빅엔디언으로
    var out = [];
    list.forEach(function (f) { for (var i = f[0] - 1; i >= 0; i--) out.push(Math.floor(f[1] / Math.pow(256, i)) % 256); });
    return new Uint8Array(out);
  }
  function str(s) { return new Uint8Array(s.split("").map(function (c) { return c.charCodeAt(0); })); }
  function u32(v) { return v.map(function (x) { return [4, x]; }); }
  function atom(type) {
    var parts = [].slice.call(arguments, 1), len = parts.reduce(function (n, p) { return n + (p.size !== undefined ? p.size : p.length); }, 8);
    var out = new Uint8Array(len), at = 8;
    out.set(bytes([[4, len]]), 0); out.set(str(type), 4);
    parts.forEach(function (p) { out.set(p, at); at += p.length; });
    return out;
  }
  // frames: 프레임 순서대로의 그림 번호, blobs: 서로 다른 PNG. 같은 그림은 한 번만 저장하고 다시 가리킴
  function mov(blobs, frames, W, H) {
    var n = frames.length, offs = [], at = 0;
    var ftyp = atom("ftyp", str("qt  "), bytes(u32([512])), str("qt  "));
    at = ftyp.length + 8;
    blobs.forEach(function (b) { offs.push(at); at += b.size; });
    var mdatSize = at - ftyp.length;
    var matrix = u32([0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000]);
    var entry = atom("png ", bytes([[6, 0], [2, 1], [2, 0], [2, 0], [4, 0], [4, 0], [4, 1023], [2, W], [2, H], [4, 0x480000], [4, 0x480000], [4, 0], [2, 1]]),
      new Uint8Array(32), bytes([[2, 32], [2, 0xffff]]));
    var stbl = atom("stbl",
      atom("stsd", bytes(u32([0, 1])), entry),
      atom("stts", bytes(u32([0, 1, n, 1]))),
      atom("stsc", bytes(u32([0, 1, 1, 1, 1]))),
      atom("stsz", bytes(u32([0, 0, n].concat(frames.map(function (f) { return blobs[f].size; }))))),
      atom("stco", bytes(u32([0, n].concat(frames.map(function (f) { return offs[f]; }))))));
    var dinf = atom("dinf", atom("dref", bytes(u32([0, 1])), atom("url ", bytes(u32([1])))));
    var moov = atom("moov",
      atom("mvhd", bytes(u32([0, 0, 0, FPS, n, 0x10000]).concat([[2, 0x100], [10, 0]], matrix, u32([0, 0, 0, 0, 0, 0, 2])))),
      atom("trak",
        atom("tkhd", bytes(u32([7, 0, 0, 1, 0, n, 0, 0, 0, 0]).concat(matrix, u32([W * 65536, H * 65536])))),
        atom("mdia",
          atom("mdhd", bytes(u32([0, 0, 0, FPS, n]).concat([[2, 0], [2, 0]]))),
          atom("hdlr", bytes(u32([0])), str("mhlrvide"), new Uint8Array(13)),
          atom("minf", atom("vmhd", bytes([[4, 1], [8, 0]])), atom("hdlr", bytes(u32([0])), str("dhlralis"), new Uint8Array(13)), dinf, stbl))));
    return new Blob([ftyp, bytes([[4, mdatSize]]), str("mdat")].concat(blobs, [moov]), { type: "video/quicktime" });
  }

  function movEncode(cv, draw, total, onP, alive) {
    var n = Math.ceil(total * FPS), blobs = [], frames = [], seen = {}, i = 0, g = cv.getContext("2d");
    return new Promise(function (ok, no) {
      (function step() {
        if (!alive()) return no(new Error("cancel"));
        if (i >= n) return ok(mov(blobs, frames, cv.width, cv.height));
        var t = i / FPS, key = Math.max(0, Math.min(t - LEAD, DUR)).toFixed(4); onP(i / n); i++;
        if (key in seen) { frames.push(seen[key]); return step(); }
        draw(t);
        cv.toBlob(function (b) {
          if (!b) return no(new Error("png"));
          frames.push(seen[key] = blobs.push(b) - 1); step();
        }, "image/png");
      })();
    });
  }
  function download(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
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

  var GREEN = "#00ff00";
  $("upPlay").onclick = function () {
    var box = document.createElement("div"); box.className = "an an-phone an-ask";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="an-speed an-modes"><button type="button" data-m="green" class="on">그린스크린 (MP4)</button><button type="button" data-m="alpha">투명 배경 (MOV)</button></div>' +
      '<div class="an-speed an-speeds">' + SPEEDS.map(function (v, i) { return '<button type="button" data-s="' + i + '"' + (v[1] === 1 ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      '<div class="an-info" aria-live="polite">준비 중...</div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay" disabled>다시 보기</button><button type="button" class="an-save" disabled>영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (s) { return box.querySelector(s); }, cv = q("canvas"), g = cv.getContext("2d");
    var raf = 0, alive = true, img, mode = "green", speed = 1, total = LEAD + DUR + HOLD;
    var info = function (t) { q(".an-info").textContent = t; };
    var length = function () { total = (LEAD + DUR + HOLD) * speed; info("영상 길이 " + total.toFixed(1) + "초 · " + W + "×" + H); };
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    function draw(t) { frame(g, img, t / speed, mode === "green" ? GREEN : null); }
    function play() {
      cancelAnimationFrame(raf); length(); var t0 = null;
      raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); draw(t); if (t < total) raf = requestAnimationFrame(step); });
    }
    q(".an-replay").onclick = play;
    q(".an-modes").onclick = function (e) {
      var b = e.target.closest("[data-m]"); if (!b || !img) return;
      mode = b.dataset.m; cv.dataset.m = mode;
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
    };
    q(".an-speeds").onclick = function (e) {
      var b = e.target.closest("[data-s]"); if (!b || !img) return;
      speed = SPEEDS[+b.dataset.s][1];
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
    };
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      var green = mode === "green", live = function () { return alive; };
      var prog = function (p) { info("영상 만드는 중... " + Math.floor(p * 100) + "% (창을 닫지 마세요)"); };
      (green ? encode : movEncode)(cv, draw, total, prog, live)
        .then(function (bl) { if (!alive) return; download(bl, "ask-anything-" + (green ? "greenscreen-" : "transparent-") + Date.now() + (green ? ".mp4" : ".mov")); info("저장 완료!"); })
        .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
        .then(function () { if (alive) { lock(false); draw(total); } });
    };
    snap().then(function (c) {
      if (!alive) return;
      img = c; q(".an-replay").disabled = false; q(".an-save").disabled = false; play();
    }).catch(function (e) { console.error(e); info("준비하지 못했어요."); });
  };
})();
