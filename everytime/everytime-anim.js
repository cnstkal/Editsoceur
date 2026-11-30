/* 에브리타임 게시물·게시판: 본문이 아래로 스크롤되는 영상 (MP4). 상단 헤더와 하단 입력창은 고정 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 1080;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function ease(x, k) { var f = function (v) { return 1 - (1 + k * v) * Math.exp(-k * v); }; return f(x) / f(1); }

  // 스크롤 계획 (인스타·위버스와 같은 리듬)
  var DIST = [0.46, 0.62, 0.38, 0.55, 0.43], MOVE = [1.15, 1.3, 1.0, 1.2, 1.1], REST = [0.45, 0.8, 0.3, 0.6, 0.4];
  function plan(max, view) {
    var list = [], y = 0, t = 0.8, i = 0;
    while (y < max - 0.5) {
      var d = DIST[i % 5] * view, left = max - y;
      if (left - d < view * 0.18) d = left;
      var dur = MOVE[i % 5];
      list.push({ t: t, dur: dur, from: y, d: d, k: 6.5 + (i % 3) * 0.6 });
      y += d; t += dur + (y < max - 0.5 ? REST[i % 5] : 0); i++;
    }
    return { list: list, total: t + 1.5 };
  }
  function position(p, t) {
    var y = 0;
    p.list.forEach(function (s) { if (t >= s.t) y = s.from + s.d * ease(Math.min(1, (t - s.t) / s.dur), s.k); });
    return y;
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

  function modal(cw, ch, total, draw, file) {
    var box = document.createElement("div"); box.className = "an an-phone an-everytime";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + cw + '" height="' + ch + '"></canvas>' +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    var raf = 0, alive = true;
    var info = function (t) { q(".an-info").textContent = t; };
    var frame = function (t) { draw(g, t); };
    function play() {
      cancelAnimationFrame(raf); info("영상 길이 " + total.toFixed(1) + "초 · " + cw + "×" + ch);
      var t0 = null;
      raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); frame(t); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    q(".an-replay").onclick = play;
    q(".an-save").onclick = function () {
      cancelAnimationFrame(raf); lock(true);
      encode(cv, frame, total, function (v) { info("영상 만드는 중... " + Math.floor(v * 100) + "% (창을 닫지 마세요)"); }, function () { return alive; })
        .then(function (bl) {
          if (!alive) return;
          var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = file + "-" + Date.now() + ".mp4";
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); info("저장 완료!");
        })
        .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
        .then(function () { if (alive) lock(false); });
    };
    play();
  }

  // 편집 패널의 '초기화 · PNG 저장' 버튼 바로 위에 애니메이션 모드 버튼 배치
  function setup(run) {
    var link = document.createElement("link"); link.rel = "stylesheet"; link.href = "../kakao/anim.css?v=1"; document.head.appendChild(link);
    var st = document.createElement("style");
    st.textContent = ".ev-host{margin:0 0 12px}.ev-note{margin:0 0 12px;font-size:13px;color:#858b94}.ev-btn{display:block;width:100%;height:52px;margin:0 0 12px;border:0;border-radius:14px;background:var(--pk,#e8457a);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}.ev-btn:disabled{opacity:.6}.an-everytime.an-phone .an-box canvas{max-height:56vh}";
    document.head.appendChild(st);
    var host = document.createElement("div"); host.className = "ev-host";
    host.innerHTML = '<p class="ev-note">본문이 아래로 스크롤되는 영상으로 저장해요. 상단 헤더와 하단 입력창은 고정돼요.</p><button type="button" class="ev-btn" id="evBtn">애니메이션 모드</button>';
    var acts = document.querySelector(".ps-side .ps-acts");
    acts.parentNode.insertBefore(host, acts);
    var btn = host.querySelector("#evBtn");
    btn.onclick = function () {
      btn.disabled = true; btn.textContent = "준비 중...";
      Promise.resolve().then(run).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
        .then(function () { btn.disabled = false; btn.textContent = "애니메이션 모드"; });
    };
  }

  // rootId: 화면 전체, contentSel: 스크롤되는 본문, bottomSel: 고정된 하단 입력창(없으면 null), file: 저장 파일 이름
  function scrollPage(rootId, contentSel, bottomSel, file) {
    var root = $(rootId), content = root.querySelector(contentSel), bottom = bottomSel ? root.querySelector(bottomSel) : null;
    var RH = root.offsetHeight, k = W / root.offsetWidth, H = Math.round(RH * k / 2) * 2;
    var y0 = content.offsetTop, y1 = bottom ? bottom.offsetTop : RH, view = y1 - y0;
    setup(function () {
      var o = { ov: root.style.overflow, h: root.style.height, ar: root.style.aspectRatio, bv: bottom ? bottom.style.visibility : "", ch: content.style.height, co: content.style.overflow };
      var restore = function () { root.style.overflow = o.ov; root.style.height = o.h; root.style.aspectRatio = o.ar; if (bottom) bottom.style.visibility = o.bv; content.style.height = o.ch; content.style.overflow = o.co; };
      var opt = { scale: k, backgroundColor: "#ffffff", useCORS: true, logging: false };
      return html2canvas(root, opt).then(function (orig) {
        var inH = content.scrollHeight, max = Math.max(0, inH - view);
        if (!max) { alert("내용이 짧아 스크롤할 부분이 없어요."); return; }
        // 본문 요소만 펼쳐서 캡처 (루트 높이 제한을 받지 않도록). 본문 위쪽 0px = 본문 시작점
        content.style.height = inH + "px"; content.style.overflow = "visible";
        if (bottom) bottom.style.visibility = "hidden";
        return html2canvas(content, opt).then(function (full) {
          restore();
          var p = plan(max, view);
          var draw = function (g, t) {
            var y = position(p, t);
            g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
            g.drawImage(orig, 0, 0, orig.width, y0 * k, 0, 0, W, y0 * k);                                      // 상단 헤더 (고정)
            g.drawImage(full, 0, y * k, full.width, view * k, 0, y0 * k, W, view * k);                         // 본문 (스크롤)
            if (bottom) g.drawImage(orig, 0, y1 * k, orig.width, (RH - y1) * k, 0, y1 * k, W, (RH - y1) * k); // 하단 입력창 (고정)
          };
          modal(W, H, p.total, draw, file);
        }, function (e) { restore(); throw e; });
      }, function (e) { restore(); throw e; });
    });
  }

  if ($("pf")) scrollPage("pf", ".epo", ".pin", "everytime-post-scroll");
  if ($("ef")) scrollPage("ef", ".elst", null, "everytime-board-scroll");
})();
