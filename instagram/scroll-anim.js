/* 인스타 게시물·프로필: 사람이 손가락으로 넘기듯 아래로 스크롤하는 영상(MP4) */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 2160, H = 2700;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var LEAD = 0.8, TAIL = 1.5;                       // 시작 전 / 끝에서 멈추는 시간(초)
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }

  // 한 번 넘길 때: 손가락이 붙어 가속한 뒤, 놓으면 관성으로 서서히 멈춤
  function ease(x, k) { var f = function (v) { return 1 - (1 + k * v) * Math.exp(-k * v); }; return f(x) / f(1); }

  // 넘기는 거리·속도·쉬는 시간을 조금씩 다르게 (미리보기와 저장 결과는 같음)
  var DIST = [0.46, 0.62, 0.38, 0.55, 0.43], MOVE = [1.15, 1.3, 1.0, 1.2, 1.1], REST = [0.45, 0.8, 0.3, 0.6, 0.4];
  function plan(max, view) {
    var list = [], y = 0, t = LEAD, i = 0;
    while (y < max - 0.5) {
      var d = DIST[i % 5] * view, left = max - y;
      if (left - d < view * 0.18) d = left;         // 마지막에 찔끔 넘기지 않게 합침
      var dur = MOVE[i % 5];
      list.push({ t: t, dur: dur, from: y, d: d, k: 6.5 + (i % 3) * 0.6 });
      y += d; t += dur + (y < max - 0.5 ? REST[i % 5] : 0); i++;
    }
    return { list: list, total: t + TAIL };
  }
  function position(p, t) {
    var y = 0;
    p.list.forEach(function (s) { if (t >= s.t) y = s.from + s.d * ease(Math.min(1, (t - s.t) / s.dur), s.k); });
    return y;
  }

  // 하트 연출(선택): 사진 가운데에서 분홍 하트가 튀어나오고, 같은 순간 아래 좋아요 아이콘도 분홍으로 꽉 참
  var PINK = "#ff3d8b", HEART_AT = 0.35, HEART_LEN = 1.5;
  function springK(p) { return p <= 0 ? 0 : 1 - Math.exp(-7 * p) * Math.cos(15 * p); }   // 살짝 넘쳤다가 안착
  function heartPath(c) {
    c.beginPath(); c.moveTo(0, 0.42);
    c.bezierCurveTo(-0.15, 0.3, -1.12, -0.12, -1.0, -0.62);
    c.bezierCurveTo(-0.92, -1.0, -0.38, -1.1, 0, -0.55);
    c.bezierCurveTo(0.38, -1.1, 0.92, -1.0, 1.0, -0.62);
    c.bezierCurveTo(1.12, -0.12, 0.15, 0.3, 0, 0.42); c.closePath();
  }
  function heart(c, t, cx, cy) {
    var p = t - HEART_AT; if (p < 0 || p > HEART_LEN) return;
    var a = Math.min(1, p / 0.08, (HEART_LEN - p) / 0.5), sc = springK(p / 0.55) * 250;
    // 퍼지는 작은 하트들
    for (var i = 0; i < 8; i++) {
      var q = Math.max(0, (p - 0.08) / 0.9); if (q <= 0 || q >= 1) continue;
      var ang = i / 8 * Math.PI * 2 + 0.3, r = 210 + (i % 2 ? 150 : 250) * (1 - Math.pow(1 - q, 3));
      c.save(); c.globalAlpha = (1 - q) * 0.9; c.translate(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
      c.scale((i % 2 ? 34 : 24) * (1 - q * 0.5), (i % 2 ? 34 : 24) * (1 - q * 0.5)); heartPath(c); c.fillStyle = PINK; c.fill(); c.restore();
    }
    c.save(); c.globalAlpha = a; c.translate(cx, cy); c.rotate(-0.12 * (1 - Math.min(1, p / 0.5)));
    c.scale(sc, sc); heartPath(c);
    c.shadowColor = "rgba(255,61,139,.55)"; c.shadowBlur = 60; c.shadowOffsetY = 14;
    var gr = c.createLinearGradient(-1, -1, 1, 0.5); gr.addColorStop(0, "#ff7ab2"); gr.addColorStop(1, PINK);
    c.fillStyle = gr; c.fill(); c.shadowColor = "transparent";
    c.globalAlpha = a * 0.35; c.beginPath(); c.ellipse(-0.45, -0.62, 0.3, 0.14, -0.6, 0, 7); c.fillStyle = "#fff"; c.fill();
    c.restore();
  }

  function encode(cv, draw, total, onP, alive) {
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

  window.scrollAnim = function (rootId, headSel, file) {
    var root = $(rootId);
    var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "../kakao/anim.css?v=1"; document.head.appendChild(css);
    var st = document.createElement("style");
    st.textContent = ".ps-side .an-open{flex:none;height:52px;margin:16px 0 0;background:var(--pk,#e8457a);font-size:15px}.ps-side .an-open+.ps-acts{margin-top:10px}@media(max-width:1099px){.ps-side .an-open{background:var(--pk-bg,#fde8ef);color:var(--pk,#e8457a)}}.an-scroll.an-phone .an-box canvas{max-height:52vh;border:1px solid #e9eaee}.an-scroll .an-speed{margin-top:12px}";
    document.head.appendChild(st);
    var btn = document.createElement("button"); btn.type = "button"; btn.id = "anim"; btn.className = "an-open"; btn.textContent = "애니메이션 모드";
    var acts = document.querySelector(".ps-side .ps-acts"); acts.parentNode.insertBefore(btn, acts);

    // 화면 전체를 캡처하고, 상단바 높이를 기억 (상단바는 고정, 아래만 스크롤). 게시물이면 좋아요 켠 화면도 한 번 더 캡처
    function snap() {
      var z = root.style.zoom; root.style.zoom = 1;   // 화면 맞춤용 zoom을 풀고 원래 크기로 캡처
      var r = root.getBoundingClientRect(), head = root.querySelector(headSel);
      var headH = 0, w = root.offsetWidth, k = W / w;
      [head].concat([].slice.call(head.querySelectorAll("*"))).forEach(function (e) { headH = Math.max(headH, e.getBoundingClientRect().bottom - r.top); });
      var like = root.querySelector("#like"), svg = like && like.querySelector("svg"), media = root.querySelector("#media"), geo = null;
      if (svg && media) {
        var sr = svg.getBoundingClientRect(), mr = media.getBoundingClientRect();
        geo = { ix: (sr.left - r.left) * k, iy: (sr.top - r.top) * k, iw: sr.width * k, ih: sr.height * k, mx: (mr.left + mr.width / 2 - r.left) * k, my: (mr.top + mr.height / 2 - r.top) * k };
      }
      function shot() {
        return IGImg.capture(root, { scale: k, backgroundColor: "#ffffff", logging: false }).then(function (c) {
          var ch = Math.round(c.height * W / c.width), full = document.createElement("canvas"); full.width = W; full.height = ch;
          full.getContext("2d").drawImage(c, 0, 0, W, ch); return full;
        });
      }
      var wasOn = like && like.classList.contains("on"), oldSt = svg ? svg.getAttribute("style") : null;
      function setLike(on) { if (!like) return; like.classList.toggle("on", on); if (on) svg.setAttribute("style", "fill:" + PINK + ";stroke:" + PINK); else svg.removeAttribute("style"); }
      function restore() { root.style.zoom = z; if (like) { like.classList.toggle("on", wasOn); if (oldSt === null) svg.removeAttribute("style"); else svg.setAttribute("style", oldSt); } }
      var off, on = null;
      setLike(false);
      return shot().then(function (c) { off = c; if (!geo) return; setLike(true); return shot().then(function (c2) { on = c2; }); }).then(function () {
        restore(); var hh = Math.round(headH * k);
        return { img: off, on: on, geo: geo, head: hh, max: Math.max(0, off.height - H) };
      }, function (e) { restore(); throw e; });
    }

    function open(s) {
      var box = document.createElement("div"); box.className = "an an-phone an-scroll";
      box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
        '<div class="an-speed">' + SPEEDS.map(function (v, i) { return '<button type="button" data-s="' + i + '"' + (v[1] === 1 ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
        '<div class="an-speed an-heart"' + (s.on ? '' : ' style="display:none"') + '><button type="button" data-h="1" class="on">하트 연출 켜기</button><button type="button" data-h="0">끄기</button></div><div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
      document.body.appendChild(box);
      var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
      var raf = 0, alive = true, speed = 1, useHeart = !!s.on, p = plan(s.max, H - s.head), total;
      var info = function (t) { q(".an-info").textContent = t; };
      function draw(t) {
        var y = position(p, t / speed), h = s.head;
        g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
        g.drawImage(s.img, 0, -y);
        var gm = s.geo, p2 = t - HEART_AT;
        if (useHeart && s.on && p2 >= 0) {                      // 같은 순간 좋아요 아이콘이 분홍으로 채워지며 통통 튐
          var m = 14, sx = gm.ix - m, sy = gm.iy - m, sw = gm.iw + m * 2, sh = gm.ih + m * 2, ic = sx + sw / 2, jc = sy + sh / 2 - y;
          g.fillStyle = "#fff"; g.fillRect(sx, sy - y, sw, sh);
          var z = 0.55 + 0.45 * springK(p2 / 0.45); g.save(); g.translate(ic, jc); g.scale(z, z);
          g.drawImage(s.on, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh); g.restore();
        }
        g.drawImage(s.img, 0, 0, W, h, 0, 0, W, h);
        if (useHeart && s.on) heart(g, t, gm.mx, Math.max(h + 200, Math.min(H - 200, gm.my - y)));
      }
      function play() {
        cancelAnimationFrame(raf); total = p.total * speed;
        info(s.max ? "영상 길이 " + total.toFixed(1) + "초 · " + W + "×" + H : "내용이 짧아 스크롤할 부분이 없어요.");
        var t0 = null;
        raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); draw(t); if (t < total) raf = requestAnimationFrame(step); });
      }
      function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
      function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
      function key(e) { if (e.key === "Escape") close(); }
      document.addEventListener("keydown", key);
      q(".an-close").onclick = close;
      q(".an-replay").onclick = play;
      q(".an-heart").onclick = function (e) {
        var b = e.target.closest("[data-h]"); if (!b) return;
        useHeart = b.dataset.h === "1"; [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
      };
      q(".an-speed").onclick = function (e) {
        var b = e.target.closest("[data-s]"); if (!b) return;
        speed = SPEEDS[+b.dataset.s][1];
        [].forEach.call(this.children, function (c) { c.classList.toggle("on", c === b); }); play();
      };
      q(".an-save").onclick = function () {
        cancelAnimationFrame(raf); lock(true);
        encode(cv, draw, total, function (v) { info("영상 만드는 중... " + Math.floor(v * 100) + "% (창을 닫지 마세요)"); }, function () { return alive; })
          .then(function (bl) {
            if (!alive) return;
            var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = file + "-scroll-" + Date.now() + ".mp4";
            document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); info("저장 완료!");
          })
          .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
          .then(function () { if (alive) lock(false); });
      };
      play();
    }

    btn.onclick = function () {
      btn.disabled = true; btn.textContent = "준비 중...";
      snap().then(open).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
        .then(function () { btn.disabled = false; btn.textContent = "애니메이션 모드"; });
    };
  };
})();
