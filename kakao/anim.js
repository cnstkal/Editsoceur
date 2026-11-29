/* 카카오톡 16:9 애니메이션: 채팅이 아래에서 하나씩 올라오는 미리보기 + 영상 저장 */
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var W = 3840, H = 2160, K = W / 960, FPS = 30;   // 960x540 논리 화면을 4배(4K)로 출력
  var RISE = 0.5, LEAD = 0.5, TAIL = 2.2;          // 올라오는 시간 / 시작 전 / 마지막 정지(초)
  var GAP = 23;                                    // 상단바와 첫 말풍선 사이 간격(960x540 기준)
  var OPT = window.CHAT_ANIM || { bg: "#9dbfd5", file: "kakao-chat" };   // 아이메시지도 같이 씀
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";

  // ----- 프리뷰를 한 번만 캡처해서 상단바 / 말풍선 레이어를 만든다 -----
  function snapshot() {
    var cap = $("cap"), had = cap.className, prev = cap.style.transform;
    var imgs = [].slice.call(cap.querySelectorAll("img"));
    var ready = Promise.all([document.fonts ? document.fonts.ready : 0].concat(imgs.map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })));
    // 테마 클래스(초록, 둥근 프로필 등)는 유지하고 저장 모드 클래스만 뺌
    var base = had.replace(/\s*\b(tp|bgonly)\b/g, "");
    function shot(cls, ratio) {
      cap.className = cls; cap.style.transform = "none";
      var o = { pixelRatio: ratio, cacheBust: true };
      // 사파리는 첫 캡처에서 이미지가 빠지는 경우가 있어 한 번 미리 그린다
      var warm = imgs.length ? htmlToImage.toCanvas(cap, o) : Promise.resolve();
      return warm.then(function () { return htmlToImage.toCanvas(cap, o); });
    }
    var r = {};
    return ready.then(function () {
      cap.className = base; cap.style.transform = "none";
      var top = cap.getBoundingClientRect().top, chat = $("chat");
      r.height = cap.offsetHeight;
      r.head = cap.querySelector(".head").offsetHeight;
      r.pad = parseFloat(getComputedStyle(chat).paddingBottom);
      r.items = [].map.call(chat.children, function (n) { var b = n.getBoundingClientRect(); return { top: b.top - top, bottom: b.bottom - top, len: n.textContent.length, date: n.classList.contains("date"), extra: n.classList.contains("tail") ? 12 : 2 }; });
      // 대화가 아주 길면 브라우저 캔버스 한계를 넘지 않도록 배율을 낮춤
      r.ratio = Math.min(K, Math.sqrt(16000000 / (960 * r.height)));
      return shot(base, r.ratio);
    }).then(function (full) { r.full = full; return shot(base + " tp", r.ratio); })
      .then(function (layer) { r.layer = layer; return r; })
      .finally(function () { cap.className = had; cap.style.transform = prev; });
  }

  // ----- 타임라인: 직전 말풍선 길이만큼 읽을 시간을 준다 -----
  function timeline(items, speed) {
    var t = LEAD, at = items.map(function (m) {
      var now = t;
      t += (m.date ? 0.8 : Math.min(2.2, 0.95 + m.len * 0.035)) * speed;
      return now;
    });
    return { at: at, total: (items.length ? at[at.length - 1] : 0) + RISE + TAIL };
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }

  function draw(g, s, tl, t) {
    var base = H / K - s.pad, q = s.ratio;
    g.globalAlpha = 1; g.fillStyle = OPT.bg; g.fillRect(0, 0, W, H);
    // 지금까지 나온 말풍선 중 마지막 것이 화면 아래에 오도록 전체를 부드럽게 밀어올림
    var shift = null;
    s.items.forEach(function (m, i) {
      if (t < tl.at[i]) return;
      var target = base - m.bottom;
      if (shift === null) shift = target + (m.bottom - m.top);
      shift += (target - shift) * ease((t - tl.at[i]) / RISE);
    });
    s.items.forEach(function (m, i) {
      if (t < tl.at[i]) return;
      var p = ease((t - tl.at[i]) / RISE), y = m.top - 2, h = m.bottom - m.top + 2 + m.extra;
      g.globalAlpha = p;
      g.drawImage(s.layer, 0, y * q, s.layer.width, h * q, 0, (y + shift + (1 - p) * 14) * K, W, h * K);
    });
    g.globalAlpha = 1;
    // 상단바(이름·뒤로가기)는 고정하지 않음: 대화가 위까지 차면 함께 밀려 올라가 사라짐
    var headY = shift === null ? 0 : Math.min(0, s.items[0].top + shift - GAP - s.head);
    if (headY > -s.head) g.drawImage(s.full, 0, 0, s.full.width, s.head * q, 0, headY * K, W, s.head * K);
  }

  // ----- 저장: WebCodecs(MP4, 빠르고 끊김 없음) 우선, 안 되면 화면 녹화 방식 -----
  function loadMuxer() {
    if (window.Mp4Muxer) return Promise.resolve();
    return new Promise(function (ok, no) {
      var sc = document.createElement("script"); sc.src = MUXER; sc.onload = ok;
      sc.onerror = function () { sc.remove(); no(new Error("muxer")); }; document.head.appendChild(sc);
    });
  }
  // 4K를 먼저 시도하고, 기기가 지원하지 않으면 1080p 고비트레이트로 저장
  var TIERS = [
    { w: 3840, h: 2160, br: 30000000, codecs: ["avc1.640034", "avc1.640033"] },
    { w: 1920, h: 1080, br: 16000000, codecs: ["avc1.640028", "avc1.4d0028"] }
  ];
  function encodeMp4(cv, frame, total, onP, alive) {
    if (!window.VideoEncoder || !window.VideoFrame) return Promise.reject(new Error("no webcodecs"));
    return TIERS.reduce(function (p, t) {
      return p.then(function (found) {
        if (found) return found;
        return Promise.all(t.codecs.map(function (c) {
          var want = { codec: c, width: t.w, height: t.h, bitrate: t.br, framerate: FPS, avc: { format: "avc" }, latencyMode: "quality" };
          return VideoEncoder.isConfigSupported(want).then(function (r) { return r.supported ? { t: t, cfg: r.config } : null; }, function () { return null; });
        })).then(function (rs) { return rs.filter(Boolean)[0] || null; });
      });
    }, Promise.resolve(null)).then(function (found) {
      if (!found) throw new Error("no h264");
      var cfg = found.cfg, w = found.t.w, h = found.t.h;
      var small = null;
      if (w !== cv.width) { small = document.createElement("canvas"); small.width = w; small.height = h; }
      return loadMuxer().then(function () {
        var mux = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: "avc", width: w, height: h, frameRate: FPS }, fastStart: "in-memory" });
        var err = null, enc = new VideoEncoder({ output: function (c, m) { mux.addVideoChunk(c, m); }, error: function (e) { err = e; } });
        enc.configure(cfg);
        var n = Math.ceil(total * FPS), i = 0;
        return new Promise(function (ok, no) {
          (function step() {
            try {
              if (err) throw err;
              if (!alive()) { enc.close(); return no(new Error("cancel")); }
              while (i < n && enc.encodeQueueSize < 8) {
                frame(i / FPS);
                if (small) small.getContext("2d").drawImage(cv, 0, 0, w, h);
                var f = new VideoFrame(small || cv, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
                enc.encode(f, { keyFrame: i % (FPS * 2) === 0 }); f.close(); i++;
              }
              onP(i / n);
              if (i < n) return setTimeout(step, 0);
              enc.flush().then(function () { if (err) throw err; enc.close(); mux.finalize(); ok(new Blob([mux.target.buffer], { type: "video/mp4" })); }).catch(no);
            } catch (e) { no(e); }
          })();
        });
      });
    });
  }
  function record(cv, frame, total, onP, alive) {
    if (!window.MediaRecorder || !cv.captureStream) return Promise.reject(new Error("unsupported"));
    var type = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
    if (!type) return Promise.reject(new Error("unsupported"));
    return new Promise(function (ok, no) {
      frame(0);
      var stream = cv.captureStream(FPS), rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 30000000 }), parts = [];
      rec.ondataavailable = function (e) { if (e.data.size) parts.push(e.data); };
      rec.onerror = function (e) { no(e.error || e); };
      rec.onstop = function () { stream.getTracks().forEach(function (k) { k.stop(); }); alive() ? ok(new Blob(parts, { type: type.split(";")[0] })) : no(new Error("cancel")); };
      rec.start();
      var t0 = performance.now();
      (function step() {
        var t = (performance.now() - t0) / 1000;
        frame(Math.min(t, total)); onP(Math.min(1, t / total));
        if (t < total && alive()) requestAnimationFrame(step); else rec.stop();
      })();
    });
  }
  function download(blob) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    var d = new Date(), p2 = function (n) { return String(n).padStart(2, "0"); };
    var stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
    a.download = OPT.file + "-16x9-anim-" + stamp + (blob.type.indexOf("mp4") >= 0 ? ".mp4" : ".webm");
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }

  // ----- 미리보기 창 -----
  function open(s) {
    var box = document.createElement("div"); box.className = "an";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="an-speed">' + SPEEDS.map(function (v, i) { return '<button type="button" data-s="' + i + '"' + (v[1] === 1 ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    cv.style.background = OPT.bg;
    var speed = 1, tl, raf = 0, alive = true, busy = false;
    var frame = function (t) { draw(g, s, tl, t); };
    var length = function () { q(".an-info").textContent = "영상 길이 약 " + Math.round(tl.total) + "초 · 3840×2160 (4K)"; };
    function play() {
      cancelAnimationFrame(raf); tl = timeline(s.items, speed); length();
      var t0 = null;
      raf = requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var t = (now - t0) / 1000; frame(Math.min(t, tl.total));
        if (t < tl.total) raf = requestAnimationFrame(step);
      });
    }
    function lock(on) { busy = on; [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    q(".an-replay").onclick = play;
    q(".an-speed").onclick = function (e) {
      var b = e.target.closest("[data-s]"); if (!b || busy) return;
      speed = SPEEDS[+b.dataset.s][1];
      [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
    };
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      var live = function () { return alive; };
      var prog = function (p) { q(".an-info").textContent = "영상 만드는 중... " + Math.floor(p * 100) + "% (창을 닫지 마세요)"; };
      prog(0);
      encodeMp4(cv, frame, tl.total, prog, live)
        .catch(function (e) { if (!alive) throw e; return record(cv, frame, tl.total, prog, live); })
        .then(function (bl) { if (!alive) return; download(bl); q(".an-info").textContent = "저장 완료!"; })
        .catch(function () { if (alive) q(".an-info").textContent = "이 브라우저에서는 영상 저장에 실패했어요. 최신 크롬이나 사파리에서 다시 시도해 주세요."; })
        .then(function () { if (alive) lock(false); });
    };
    play();
  }

  $("anim").onclick = function () {
    var b = this, label = b.textContent;
    if (!$("chat").children.length) { alert("먼저 말풍선을 추가해 주세요."); return; }
    b.disabled = true; b.textContent = "준비 중...";
    snapshot().then(open).catch(function () { alert("애니메이션을 준비하지 못했습니다."); })
      .then(function () { b.disabled = false; b.textContent = label; });
  };
})();
