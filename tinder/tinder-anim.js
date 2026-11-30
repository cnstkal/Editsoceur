/* 틴더 스와이프 애니메이션: 카드가 넘어가는 영상(그린스크린 MP4 / 투명 MOV)을 직접 그려서 저장 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 1080, H = 1350;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]], GREEN = "#00ff00";
  var keyOf = function (i) { return i; };
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ----- 관리할 설정: 스와이프 순서, 카드마다 보여 주는 시간, 속도, 끝 대기 -----
  var cfg = { speed: 1, tail: 1, items: [{ dir: 1, wait: 0.9 }, { dir: -1, wait: 0.9 }, { dir: 1, wait: 0.9 }] };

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
        var t = i / FPS, key = keyOf(i); onP(i / n); i++;
        if (key in seen) { frames.push(seen[key]); return step(); }
        draw(t);
        cv.toBlob(function (b) {
          if (!b) return no(new Error("png"));
          frames.push(seen[key] = blobs.push(b) - 1); step();
        }, "image/png");
      })();
    });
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


  // ----- 카드 크기와 움직임 계산 (화면의 스와이프와 같은 물리) -----
  var CH = Math.round(H * 0.86), CW = Math.round(CH * 1118 / 1988), K = CW / 430;
  function simulate() {
    var fr = [], ts = cfg.speed, dts = 1 / (FPS * ts);
    function idle(sec) { for (var n = Math.round(sec * FPS); n > 0; n--) fr.push({ x: 0, y: 0, r: 0, o: 1, d: 0 }); }
    var rotOf = function (x) { return clamp(x / (CW * 0.5) * 15, -20, 20); };
    cfg.items.forEach(function (it) {
      idle(it.wait);
      var dir = it.dir, target = dir * 0.44 * CW, steps = Math.max(2, Math.round(0.4 * FPS * ts)), x = 0, y = 0, u, i, last = 0;
      for (i = 1; i <= steps; i++) {                      // 손가락이 점점 빨라지며 밀고 감
        u = i / steps; x = target * Math.pow(u, 1.8); y = 0.045 * CW * u;
        fr.push({ x: x, y: y, r: rotOf(x), o: 1, d: dir }); if (i === steps - 1) last = x;
      }
      var vx = (x - last) / dts, vy = 0.045 * CW / (0.4 * ts) * 0.6, x0 = x, r0 = rotOf(x);
      vx = dir * Math.max(Math.abs(vx), 1100 * K); vy = clamp(vy, -700 * K, 700 * K);
      var endX = dir * ((W + CW) / 2 + CW * 0.95), prog = 0;
      while (prog < 1 && fr.length < 20000) {             // 놓은 속도를 이어받아 가속하며 화면 밖으로
        vx += dir * 2600 * K * dts; x += vx * dts; y += vy * dts; vy *= Math.pow(0.985, dts * 60);
        prog = clamp((x - x0) / (endX - x0), 0, 1);
        fr.push({ x: x, y: y, r: clamp(r0 + (x - x0) / CW * 16, -40, 40), o: prog > 0.72 ? 1 - (prog - 0.72) / 0.28 : 1, d: dir });
      }
    });
    idle(cfg.tail);
    return fr;
  }

  // ----- 그리기 -----
  function stampBox(g, s, text, color, right, o, deg) {
    var fs = 0.13 * CW, x0 = (W - CW) / 2, y0 = (H - CH) / 2;
    g.font = "900 " + fs + 'px Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    if ("letterSpacing" in g) g.letterSpacing = (0.04 * fs) + "px";
    var tw = g.measureText(text).width, bw = tw + 2 * 0.57 * fs, bh = 1.05 * fs + 2 * 0.25 * fs, bd = 0.15 * fs;
    var bx = right ? x0 + CW * 0.94 - bw : x0 + CW * 0.06, by = y0 + CH * 0.08;
    g.save(); g.globalAlpha *= o; g.translate(bx + bw / 2, by + bh / 2); g.rotate(deg * Math.PI / 180); g.scale(0.7 + 0.3 * o, 0.7 + 0.3 * o);
    g.strokeStyle = color; g.fillStyle = color; g.lineWidth = bd; g.beginPath();
    var rx = bd / 2, ry = bd / 2, w = bw - bd, h = bh - bd, r = 0.4 * fs;
    g.moveTo(-w / 2 + r, -h / 2); g.arcTo(w / 2, -h / 2, w / 2, h / 2, r); g.arcTo(w / 2, h / 2, -w / 2, h / 2, r); g.arcTo(-w / 2, h / 2, -w / 2, -h / 2, r); g.arcTo(-w / 2, -h / 2, w / 2, -h / 2, r); g.closePath(); g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 0, 0.04 * fs); g.restore();
  }
  function drawFrame(g, card, f, bg) {
    var x0 = (W - CW) / 2, y0 = (H - CH) / 2, p = clamp(Math.abs(f.x) / (CW * 0.5), 0, 1);
    g.clearRect(0, 0, W, H); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); }
    for (var i = 2; i >= 1; i--) {                        // 뒤 카드: 앞 카드가 비켜날수록 커지며 올라옴
      var s0 = 1 - i * 0.06, s1 = 1 - (i - 1) * 0.06, t0 = i * 0.022 * CH, t1 = (i - 1) * 0.022 * CH;
      var s = s0 + (s1 - s0) * p, ty = t0 + (t1 - t0) * p;
      g.save(); g.translate(W / 2, H / 2 + ty); g.scale(s, s); g.drawImage(card, -CW / 2, -CH / 2, CW, CH); g.restore();
    }
    var px = W / 2, py = y0 + CH * 1.18;                   // 회전축: 카드 아래쪽 한 점
    g.save(); g.translate(px, py); g.translate(f.x, f.y); g.rotate(f.r * Math.PI / 180); g.translate(-px, -py);
    g.globalAlpha = f.o; g.drawImage(card, x0, y0, CW, CH);
    var so = clamp((Math.abs(f.x) - CW * 0.03) / (CW * 0.3), 0, 1);
    if (so > 0 && f.x > 0) stampBox(g, 0, "LIKE", "#3ad99a", false, so, -17);
    if (so > 0 && f.x < 0) stampBox(g, 0, "NOPE", "#ff4a5f", true, so, 17);
    g.restore();
  }

  // ----- 편집 탭: 스와이프 순서·시간 관리 -----
  var st = document.createElement("style");
  st.textContent = ".an-row{display:flex;gap:6px;align-items:center;margin-bottom:8px}.an-row b{flex:none;width:22px;text-align:center;font-size:13px;color:#8a8f98}.an-row select,.an-row input{height:44px!important;margin:0!important;min-width:0;border:1px solid #e3e5e8;border-radius:12px;background:#fff;font:inherit;font-size:15px;padding:0 10px}.an-row select{flex:1 1 0}.an-row input{flex:0 0 58px;width:58px!important;padding:0 6px}.an-row button{flex:none;height:44px;padding:0 9px;border-radius:12px;background:#f2f3f5;font-size:13px;font-weight:700}.an-row .x{color:#e8457a}.an-add{display:flex;gap:8px;margin:4px 0 14px}.an-add button,.an-go{height:46px;border-radius:12px;background:#f2f3f5;font-weight:700;font-size:14px;flex:1}.an-go{width:100%;background:#e8457a;color:#fff;margin-top:6px;font-size:15px}.an-sum{font-size:12px;color:#8a8f98;margin:2px 0 12px}.an-tinder .an-box canvas{max-height:56vh;background:#0f0}.an-tinder .an-box canvas[data-m=alpha]{background:repeating-conic-gradient(#d9dbe0 0 25%,#f2f3f5 0 50%) 0 0/20px 20px}.an-tinder .an-speed{margin-top:12px}";
  document.head.appendChild(st);
  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "../kakao/anim.css?v=1"; document.head.appendChild(css);

  function sum() { var t = simulate().length / FPS; $("aSum").textContent = "스와이프 " + cfg.items.length + "번 · 영상 길이 약 " + t.toFixed(1) + "초 · " + W + "×" + H; }
  function drawList() {
    var list = $("aList"); list.innerHTML = "";
    cfg.items.forEach(function (it, i) {
      var row = document.createElement("div"); row.className = "an-row";
      row.innerHTML = "<b>" + (i + 1) + '</b><select aria-label="' + (i + 1) + '번째 방향"><option value="1">좋아요 ▶</option><option value="-1">◀ 싫어요</option></select><input type="number" min="0" max="30" step="0.1" aria-label="' + (i + 1) + '번째 카드 체류 시간(초)"><button type="button" class="u" aria-label="위로">↑</button><button type="button" class="d" aria-label="아래로">↓</button><button type="button" class="x" aria-label="삭제">✕</button>';
      var sel = row.querySelector("select"), inp = row.querySelector("input");
      sel.value = String(it.dir); inp.value = it.wait;
      sel.onchange = function () { it.dir = +sel.value; sum(); };
      inp.oninput = function () { it.wait = clamp(+inp.value || 0, 0, 30); sum(); };
      row.querySelector(".u").onclick = function () { if (i) { cfg.items.splice(i - 1, 0, cfg.items.splice(i, 1)[0]); drawList(); } };
      row.querySelector(".d").onclick = function () { if (i < cfg.items.length - 1) { cfg.items.splice(i + 1, 0, cfg.items.splice(i, 1)[0]); drawList(); } };
      row.querySelector(".x").onclick = function () { if (cfg.items.length > 1) { cfg.items.splice(i, 1); drawList(); } };
      list.appendChild(row);
    });
    sum();
  }
  $("aSpeed").innerHTML = SPEEDS.map(function (v) { return '<option value="' + v[1] + '"' + (v[1] === 1 ? " selected" : "") + ">" + v[0] + "</option>"; }).join("");
  $("aSpeed").onchange = function () { cfg.speed = +this.value; sum(); };
  $("aTail").oninput = function () { cfg.tail = clamp(+this.value || 0, 0, 30); sum(); };
  $("aAddL").onclick = function () { cfg.items.push({ dir: 1, wait: 0.9 }); drawList(); };
  $("aAddN").onclick = function () { cfg.items.push({ dir: -1, wait: 0.9 }); drawList(); };
  drawList();

  // ----- 카드 한 장을 이미지로 찍어 두기 -----
  function snap() {
    var p = $("post"), o = p.style.transform; p.style.transform = "none"; document.body.classList.add("sw-save");
    var done = function () { document.body.classList.remove("sw-save"); p.style.transform = o; };
    return (document.fonts && document.fonts.ready || Promise.resolve()).then(function () {
      return html2canvas(p, { scale: CH / 1988, width: 1118, height: 1988, backgroundColor: null, useCORS: true, logging: false });
    }).then(function (c) { done(); return c; }, function (e) { done(); throw e; });
  }

  // ----- 미리보기 창 -----
  $("aOpen").onclick = function () {
    var b = this; b.disabled = true; b.textContent = "준비 중...";
    snap().then(open).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
      .then(function () { b.disabled = false; b.textContent = "애니메이션 미리보기 · 영상 저장"; });
  };
  function open(card) {
    var box = document.createElement("div"); box.className = "an an-phone an-tinder";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="an-speed an-modes"><button type="button" data-m="green" class="on">그린스크린 (MP4)</button><button type="button" data-m="alpha">투명 배경 (MOV)</button></div>' +
      '<div class="an-speed an-speeds">' + SPEEDS.map(function (v) { return '<button type="button" data-s="' + v[1] + '"' + (v[1] === cfg.speed ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    var raf = 0, alive = true, mode = "green", frames = simulate(), total = frames.length / FPS;
    var info = function (t) { q(".an-info").textContent = t; };
    var at = function (t) { return frames[clamp(Math.round(t * FPS), 0, frames.length - 1)]; };
    function draw(t) { drawFrame(g, card, at(t), mode === "green" ? GREEN : null); }
    keyOf = function (i) { var f = frames[Math.min(i, frames.length - 1)]; return [f.x, f.y, f.r, f.o].map(function (v) { return v.toFixed(2); }).join(","); };
    function play() {
      cancelAnimationFrame(raf); frames = simulate(); total = frames.length / FPS; info("영상 길이 " + total.toFixed(1) + "초 · " + W + "×" + H);
      var t0 = null;
      raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); draw(t); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (x) { x.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close; q(".an-replay").onclick = play;
    q(".an-modes").onclick = function (e) {
      var x = e.target.closest("[data-m]"); if (!x) return; mode = x.dataset.m; cv.dataset.m = mode;
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === x); }); play();
    };
    q(".an-speeds").onclick = function (e) {
      var x = e.target.closest("[data-s]"); if (!x) return; cfg.speed = +x.dataset.s; $("aSpeed").value = String(cfg.speed);
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === x); }); sum(); play();
    };
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      var green = mode === "green", prog = function (v) { info("영상 만드는 중... " + Math.floor(v * 100) + "% (창을 닫지 마세요)"); };
      (green ? encode : movEncode)(cv, draw, total, prog, function () { return alive; })
        .then(function (bl) {
          if (!alive) return;
          var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "tinder-swipe-" + (green ? "greenscreen-" : "transparent-") + Date.now() + (green ? ".mp4" : ".mov");
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); info("저장 완료!");
        })
        .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
        .then(function () { if (alive) { lock(false); draw(total); } });
    };
    play();
  }
})();
