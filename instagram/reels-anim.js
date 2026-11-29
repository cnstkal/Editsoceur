/* 릴스: 화면을 위로 넘기면 다음 릴스로 바뀌는 영상(MP4). 상단 탭과 하단 메뉴는 고정 */
(function () {
  var $ = function (i) { return document.getElementById(i); }, FPS = 60, W = 1080;
  var MUXER = "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.5/build/mp4-muxer.min.js";
  var SPEEDS = [["느리게", 1.35], ["보통", 1], ["빠르게", 0.75]];
  var SWIPE = 0.75;                                // 넘어가는 시간(초). 릴스마다 체류 시간은 따로 설정
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error("load")); }; document.head.appendChild(s); }); }
  function ease(x) { var k = 7.5, f = function (v) { return 1 - (1 + k * v) * Math.exp(-k * v); }; return f(x) / f(1); }

  // ----- 다음 릴스 입력칸 (개수 제한 없음) -----
  var next = [];
  function drawEditor() {
    var list = $("nextList"); list.innerHTML = "";
    next.forEach(function (n, i) {
      var card = document.createElement("div"); card.className = "nx";
      card.innerHTML = '<div class="nx-h"><b>' + (i + 2) + '번째 릴스</b><button type="button">삭제</button></div>';
      card.querySelector("button").onclick = function () { next.splice(i, 1); drawEditor(); };
      var hl = document.createElement("label"), hs = document.createElement("span"), hi = document.createElement("input");
      hs.textContent = "체류 시간(초)"; hi.type = "number"; hi.min = "0.5"; hi.max = "30"; hi.step = "0.1"; hi.value = n.hold || 1.6;
      hi.oninput = function () { n.hold = +hi.value || 1.6; }; hl.appendChild(hs); hl.appendChild(hi); card.appendChild(hl);
      [["ph", "사진 (비우면 그린스크린)", "file"], ["av", "프로필 사진", "file"], ["un", "아이디", "text"], ["cap", "캡션", "text"]].forEach(function (f) {
        var l = document.createElement("label"), t = document.createElement("span"), inp = document.createElement("input");
        t.textContent = f[1] + (f[2] === "file" && n[f[0]] ? " ✓" : ""); inp.type = f[2];
        if (f[2] === "file") {
          inp.accept = "image/*";
          inp.onchange = function () {
            var x = this.files[0]; if (!x) return;
            var done = function (d) { n[f[0]] = d; t.textContent = f[1] + " ✓"; };
            if (f[0] === "av") return IGImg.read(x, done);
            var r = new FileReader(); r.onload = function () { done(r.result); }; r.readAsDataURL(x);
          };
        } else { inp.value = n[f[0]] || ""; inp.oninput = function () { n[f[0]] = inp.value; }; }
        l.appendChild(t); l.appendChild(inp); card.appendChild(l);
      });
      list.appendChild(card);
    });
  }
  $("addNext").onclick = function () { next.push({ un: "username", cap: "캡션을 입력하세요 ..." }); drawEditor(); };
  window.resetNextReels = function () { next = []; drawEditor(); };

  // ----- 캡처: 릴스마다 한 장 + 고정되는 상단/하단 한 장 -----
  function decode(u) { if (!u) return Promise.resolve(); var i = new Image(); i.src = u; return i.decode().catch(function () {}); }
  function shot(bg) { var el = $("rl"); return IGImg.capture(el, { scale: W / el.offsetWidth, backgroundColor: bg, logging: false }); }
  function only(selectors, fn) {                    // 지정한 부분을 숨긴 채 작업
    var els = [].slice.call($("rl").querySelectorAll(selectors));
    els.forEach(function (e) { e.style.visibility = "hidden"; });
    var back = function () { els.forEach(function (e) { e.style.visibility = ""; }); };
    return fn().then(function (v) { back(); return v; }, function (e) { back(); throw e; });
  }
  function snap() {
    var el = $("rl"), H = Math.round(W * el.offsetHeight / el.offsetWidth / 2) * 2;
    var list = next.length ? next : [{}];
    var pages = [];
    var page = function (hold) { return only(".rltop,.rlnav", function () { return shot(null); }).then(function (c) { pages.push({ img: c, hold: hold }); }); };
    var chain = page(+$("hold0").value || 1.6);
    list.forEach(function (n) {
      chain = chain.then(function () { return Promise.all([decode(n.ph), decode(n.av)]); }).then(function () {
        var hold = n.hold || 1.6;
        var s = {}; if (n.un !== undefined) s.un = n.un; if (n.cap !== undefined) s.cap = n.cap;
        return ReelsState.with({ s: s, g: { ph: n.ph, av: n.av } }, function () { return page(hold); });
      });
    });
    return chain.then(function () {
      var old;
      return only(".rlbg,.rlsc,.rlact,.rlbot,.rlpg", function () {
        old = el.style.background; el.style.background = "transparent";
        return shot(null).then(function (c) { el.style.background = old; return c; }, function (e) { el.style.background = old; throw e; });
      });
    }).then(function (fixed) { return { pages: pages, fixed: fixed, H: H, gap: Math.round(W * 0.006) }; });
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

  function open(s) {
    var H = s.H, box = document.createElement("div"); box.className = "an an-phone an-reels";
    box.innerHTML = '<div class="an-box" role="dialog" aria-modal="true" aria-label="애니메이션 미리보기"><canvas width="' + W + '" height="' + H + '"></canvas>' +
      '<div class="an-speed">' + SPEEDS.map(function (v, i) { return '<button type="button" data-s="' + i + '"' + (v[1] === 1 ? ' class="on"' : "") + ">" + v[0] + "</button>"; }).join("") + "</div>" +
      '<div class="an-info" aria-live="polite"></div><div class="an-acts"><button type="button" class="an-close">닫기</button><button type="button" class="an-replay">다시 보기</button><button type="button" class="an-save">영상 저장</button></div></div>';
    document.body.appendChild(box);
    var q = function (c) { return box.querySelector(c); }, cv = q("canvas"), g = cv.getContext("2d");
    var raf = 0, alive = true, speed = 1, n = s.pages.length, base = 0, total;
    var starts = s.pages.map(function (p) { var st = base; base += p.hold + SWIPE; return st; }); base -= SWIPE;
    var info = function (t) { q(".an-info").textContent = t; };
    function draw(t) {
      t /= speed;
      var i = 0; while (i < n - 1 && t >= starts[i + 1]) i++;
      var into = t - starts[i] - s.pages[i].hold;
      var p = i < n - 1 && into > 0 ? ease(Math.min(1, into / SWIPE)) : 0, y = -p * (H + s.gap);
      g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      g.drawImage(s.pages[i].img, 0, y, W, H);
      if (p) g.drawImage(s.pages[i + 1].img, 0, y + H + s.gap, W, H);
      g.drawImage(s.fixed, 0, 0, W, H);
    }
    function play() {
      cancelAnimationFrame(raf); total = base * speed; info("릴스 " + n + "개 · " + total.toFixed(1) + "초 · " + W + "×" + H);
      var t0 = null;
      raf = requestAnimationFrame(function step(now) { if (t0 === null) t0 = now; var t = Math.min((now - t0) / 1000, total); draw(t); if (t < total) raf = requestAnimationFrame(step); });
    }
    function lock(on) { [].forEach.call(box.querySelectorAll("button:not(.an-close)"), function (b) { b.disabled = on; }); }
    function close() { alive = false; cancelAnimationFrame(raf); document.removeEventListener("keydown", key); box.remove(); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    q(".an-close").onclick = close;
    q(".an-replay").onclick = play;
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
          var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "instagram-reels-" + Date.now() + ".mp4";
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); info("저장 완료!");
        })
        .catch(function (e) { console.error(e); info("저장에 실패했어요. 최신 크롬이나 사파리에서 시도해 주세요."); })
        .then(function () { if (alive) lock(false); });
    };
    play();
  }

  var css = document.createElement("link"); css.rel = "stylesheet"; css.href = "../kakao/anim.css?v=1"; document.head.appendChild(css);
  var st = document.createElement("style");
  st.textContent = ".ps-side .an-open{flex:none;height:52px;margin:16px 0 0;background:var(--pk,#e8457a);font-size:15px}.ps-side .an-open+.ps-acts{margin-top:10px}@media(max-width:1099px){.ps-side .an-open{background:var(--pk-bg,#fde8ef);color:var(--pk,#e8457a)}}.an-reels.an-phone .an-box canvas{max-height:56vh}.an-reels .an-speed{margin-top:12px}.nx{border:1px solid #e9eaee;border-radius:14px;padding:12px;margin-bottom:10px}.nx-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.nx-h button{border:0;border-radius:10px;background:#f2f3f5;padding:6px 12px;font:inherit;font-size:13px;font-weight:600}";
  document.head.appendChild(st);
  var btn = document.createElement("button"); btn.type = "button"; btn.id = "anim"; btn.className = "an-open"; btn.textContent = "애니메이션 모드";
  var acts = document.querySelector(".ps-side .ps-acts"); acts.parentNode.insertBefore(btn, acts);
  btn.onclick = function () {
    btn.disabled = true; btn.textContent = "준비 중...";
    snap().then(open).catch(function (e) { console.error(e); alert("애니메이션을 준비하지 못했어요."); })
      .then(function () { btn.disabled = false; btn.textContent = "애니메이션 모드"; });
  };
})();
