/* 위버스 게시글: 본문이 아래로 스크롤되는 영상 / 위버스 스토리: 하단 재생 막대가 차오르는 영상 (MP4). 상단·하단 바는 고정 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 1080;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function ease(x, k) { var f = function (v) { return 1 - (1 + k * v) * Math.exp(-k * v); }; return f(x) / f(1); }

  // 스크롤 계획 (인스타 게시물 스크롤과 같은 리듬)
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

  // 미리보기 창 (재생·다시 보기·저장)
  function modal(cw, ch, total, draw, file) {
    var box = document.createElement("div"); box.className = "an an-phone an-weverse";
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

  // 편집 패널의 '애니메이션 모드' 탭에 넣을 버튼 공통 설정
  // 편집 패널의 '초기화 · PNG 저장' 버튼 바로 위에 애니메이션 모드 영역을 만듦
  function makeHost() {
    var host = document.createElement("div"); host.className = "wa-host";
    var acts = document.querySelector(".ps-side .ps-acts");
    acts.parentNode.insertBefore(host, acts);
    return host;
  }
  function setupButton(host, note, onClick) {
    var link = document.createElement("link"); link.rel = "stylesheet"; link.href = "../kakao/anim.css?v=1"; document.head.appendChild(link);
    var st = document.createElement("style");
    st.textContent = ".wa-note{margin:0 0 12px;font-size:13px;color:#858b94}.wa-host{margin:0 0 12px}.wa-btn{display:block;width:100%;height:52px;margin:0 0 12px;border:0;border-radius:14px;background:var(--pk,#e8457a);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}.wa-btn:disabled{opacity:.6}.wa-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px;font-size:14px;font-weight:500}.wa-row input{flex:0 0 35%;width:35%;height:44px;padding:0 12px;font-size:16px;border:1px solid #e9eaee;border-radius:12px}.an-weverse.an-phone .an-box canvas{max-height:56vh}";
    document.head.appendChild(st);
    host.innerHTML = '<p class="wa-note">' + note + '</p><button type="button" class="wa-btn" id="waBtn">애니메이션 모드</button>';
    var btn = host.querySelector("#waBtn");
    btn.onclick = function () {
      btn.disabled = true; btn.textContent = "준비 중...";
      Promise.resolve().then(onClick).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
        .then(function () { btn.disabled = false; btn.textContent = "애니메이션 모드"; });
    };
  }

  // ----- 게시글: 본문을 펼쳐 캡처한 뒤, 상단 바·하단 메뉴는 두고 본문만 아래로 스크롤 -----
  function postPage() {
    var wp = $("wp"), sc = wp.querySelector(".sc"), inn = $("in"), VIEW = 686, TOP = 76, BOT = 90, VH = 852;
    var k = W / 393, H = Math.round(VH * k / 2) * 2;
    setupButton(makeHost(), "본문이 아래로 스크롤되는 영상으로 저장해요. 상단 바와 하단 메뉴는 고정돼요.", function () {
      var s = { h: wp.style.height, o: wp.style.overflow, scH: sc.style.height, scB: sc.style.bottom, scO: sc.style.overflow, tf: inn.style.transform };
      var restore = function () { wp.style.height = s.h; wp.style.overflow = s.o; sc.style.height = s.scH; sc.style.bottom = s.scB; sc.style.overflow = s.scO; inn.style.transform = s.tf; };
      return html2canvas(wp, { scale: k, backgroundColor: "#fff", useCORS: true, logging: false }).then(function (orig) {
        var inH = inn.scrollHeight, max = Math.max(0, inH - VIEW);
        wp.style.overflow = "visible"; wp.style.height = Math.max(VH, TOP + inH) + "px";
        sc.style.bottom = "auto"; sc.style.height = inH + "px"; sc.style.overflow = "visible"; inn.style.transform = "none";
        return html2canvas(wp, { scale: k, backgroundColor: "#fff", useCORS: true, logging: false }).then(function (full) {
          restore();
          if (!max) { alert("내용이 짧아 스크롤할 부분이 없어요."); return; }
          var p = plan(max, VIEW), cv;
          var draw = function (g, t) {
            var y = position(p, t);
            g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
            g.drawImage(full, 0, (TOP + y) * k, full.width, VIEW * k, 0, TOP * k, W, VIEW * k);   // 본문
            g.drawImage(orig, 0, 0, orig.width, TOP * k, 0, 0, W, TOP * k);                        // 상단 바 (고정)
            g.drawImage(orig, 0, (VH - BOT) * k, orig.width, BOT * k, 0, (VH - BOT) * k, W, BOT * k); // 하단 메뉴 (고정)
          };
          modal(W, H, p.total, draw, "weverse-post-scroll");
        });
      }).catch(function (e) { restore(); throw e; });
    });
  }

  // ----- 스토리: 화면은 그대로, 하단 재생 막대만 0%에서 차오름 -----
  function storyPage() {
    var ws = $("ws"), tk = ws.querySelector(".tk"), fillEl = tk.querySelector("i"), knob = tk.querySelector("b"), k = W / 393, VH = 852, H = Math.round(VH * k / 2) * 2;
    var host = makeHost();
    setupButton(host, "화면은 그대로 두고, 아래 재생 막대가 0%에서 100%까지 차오르는 영상으로 저장해요.", function () {
      var dur = $("wDur"), D = Math.max(1, Math.min(30, parseFloat(dur && dur.value) || 5));
      var r0 = ws.getBoundingClientRect(), sc = r0.width / ws.offsetWidth, tr = tk.getBoundingClientRect();
      var geo = { x: (tr.left - r0.left) / sc * k, y: (tr.top - r0.top) / sc * k, w: tr.width / sc * k, h: tr.height / sc * k };
      var cs = getComputedStyle(tk), col = { track: cs.backgroundColor, fill: getComputedStyle(fillEl).backgroundColor, knob: getComputedStyle(knob).backgroundColor };
      var kd = knob.offsetWidth / sc * k;
      tk.style.visibility = "hidden";
      return html2canvas(ws, { scale: k, backgroundColor: "#000", useCORS: true, logging: false }).then(function (base) {
        tk.style.visibility = "";
        var total = D + 1;
        var draw = function (g, t) {
          var pct = Math.min(1, t / D), x1 = geo.x + geo.w * pct, cy = geo.y + geo.h / 2;
          g.drawImage(base, 0, 0, W, H);
          g.fillStyle = col.track; g.fillRect(geo.x, geo.y, geo.w, geo.h);
          g.fillStyle = col.fill; g.fillRect(geo.x, geo.y, geo.w * pct, geo.h);
          g.fillStyle = col.knob; g.beginPath(); g.arc(x1, cy, kd / 2, 0, Math.PI * 2); g.fill();
        };
        modal(W, H, total, draw, "weverse-story-loading");
      }, function (e) { tk.style.visibility = ""; throw e; });
    });
    var row = document.createElement("div"); row.className = "wa-row";
    row.innerHTML = '<span>영상 길이(초)</span><input id="wDur" type="number" min="1" max="30" step="0.5" value="5">';
    host.insertBefore(row, host.querySelector("#waBtn"));
  }

  if ($("wp")) postPage();
  if ($("ws")) storyPage();
})();
